"""Makes the two serif files in fonts/ from the originals of Google Fonts: python3 tools/fonts.py <NotoSerifKR[wght].ttf> <SourceSerif4[opsz,wght].ttf>

Titles use one weight, 600. The Korean file has the 2,350 syllables of KS X 1001; a rarer one falls to the font of the device.
Needs hb-subset (HarfBuzz) and the brotli package of Python.
"""
import os, struct, subprocess, sys, tempfile
import brotli

KNOWN = ('cmap head hhea hmtx maxp name OS/2 post cvt fpgm glyf loca prep CFF VORG EBDT EBLC gasp hdmx kern LTSH PCLT VDMX vhea vmtx BASE GDEF GPOS GSUB EBSC JSTF MATH CBDT CBLC '
         'COLR CPAL SVG sbix acnt avar bdat bloc bsln cvar fdsc feat fmtx fvar gvar hsty just lcar mort morx opbd prop trak Zapf Silf Glat Gloc Feat Sill').split()


def base128(n):
    out = [n & 127]
    while n := n >> 7:
        out.insert(0, n & 127 | 128)
    return bytes(out)


def woff2(sfnt):
    """Packs a TrueType font. The outlines stay as they are, which WOFF2 allows and which every browser reads."""
    flavor, count = struct.unpack('>IH', sfnt[:6])
    tables = {}
    for i in range(count):
        tag, _, offset, length = struct.unpack('>4sIII', sfnt[12 + 16 * i:28 + 16 * i])
        tables[tag.decode()] = sfnt[offset:offset + length]
    tables.pop('DSIG', None)
    head = bytearray(tables['head'])
    head[16] |= 8  # the font has been through a lossless transform
    tables['head'] = bytes(head)
    order = sorted(t for t in tables if t != 'loca')
    order.insert(order.index('glyf') + 1, 'loca')
    directory = b''
    for tag in order:
        index = KNOWN.index(tag.strip()) if tag.strip() in KNOWN else 63
        directory += bytes([index | (3 << 6 if tag in ('glyf', 'loca') else 0)]) + (tag.encode() if index == 63 else b'') + base128(len(tables[tag]))
    data = brotli.compress(b''.join(tables[t] for t in order), mode=brotli.MODE_FONT, quality=11, lgwin=24)
    full = 12 + 16 * len(order) + sum(len(tables[t]) + 3 & ~3 for t in order)
    length = 48 + len(directory) + len(data)
    pad = -length % 4
    return struct.pack('>4sIIHHIIHHIIIII', b'wOF2', flavor, length + pad, len(order), 0, full, len(data), 1, 0, 0, 0, 0, 0, 0) + directory + data + b'\0' * pad


def make(source, target, signs, axes):
    with tempfile.TemporaryDirectory() as folder:
        listed, cut = os.path.join(folder, 'signs'), os.path.join(folder, 'cut.ttf')
        with open(listed, 'w') as f:
            f.write('\n'.join('%04X' % s for s in sorted(signs)))
        subprocess.run(['hb-subset', source, '--unicodes-file=' + listed, '--variations=' + axes, '--no-hinting', '--name-IDs=0,1,2,3,4,5,6,13,14,16,17', '--layout-features+=lnum,pnum,tnum', '-o', cut], check=True)
        with open(cut, 'rb') as f:
            packed = woff2(f.read())
    with open(target, 'wb') as f:
        f.write(packed)
    print(os.path.basename(target), len(signs), 'signs', len(packed), 'bytes')


def syllable(sign):
    try:
        return len(chr(sign).encode('euc_kr')) == 2
    except UnicodeEncodeError:
        return False


if __name__ == '__main__':
    fonts = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'fonts')
    marks = {*range(0x2010, 0x2028), 0x2030, 0x2032, 0x2033, 0x2039, 0x203A, 0x20A9, 0x20AC, 0x2122, *range(0x2190, 0x2194), 0x2212, 0x2260, 0x2264, 0x2265}
    korean = {s for s in range(0xAC00, 0xD7A4) if syllable(s)} | {*range(0x3131, 0x3164), *range(0x3000, 0x3004), *range(0x3008, 0x3012), 0x20, 0xB7, 0x20A9}
    make(sys.argv[1], os.path.join(fonts, 'NotoSerifKR-SemiBold.subset.woff2'), korean, 'wght=600')
    make(sys.argv[2], os.path.join(fonts, 'SourceSerif4-SemiBold.subset.woff2'), {*range(0x20, 0x7F), *range(0xA0, 0x180)} | marks, 'wght=600')
