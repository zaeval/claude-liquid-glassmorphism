/*
 * The glass itself. One pass for a layer of up to eight shapes.
 *
 * What CSS cannot do and this does: bend what lies behind at the rim, split its colours there, let neighbours flow into
 * each other, light the rim along its true direction, and let a touch spread through all shapes of the layer.
 */
const MOST = 8;
const CORNER = `#version 300 es
void main() { vec2 p = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.); gl_Position = vec4(p, 0., 1.); }`;
const GLASS = `#version 300 es
precision highp float;
uniform sampler2D uScene;
uniform vec2 uSize;          // the layer, in CSS pixels
uniform float uRatio;        // pixels of the screen for one of CSS
uniform float uHigh;         // the layer, in pixels of the screen
uniform int uCount;
uniform vec4 uBox[${MOST}];  // middle, half of width and height
uniform vec4 uForm[${MOST}]; // radius, width of the rim, distance to the paper, how far it is there (0 to 1)
uniform vec4 uBody[${MOST}]; // colour
uniform vec4 uGlow[${MOST}]; // place, reach and strength of a touch
uniform vec4 uMore[${MOST}]; // blur, magnification, thickness (0 to 1), strength of the shadow
uniform vec4 uRim, uEdge, uShade, uBehind;
uniform float uMerge, uIor, uSplit, uVeil; // the last: how much the page is blurred already
uniform vec2 uLight;
uniform vec4 uFrom;          // what a drop comes out of: middle, half of width and height
uniform vec4 uNeck;          // its radius, how far the two reach out for each other, how wide the neck is
uniform vec4 uMouth;         // where the neck begins, and which way it goes
out vec4 color;

float box(vec2 p, vec4 b, float r) {
  vec2 q = abs(p - b.xy) - b.zw + r;
  return min(max(q.x, q.y), 0.) + length(max(q, 0.)) - r;
}
/* The distance to the edge, below 0 inside. Shapes that come close reach out for each other. */
float field(vec2 p) {
  float d = box(p, uBox[0], uForm[0].x);
  for (int i = 1; i < uCount; i++) {
    float e = box(p, uBox[i], uForm[i].x);
    float h = max(uMerge - abs(d - e), 0.) / max(uMerge, .001);
    d = min(d, e) - h * h * uMerge * .25;
  }
  return d;
}
/* The same with the neck to what the drop comes out of. That is only strong around one place, so the neck is a thread. */
float whole(vec2 p, float d, float from) {
  vec2 q = p - uMouth.xy, way = uMouth.zw;
  float far = (q.x * way.y - q.y * way.x) / uNeck.z;
  float k = uNeck.y * exp(-far * far) * smoothstep(-.3, .8, dot(p - uFrom.xy, way) / dot(abs(way), uFrom.zw));
  if (k < .01) return d;
  float h = max(k - abs(d - from), 0.) / k;
  return min(d, from) - h * h * k * .25;
}
float edgeAt(vec2 p) { return uNeck.z > 0. ? whole(p, field(p), box(p, uFrom, uNeck.x)) : field(p); }
vec3 behind(vec2 p, float blur) {
  float lod = max(log2(max(blur * uRatio, 1.)) - .8, 0.);
  vec3 sum = vec3(0.);
  for (int i = 0; i < 10; i++) {
    float a = float(i) * 2.399963, r = sqrt((float(i) + .5) / 10.) * blur * 1.7;
    sum += textureLod(uScene, clamp((p + vec2(cos(a), sin(a)) * r) / uSize, .001, .999), lod).rgb;
  }
  return sum / 10.;
}
float luma(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }

void main() {
  vec2 p = vec2(gl_FragCoord.x, uHigh - gl_FragCoord.y) / uRatio;
  float d = field(p);
  // The thing itself is drawn by the page. Only what stands out of it is drawn here: the neck and the drop.
  float apart = 1.;
  if (uNeck.z > 0.) {
    float from = box(p, uFrom, uNeck.x), one = whole(p, d, from);
    apart = smoothstep(.2, 2.6, from - one);
    d = one;
  }

  // Where shapes meet, each gives as much as it is near.
  vec4 form = vec4(0.), body = vec4(0.), more = vec4(0.);
  vec2 middle = vec2(0.);
  float sum = 0.;
  for (int i = 0; i < uCount; i++) {
    float w = exp(-clamp(box(p, uBox[i], uForm[i].x), -20., 60.) / 4.);
    form += uForm[i] * w; body += uBody[i] * w; more += uMore[i] * w; middle += uBox[i].xy * w; sum += w;
  }
  form /= sum; body /= sum; more /= sum; middle /= sum;
  float there = form.w, thick = more.z;

  float soft = mix(5., 17., thick);
  float below = field(p - vec2(0., mix(3., 13., thick)));
  float shade = uShade.a * more.w * there / (1. + exp(below / (soft * .5)));
  shade *= uNeck.z > 0. ? smoothstep(-2., 3., box(p, uFrom, uNeck.x)) : 1.;
  float inside = clamp(.5 - d * uRatio, 0., 1.) * apart;
  if (inside <= 0.) { color = vec4(uShade.rgb * shade, shade); return; }

  vec2 e = vec2(.75, 0.);
  vec2 g = vec2(edgeAt(p + e.xy) - edgeAt(p - e.xy), edgeAt(p + e.yx) - edgeAt(p - e.yx));
  // In the neck between two shapes the distance hardly changes. A line drawn by distance would fill it.
  float steep = clamp(length(g) / 1.5, 0., 1.);
  g /= max(length(g), .0001);

  // The upper side is flat in the middle and falls off in a rounded rim, which is where light changes its way.
  float t = clamp(-d / form.y, 0., 1.), u = 1. - t, u4 = u * u * u * u;
  float slope = min(u * u * u / pow(max(1. - u4, .004), .75), 5.);
  vec3 normal = normalize(vec3(g * slope, 1.));
  vec3 ray = refract(vec3(0., 0., -1.), normal, 1. / uIor);
  vec2 shift = ray.xy / max(-ray.z, .25) * (form.z + form.y * pow(max(1. - u4, 0.), .25)) * there;
  vec2 seen = middle + (p - middle) / more.y;

  float blur = max(more.x * mix(.12, 1., smoothstep(0., 1., t)), uVeil);
  vec3 c = behind(seen + shift, blur);
  if (t < 1. && uSplit > 0.) {
    c.r = behind(seen + shift * (1. - uSplit), blur).r;
    c.b = behind(seen + shift * (1. + uSplit), blur).b;
  }
  c = clamp(mix(vec3(luma(c)), c, 1.45), 0., 1.);
  c = mix(c, uBehind.rgb, uBehind.a);
  // White glass is thin at the rim, so that the bending shows. Coloured glass is coloured up to its edge.
  c = mix(c, body.rgb, body.a * mix(mix(.22, .86, smoothstep(.78, .88, body.a)), 1., smoothstep(0., .8, t)));

  // Light runs along the rim: strong where it faces the light, weaker where it leaves on the other side.
  float facing = dot(g, uLight);
  float line = exp(-pow((d + 1.3) / .8, 2.));
  float shine = line * (pow(max(facing, 0.), 1.5) + .55 * pow(max(-facing, 0.), 2.5) + .1);
  float sheen = u * u * u * (.34 * max(facing, 0.) + .14 * max(-facing, 0.));
  c *= 1. - .16 * u * u * (1. - abs(facing)) * min(uEdge.a * 4., 1.);
  c = mix(c, uRim.rgb, clamp((shine + sheen) * uRim.a, 0., 1.));
  float edge = smoothstep(1.1, .2, abs(d + .35));
  c = mix(c, uEdge.rgb, edge * steep * steep * uEdge.a * (1. - .5 * max(facing, 0.)));

  // A touch: light in dark glass, ink in white glass.
  float touch = 0.;
  for (int i = 0; i < uCount; i++) { vec2 q = p - uGlow[i].xy; touch += uGlow[i].w * exp(-dot(q, q) / (2. * uGlow[i].z * uGlow[i].z + 1.)); }
  bool pale = luma(c) > .55;
  c = mix(c, pale ? uShade.rgb : vec3(1.), clamp(touch, 0., 1.) * (pale ? .24 : .34));

  float all = inside * smoothstep(0., .45, there);
  color = vec4(c * all + uShade.rgb * shade * (1. - all), all + shade * (1. - all));
}`;

const NAMES = ['uScene', 'uSize', 'uRatio', 'uHigh', 'uCount', 'uBox', 'uForm', 'uBody', 'uGlow', 'uMore', 'uRim', 'uEdge', 'uShade', 'uBehind', 'uMerge', 'uIor', 'uSplit', 'uVeil', 'uLight', 'uFrom', 'uNeck', 'uMouth'];

/** One context for the whole page. Every layer keeps a copy of its picture, so the context can go when all is still. */
class Renderer {
  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = this.canvas.height = 1;
    const gl = this.canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: 'low-power' });
    if (!gl) throw new Error('no WebGL 2');
    this.gl = gl;
    const part = (kind, source) => { const s = gl.createShader(kind); gl.shaderSource(s, source); gl.compileShader(s); return s; };
    const program = gl.createProgram();
    const parts = [part(gl.VERTEX_SHADER, CORNER), part(gl.FRAGMENT_SHADER, GLASS)];
    for (const s of parts) gl.attachShader(program, s);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(parts.map(s => gl.getShaderInfoLog(s)).join('\n') || 'the shader does not link');
    gl.useProgram(program);
    this.at = Object.fromEntries(NAMES.map(n => [n, gl.getUniformLocation(program, n)]));
    gl.bindVertexArray(gl.createVertexArray());
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  }

  get lost() { return this.gl.isContextLost(); }

  upload(texture, picture) {
    const { gl } = this;
    const made = texture ?? gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, made);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, picture);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return made;
  }

  draw(texture, w, h, ratio, values) {
    const { gl, at, canvas } = this;
    const wide = Math.round(w * ratio);
    const high = Math.round(h * ratio);
    if (canvas.width < wide || canvas.height < high) { canvas.width = Math.max(canvas.width, wide); canvas.height = Math.max(canvas.height, high); }
    gl.viewport(0, 0, wide, high);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.uniform1i(at.uScene, 0);
    gl.uniform2f(at.uSize, w, h);
    gl.uniform1f(at.uRatio, ratio);
    gl.uniform1f(at.uHigh, high);
    gl.uniform1i(at.uCount, values.count);
    for (const n of ['uBox', 'uForm', 'uBody', 'uGlow', 'uMore', 'uRim', 'uEdge', 'uShade', 'uBehind', 'uFrom', 'uNeck', 'uMouth']) gl.uniform4fv(at[n], values[n]);
    for (const n of ['uMerge', 'uIor', 'uSplit', 'uVeil']) gl.uniform1f(at[n], values[n]);
    gl.uniform2fv(at.uLight, values.uLight);
    gl.disable(gl.BLEND);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return { wide, high, top: canvas.height - high };
  }

  end() { this.gl.getExtension('WEBGL_lose_context')?.loseContext(); }
}
