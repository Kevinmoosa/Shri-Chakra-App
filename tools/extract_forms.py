#!/usr/bin/env python3
"""Cut each devī's form from the book: her line drawing (redrawn in gold on black, for a screen blend) and
the photograph of her mūrti. Writes one sprite per group to assets/forms/ and a `form` field to data/devis.json.

Usage: python3 tools/extract_forms.py book.pdf data/devis.json assets/forms [render-cache-dir]
(needs poppler's pdftoppm, numpy, scipy and Pillow with WebP)

Every devī page of the book shares one layout (1920×1080 pt): the drawing stands in the centre column and the
mūrti photograph sits in a circle at the lower right.
"""
import json, os, re, subprocess, sys, tempfile
import numpy as np
from PIL import Image, ImageOps
from scipy import ndimage

DPI = 60; K = DPI / 72                  # px per pt
DRAW = (530, 80, 1305, 1030)            # the drawing's column (pt)
PHOTO = (1565, 755, 196)                # centre and radius of the photograph, inside its white ring (pt)
HIDE = {}                               # page → boxes (pt) to blank inside a drawing column
TW, TH, COLS, PS = 480, 640, 5, 240     # tiles: drawings 480×640, five a row; photos 240×240, ten a row below
GOLD = (236, 196, 120)


def words(pdf, first, last):  # word boxes (pt) per page, to keep long titles out of the drawing
    pages = subprocess.run(['pdftotext', '-bbox', '-f', str(first), '-l', str(last), pdf, '-'],
                           capture_output=True, text=True, check=True).stdout.split('<page ')[1:]
    num = r'xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)"'
    return {first + i: [tuple(float(v) for v in m) for m in re.findall(num, pg)] for i, pg in enumerate(pages)}


def drawing(im, page, text):
    g = im.convert('L')
    for x0, y0, x1, y1 in HIDE.get(page, []) + [(a - 3, b - 3, c + 3, d + 3) for a, b, c, d in text]:
        g.paste(255, [round(x0 * K), round(y0 * K), round(x1 * K), round(y1 * K)])
    g = g.crop([round(c * K) for c in DRAW])
    a = np.asarray(g); ink = a < 215                       # drop specks lying apart from the drawing (diagram labels)
    lab, n = ndimage.label(ndimage.binary_dilation(ink, iterations=6))
    if n > 1:
        size = ndimage.sum(ink, lab, range(1, n + 1))
        g = Image.fromarray(np.where(np.isin(lab, 1 + np.flatnonzero(size >= size.max() * .02)) | ~ink, a, 255).astype(np.uint8))
    g = g.crop(ImageOps.invert(g).point(lambda v: 255 if v > 40 else 0).getbbox())   # trim the white margin
    s = min(TW / g.width, TH / g.height)
    g = g.resize((max(1, round(g.width * s)), max(1, round(g.height * s))), Image.LANCZOS)
    alpha = Image.new('L', (TW, TH), 0)
    alpha.paste(ImageOps.invert(g), ((TW - g.width) // 2, TH - g.height))      # standing on the tile's floor
    tile = Image.new('RGB', (TW, TH)); tile.paste(GOLD, (0, 0, TW, TH), alpha)
    return tile


def photo(im):
    cx, cy, r = PHOTO
    return im.crop([round((cx - r) * K), round((cy - r) * K), round((cx + r) * K), round((cy + r) * K)]).resize((PS, PS), Image.LANCZOS)


def main(pdf, path, out, cache=None):
    devis = json.load(open(path)); os.makedirs(out, exist_ok=True)
    groups = {}
    for i, d in enumerate(devis):
        groups.setdefault(f"{d['av']}{'-' + d['grp'] if d['grp'] else ''}", []).append(i)
    pages = [d['page'] for d in devis]
    text = words(pdf, min(pages), max(pages))
    with tempfile.TemporaryDirectory() as tmp:
        tmp = cache or tmp
        if not os.path.exists(os.path.join(tmp, f'p-{max(pages):03d}.png')):
            os.makedirs(tmp, exist_ok=True)
            subprocess.run(['pdftoppm', '-f', str(min(pages)), '-l', str(max(pages)), '-r', str(DPI), '-png', pdf, os.path.join(tmp, 'p')], check=True)
        for key, idx in groups.items():
            n = len(idx); rows = -(-n // COLS)
            W, H = min(n, COLS) * TW, rows * TH + -(-n // 10) * PS
            sp = Image.new('RGB', (W, H))
            for j, i in enumerate(idx):
                pg = devis[i]['page']
                im = Image.open(os.path.join(tmp, f'p-{pg:03d}.png')).convert('RGB')
                dxy, pxy = ((j % COLS) * TW, (j // COLS) * TH), ((j % 10) * PS, rows * TH + (j // 10) * PS)
                sp.paste(drawing(im, pg, text.get(pg, [])), dxy); sp.paste(photo(im), pxy)
                devis[i]['form'] = {'src': f"{out.rstrip('/')}/{key}.webp", 'w': W, 'h': H, 'd': list(dxy), 'p': list(pxy)}
            sp.save(os.path.join(out, key + '.webp'), quality=80, method=6)
            print(key, n, f'{os.path.getsize(os.path.join(out, key + ".webp")) // 1024} KB')
    json.dump(devis, open(path, 'w'), ensure_ascii=False, indent=0)


if __name__ == '__main__':
    main(*sys.argv[1:5])
