#!/usr/bin/env -S ${HOME}/.local/venvs/fonts/bin/python
"""Turn a line of text into one SVG path in a given font, so covers never depend on fonts the viewer has.

Usage: scripts/text-path.py FONT TEXT --size 40 --x 16 --y 200 [--anchor start|middle|end] [--letters]
                            [--tracking 0.05] [--var wght=700 ...] [--fill '#fff'] [--attrs 'class="t"']
FONT is a .ttf/.otf/.woff/.woff2 path or an https URL (cached in /tmp/text-path-fonts).
--y is the baseline; --tracking is extra space per letter in em. Prints a <path>. No kerning or shaping:
fine for titles, not for scripts that need ligatures.
Runs in ~/.local/venvs/fonts (fonttools + brotli).
"""
import argparse, hashlib, os, sys, urllib.request
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

ap = argparse.ArgumentParser()
ap.add_argument('font'); ap.add_argument('text')
ap.add_argument('--size', type=float, required=True)
ap.add_argument('--x', type=float, default=0); ap.add_argument('--y', type=float, default=0)
ap.add_argument('--anchor', choices=['start', 'middle', 'end'], default='start')
ap.add_argument('--tracking', type=float, default=0)
ap.add_argument('--var', action='append', default=[])
ap.add_argument('--fill'); ap.add_argument('--attrs', default='')
ap.add_argument('--letters', action='store_true', help='one <path class="l" style="--i:N"> per glyph, for per-letter animation')
a = ap.parse_args()

src = a.font
if src.startswith('http'):
    os.makedirs('/tmp/text-path-fonts', exist_ok=True)
    cached = '/tmp/text-path-fonts/' + hashlib.sha1(src.encode()).hexdigest()[:12] + os.path.splitext(src.split('?')[0])[1]
    if not os.path.exists(cached):
        urllib.request.urlretrieve(src, cached)
    src = cached
font = TTFont(src)
if a.var:
    from fontTools.varLib.instancer import instantiateVariableFont
    font = instantiateVariableFont(font, {k: float(v) for k, v in (s.split('=') for s in a.var)})

gs = font.getGlyphSet()
cmap = font.getBestCmap()
upem = font['head'].unitsPerEm
scale = a.size / upem
track = a.tracking * upem

names = []
for ch in a.text:
    name = cmap.get(ord(ch))
    if name is None:
        sys.exit(f'glyph missing for {ch!r} in {a.font}')
    names.append(name)
width = sum(gs[n].width for n in names) + track * max(0, len(names) - 1)
x0 = a.x - {'start': 0, 'middle': width / 2, 'end': width}[a.anchor] * scale

ntos = lambda v: ('%.2f' % v).rstrip('0').rstrip('.')
fill = f' fill="{a.fill}"' if a.fill else ''
extra = f' {a.attrs}' if a.attrs else ''
pen = SVGPathPen(gs, ntos=ntos)
adv = 0
for i, n in enumerate(names):
    if a.letters:
        pen = SVGPathPen(gs, ntos=ntos)
    # font units, y up -> svg px, y down
    gs[n].draw(TransformPen(pen, (scale, 0, 0, -scale, x0 + adv * scale, a.y)))
    adv += gs[n].width + track
    if a.letters and pen.getCommands():
        print(f'<path class="l" style="--i:{i}"{fill}{extra} d="{pen.getCommands()}"/>')
if not a.letters:
    print(f'<path{fill}{extra} d="{pen.getCommands()}"/>')
