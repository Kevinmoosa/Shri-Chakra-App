#!/usr/bin/env python3
"""Cut from the book what it shows of each devī and of the Devī's body:
  - her line drawing (redrawn in gold on black, for a screen blend) and the photograph of her mūrti;
  - her placement diagram: the part of the Devī's body her āvaraṇa is, drawn inside the āvaraṇa, with her seat marked;
  - per āvaraṇa, that part of the body alone (assets/forms/body.webp; the 10th tile is the bindu's empty circle);
  - per āvaraṇa, the large diagram of its table page, with every devī's mūrti around it (assets/av/<n>.webp).
Writes one sprite per group to assets/forms/ and a `form` field to data/devis.json.

Usage: python3 tools/extract_forms.py book.pdf data/devis.json assets/forms [render-cache-dir]
(needs poppler's pdftoppm and pdftotext, numpy, scipy and Pillow with WebP)

Every devī page of the book shares one layout (1920×1080 pt): her placement diagram in the left column between her
name and her mantra, the drawing in the centre column, and the mūrti photograph in a circle at the lower right.
"""
import json, os, re, subprocess, sys, tempfile
import numpy as np
from PIL import Image, ImageOps
from scipy import ndimage

DPI = 60; K = DPI / 72                  # px per pt
DRAW = (530, 80, 1305, 1030)            # the drawing's column (pt)
PHOTO = (1565, 755, 196)                # centre and radius of the photograph, inside its white ring (pt)
LEFT = (40, 590)                        # the left column (pt), where her placement diagram stands
HIDE = {}                               # page → boxes (pt) to blank inside a drawing column
TW, TH, COLS, PS = 480, 640, 5, 240     # tiles: drawings 480×640, five a row; photos 240×240, ten a row below
DS, DCOLS = 300, 8                      # placement diagrams 300×300, eight a row, below the photos
GOLD = np.array((236, 196, 120)) / 255
TABLE = {1: 22, 2: 55, 3: 73, 4: 83, 5: 101, 6: 114, 7: 126, 8: 136, 9: 141}   # each āvaraṇa's table page
TDPI, TBOX, TMAX = 100, (100, 0, 1345, 1080), 760   # its diagram: render dpi, region left of the table (pt), size


def words(pdf, first, last):  # words with their boxes (pt) per page
    pages = subprocess.run(['pdftotext', '-bbox', '-f', str(first), '-l', str(last), pdf, '-'],
                           capture_output=True, text=True, check=True).stdout.split('<page ')[1:]
    pat = r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">([^<]*)</word>'
    return {first + i: [(float(a), float(b), float(c), float(d), t) for a, b, c, d, t in re.findall(pat, pg)] for i, pg in enumerate(pages)}


def drawing(im, page, text):
    g = im.convert('L')
    for x0, y0, x1, y1 in HIDE.get(page, []) + [(a - 3, b - 3, c + 3, d + 3) for a, b, c, d, _ in text]:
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
    tile = Image.new('RGB', (TW, TH)); tile.paste(tuple(int(c * 255) for c in GOLD), (0, 0, TW, TH), alpha)
    return tile


def photo(im):
    cx, cy, r = PHOTO
    return im.crop([round((cx - r) * K), round((cy - r) * K), round((cx + r) * K), round((cy + r) * K)]).resize((PS, PS), Image.LANCZOS)


def ink_box(a, x0=0, y0=0, lim=225):  # bounding box (px) of what is printed, in an RGB array
    ys, xs = np.nonzero(a.min(2) < lim)
    return (x0 + xs.min(), y0 + ys.min(), x0 + xs.max() + 1, y0 + ys.max() + 1)


def diag_region(text):
    """Her placement diagram stands in the left column, under her name and quote and above her mantra (pt)."""
    left = [w for w in text if w[2] < LEFT[1] and not w[4].strip('“”"').isdigit()]   # numbers belong to the diagram
    top = max([w[3] for w in left if w[1] < 300], default=230) + 4
    bot = min([w[1] for w in left if w[1] > 560], default=830) - 18   # clear of the mantra's accents
    return top, bot


def square(a, box, side):  # crop box (px) from an RGB array onto a white square, centred, then resize
    x0, y0, x1, y1 = box; s = round(max(x1 - x0, y1 - y0) * 1.04)
    out = Image.new('RGB', (s, s), 'white')
    out.paste(Image.fromarray(a[y0:y1, x0:x1]), ((s - (x1 - x0)) // 2, (s - (y1 - y0)) // 2))
    return out.resize((side, side), Image.LANCZOS)


def gold(im):
    """The book's grey line work on white → gold on black; its coloured seat markers keep their colour."""
    a = np.asarray(im).astype(float) / 255
    ink = np.minimum(1, (1 - a.mean(2, keepdims=True)) * 1.4) ** .8   # the book's light outlines, legible on a phone
    w = np.clip((a.max(2, keepdims=True) - a.min(2, keepdims=True) - .2) / .3, 0, 1)
    return Image.fromarray((255 * (ink * GOLD * (1 - w) + a * w)).round().astype(np.uint8))


def main(pdf, path, out, cache=None):
    devis = json.load(open(path)); os.makedirs(out, exist_ok=True)
    groups, avs = {}, {}
    for i, d in enumerate(devis):
        groups.setdefault(f"{d['av']}{'-' + d['grp'] if d['grp'] else ''}", []).append(i)
        avs.setdefault(d['av'], []).append(i)
    pages = [d['page'] for d in devis]
    text = words(pdf, min(TABLE.values()), max(pages))
    with tempfile.TemporaryDirectory() as tmp:
        tmp = cache or tmp
        if not os.path.exists(os.path.join(tmp, f'p-{max(pages):03d}.png')):
            os.makedirs(tmp, exist_ok=True)
            subprocess.run(['pdftoppm', '-f', str(min(pages)), '-l', str(max(pages)), '-r', str(DPI), '-png', pdf, os.path.join(tmp, 'p')], check=True)
        img = lambda pg: np.asarray(Image.open(os.path.join(tmp, f'p-{pg:03d}.png')).convert('RGB'))

        def plain(pg):   # the page with its words blanked, all but the seat numbers inside the diagrams
            im = Image.open(os.path.join(tmp, f'p-{pg:03d}.png')).convert('RGB')
            for x0, y0, x1, y1, t in text.get(pg, []):
                if x0 < LEFT[1] and not t.strip('“”"').isdigit():
                    im.paste('white', [round((x0 - 2) * K), round((y0 - 2) * K), round((x1 + 2) * K), round((y1 + 2) * K)])
            return np.asarray(im)

        # her placement diagram. All the pages of an āvaraṇa draw the same part of the body in the same place, so one
        # region serves them all: the body stays still from devī to devī and only her seat moves.
        dg = {}
        for av, idx in avs.items():
            rg = [diag_region(text.get(devis[i]['page'], [])) for i in idx]
            x0, y0, x1, y1 = (round(v * K) for v in (LEFT[0], min(r[0] for r in rg), LEFT[1], max(r[1] for r in rg)))
            st = np.stack([plain(devis[i]['page'])[y0:y1, x0:x1] for i in idx]).astype(float)
            # the part of her body alone: at each pixel, the page where it is least marked
            score = (255 - st.mean(3)) + (st.max(3) - st.min(3))
            body = np.take_along_axis(st, score.argmin(0)[None, ..., None], 0)[0]
            near = ndimage.binary_dilation(body.min(2) < 225, iterations=8)
            for n in range(len(idx)):   # keep her seat marker; drop what strays in from the rest of the page
                ink = st[n].min(2) < 245
                lab, _ = ndimage.label(ndimage.binary_dilation(ink, iterations=2))
                keep = np.isin(lab, np.unique(lab[near & (lab > 0)]))
                st[n][~keep] = 255
            ys, xs = np.nonzero((st.min(3) < 225).any(0))
            box = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
            for i, a in zip(idx, st): dg[i] = gold(square(a.astype(np.uint8), box, DS))
            dg['body', av] = gold(square(body.astype(np.uint8), box, DS))

        for key, idx in groups.items():
            n = len(idx); rows = -(-n // COLS); prow = -(-n // 10)
            W, H = max(min(n, COLS) * TW, min(n, DCOLS) * DS), rows * TH + prow * PS + -(-n // DCOLS) * DS
            sp = Image.new('RGB', (W, H))
            for j, i in enumerate(idx):
                pg = devis[i]['page']; im = Image.fromarray(img(pg))
                dxy, pxy = ((j % COLS) * TW, (j // COLS) * TH), ((j % 10) * PS, rows * TH + (j // 10) * PS)
                gxy = ((j % DCOLS) * DS, rows * TH + prow * PS + (j // DCOLS) * DS)
                sp.paste(drawing(im, pg, text.get(pg, [])), dxy); sp.paste(photo(im), pxy); sp.paste(dg[i], gxy)
                devis[i]['form'] = {'src': f"{out.rstrip('/')}/{key}.webp", 'w': W, 'h': H, 'd': list(dxy), 'p': list(pxy), 'g': list(gxy)}
            sp.save(os.path.join(out, key + '.webp'), quality=80, method=6)
            print(key, n, f'{os.path.getsize(os.path.join(out, key + ".webp")) // 1024} KB')

        # the Devī's body, part by part: āvaraṇas 1–8 from the placement diagrams; the sahasrāra from the 9th table
        # page (Śrī Śrī Mahābhaṭṭārikā within the circle, its labels left out); then the bindu's own page, an empty circle
        subprocess.run(['pdftoppm', '-f', str(TABLE[9]), '-l', str(TABLE[9]), '-r', str(DPI), '-png', pdf, os.path.join(tmp, 't')], check=True)
        t9 = Image.open([os.path.join(tmp, f) for f in sorted(os.listdir(tmp)) if f.startswith('t-')][0]).convert('RGB')
        for x0, y0, x1, y1, _ in text.get(TABLE[9], []):
            t9.paste('white', [round((x0 - 3) * K), round((y0 - 3) * K), round((x1 + 3) * K), round((y1 + 3) * K)])
        a9 = np.asarray(t9); x0, y0, x1, y1 = (round(v * K) for v in TBOX)
        body = Image.new('RGB', (5 * DS, 2 * DS))
        tiles = [dg['body', av] for av in range(1, 9)] + [gold(square(a9, ink_box(a9[y0:y1, x0:x1], x0, y0), DS)), dg[avs[9][0]]]
        for k, t in enumerate(tiles): body.paste(t, ((k % 5) * DS, (k // 5) * DS))
        body.save(os.path.join(out, 'body.webp'), quality=80, method=6)
        print('body', f'{os.path.getsize(os.path.join(out, "body.webp")) // 1024} KB')

        # each āvaraṇa's table page: its large diagram, with every devī's mūrti around that part of the body
        avdir = os.path.join(os.path.dirname(out.rstrip('/')), 'av'); os.makedirs(avdir, exist_ok=True)
        for av, pg in TABLE.items():
            subprocess.run(['pdftoppm', '-f', str(pg), '-l', str(pg), '-r', str(TDPI), '-png', pdf, os.path.join(tmp, f'a{av}')], check=True)
            im = Image.open([os.path.join(tmp, f) for f in sorted(os.listdir(tmp)) if f.startswith(f'a{av}-')][0]).convert('RGB')
            k = TDPI / 72; x0, y0, x1, y1 = (round(v * k) for v in TBOX)
            im = im.crop(ink_box(np.asarray(im)[y0:y1, x0:x1], x0, y0, 235))
            im.thumbnail((TMAX, TMAX), Image.LANCZOS)
            im.save(os.path.join(avdir, f'{av}.webp'), quality=78, method=6)
            print('av', av, im.size, f'{os.path.getsize(os.path.join(avdir, f"{av}.webp")) // 1024} KB')
    json.dump(devis, open(path, 'w'), ensure_ascii=False, indent=0)


if __name__ == '__main__':
    main(*sys.argv[1:5])
