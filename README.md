# claude-liquid-glassmorphism

indexing dog의 디자인 시스템. Anthropic이나 Apple이 만든 것이 아니다.

책상 위의 종이, 그 위의 유리. 읽을 것은 따뜻한 종이에 놓고, 그것을 움직이는 버튼과 메뉴는 WebGL로 그린 유리로 띄운다.

*Warm paper to read on, and real refracting glass (WebGL 2, no dependencies) for the controls above it. Unofficial: not made by or affiliated with Anthropic or Apple. The documentation is in Korean.*

![밝은 화면](docs/light.jpg)

| 어두운 화면 | 창이 열리면 뒤의 페이지 전체가 흐려진다 |
|---|---|
| ![어두운 화면](docs/dark.jpg) | ![창](docs/dialog.jpg) |

입력칸은 쉴 때 종이이고, 쓰는 동안 유리가 된다. 칸 안의 버튼도 물방울처럼 떨어져 나왔다가 다시 붙는다.

![입력칸](docs/field.jpg)

## 보기

Node 18 이상이면 된다. 설치할 것은 없다.

```bash
node tools/look.mjs
```

- http://127.0.0.1:4173/index.html 은 움직이는 데모다.
- http://127.0.0.1:4173/ 은 컴포넌트 38개의 미리 보기다. 어두운 화면은 `/?theme=dark`.

## 쓰기

`tokens.css`, `fonts/`, `components/bundle.css`, `components/bundle.js`를 옮겨 싣는다. 프레임워크가 없다.

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<script src="components/bundle.js"></script>
<script>
  const { Toolbar, Button, Toast } = IndexingDog;
  document.body.append(Toolbar(
    Button('기록', { floats: true }),
    Button('저장', { floats: true, kind: 'primary', onclick: () => Toast('저장했습니다') })));
</script>
```

어두운 화면은 `<html data-theme="dark">`, 또는 `IndexingDog.theme.choose('device')`.

## 무엇이 어디에

| 자리 | 내용 |
|---|---|
| [GUIDE.md](GUIDE.md) | 규칙: 세 층, 색, 글자, 유리, 말, 움직임, 접근성 |
| [tokens.json](tokens.json) | 색, 글자, 간격, 모서리, 그림자, 유리의 값. 모든 값에 쓰임이 적혀 있다 |
| `components/<이름>/README.md` | 컴포넌트마다 쓰는 법과 지킬 것 |
| [components/index.d.ts](components/index.d.ts) | 함수의 타입 |
| `src/` | 소스. `10-scene.js`가 페이지를 읽고, `20-shader.js`가 휘고, `30-glass.js`가 움직인다 |

`tokens.json`이나 `src/`를 고치면 `node tools/build.mjs`로 `tokens.css`와 묶음을 다시 만든다. `node tools/contrast.mjs`는 글자와 바탕의 대비를 잰다.

## CSS로 못 하는 것

페이지는 자기 화소를 읽을 수 없다. 그래서 유리 아래의 요소를 목록으로 읽어 캔버스에 다시 그리고, WebGL 2 셰이더로 휜다.

- 가장자리의 굴절과 색 갈라짐
- 가까운 유리끼리 물방울처럼 붙기
- 빛의 방향을 따르는 테두리, 누른 자리에서 번지는 빛
- 물방울로 나왔다가 다시 합쳐지는 메뉴, 창, 토스트

바뀐 것이 없으면 그리지 않는다. WebGL이 없으면 CSS의 흐림으로 그린다. 대비 높이기를 켜면 유리 대신 선이 있는 종이가 되고, 움직임 줄이기를 켜면 튕김이 멈춘다.

## 아직 모르는 것

- Chromium에서만 확인했다. Safari와 Firefox는 확인하지 않았다.
- 다른 서버의 그림(CORS 없음), iframe, `background-image`는 유리 안에 비치지 않는다.

## 라이선스

코드와 문서는 [MIT](LICENSE). `fonts/`의 서체는 SIL Open Font License 1.1이다: [Pretendard](fonts/Pretendard-OFL.txt), [Noto Serif KR](fonts/NotoSerifKR-OFL.txt), [Source Serif 4](fonts/SourceSerif4-OFL.txt). 두 세리프는 `tools/fonts.py`로 굵기 하나와 쓰는 글자만 남겼다.

색과 분위기는 Claude 앱에서, 유리는 Apple의 Liquid Glass 안내에서 영감을 받았다. Anthropic과 Apple의 제품이 아니며 두 회사와 관계가 없다. 두 회사의 로고, 서체, 그림, 코드를 쓰지 않았다.
