#!/usr/bin/env python3
"""Seat every devī on the Meru: adds `pos` [x, y, z] (three.js scene units) to data/devis.json.

Usage: python3 tools/place_devis.py model.stl data/devis.json      (run after parse_devis.py)

Seats follow the placement diagrams in the source book: a plan view with East at the bottom and
North on the right, numbered anticlockwise from East. The model's trikona apex points to −y, so
East is −y and North is +x, and a page point (px, py) lies in model direction (px − cx, cy − py).
Each seat snaps to the model's own geometry: the recessed centre of each small triangle
(āvaraṇas 4–7), the middle of each lotus petal (2–3), the bhūpura (1), the corners of the
trikona (8) and the top of the bindu (9).

The bhūpura. The book draws all three groups of āvaraṇa 1 on one line of the square, as they are
at Devipuram (p. 5). At each gate a mātṛkā stands on one side, and a siddhi and a mudrā share a
point on the other, one drawn just inside the other (p. 22). This Meru's square has three levels,
1.4 mm apart in plan: the top at 5.2 mm and two steps at 3.5 and 1.8 mm, which run round the whole
square and step in at the gates. So each group goes round its own level, in the order they are
recited, from the lowest: siddhis on the lowest step, mātṛkās on the middle one, mudrās on the top.
Every devī keeps the point the book gives her, and where two share a point they stand one above the
other. Her place along a side is kept between the gate and the corner, as it is in the book.
"""
import json, sys
import numpy as np

# numbered positions (pt) in the book's diagrams, in book order
SQUARE = {  # āvaraṇa 1, p. 22; the square's edges lie at x 478 / 1166 and y 194 / 881
    'siddhi': [(900, 842), (519, 616), (745, 233), (1126, 456), (545, 880), (478, 253), (1100, 194), (1166, 821), (967, 881), (677, 194)],
    'matrka': [(743, 880), (478, 456), (906, 194), (1166, 616), (478, 880), (478, 194), (1166, 194), (1166, 881)],
    'mudra': [(900, 881), (478, 616), (743, 194), (1166, 456), (478, 821), (545, 194), (1166, 253), (1100, 881), (1033, 881), (611, 194)]}
GATE_U = .223   # the edges of the gates in the book's square, as a fraction of its half-side
LEVEL = {'siddhi': (1.8, 99.2), 'matrka': (3.5, 97.8), 'mudra': (5.2, 96.4)}   # height (mm) and half-side along the middle of each level
GATE = 17.9     # a devī beside a gate stands 0.8 mm from its wall, which lies 17.1 mm from the middle of the side on every level
RING = {  # āvaraṇas 2–7 (pp. 55, 73, 83, 101, 114, 126)
    2: [(719, 864), (848, 840), (959, 767), (1027, 659), (1055, 528), (1028, 402), (954, 288), (847, 216),
        (719, 192), (592, 219), (485, 292), (408, 401), (384, 526), (407, 657), (479, 761), (589, 836)],
    3: [(717, 167), (1087, 537), (717, 907), (347, 537), (979, 275), (979, 799), (455, 799), (455, 275)],
    4: [(716, 828), (848, 693), (916, 603), (991, 503), (990, 455), (912, 359), (855, 282), (715, 152),
        (577, 282), (518, 355), (441, 452), (438, 507), (515, 605), (584, 692)],
    5: [(722, 895), (863, 709), (948, 561), (948, 497), (867, 356), (720, 180), (580, 359), (495, 497), (495, 562), (580, 710)],
    6: [(715, 905), (876, 670), (932, 560), (930, 500), (867, 380), (715, 166), (565, 380), (499, 497), (499, 559), (554, 673)],
    7: [(715, 848), (907, 652), (913, 589), (853, 453), (715, 238), (580, 459), (523, 591), (526, 652)]}
PETAL_R = {2: 81.0, 3: 71.0}   # mid-radius of the 16 and the 8 petals (mm)


def load(path):
    d = open(path, 'rb').read()
    n = np.frombuffer(d, '<u4', 1, 80)[0]
    return np.frombuffer(d, np.dtype([('n', '<f4', 3), ('v', '<f4', (3, 3)), ('a', '<u2')]), n, 84)['v'].astype(float)


def main(stl, path):
    V = load(stl)
    lo, hi = V[:, :, :2].min(1), V[:, :, :2].max(1)

    def ztop(x, y):  # height of the highest surface above (x, y)
        m = (lo[:, 0] <= x) & (hi[:, 0] >= x) & (lo[:, 1] <= y) & (hi[:, 1] >= y)
        a, b, c = V[m, 0], V[m, 1], V[m, 2]
        e0, e1, q = b[:, :2] - a[:, :2], c[:, :2] - a[:, :2], np.array([x, y]) - a[:, :2]
        den = e0[:, 0] * e1[:, 1] - e1[:, 0] * e0[:, 1]
        ok = abs(den) > 1e-12; den = np.where(ok, den, 1)
        u = (q[:, 0] * e1[:, 1] - e1[:, 0] * q[:, 1]) / den
        w = (e0[:, 0] * q[:, 1] - q[:, 0] * e0[:, 1]) / den
        ins = ok & (u >= -1e-9) & (w >= -1e-9) & (u + w <= 1 + 1e-9)
        z = a[ins, 2] + u[ins] * (b[ins, 2] - a[ins, 2]) + w[ins] * (c[ins, 2] - a[ins, 2])
        return z.max() if len(z) else None

    # recessed centre of each small triangle = a vertex lower than all its neighbours
    P, inv = np.unique(V.reshape(-1, 3).round(3), axis=0, return_inverse=True)
    T = inv.reshape(-1, 3)
    E = np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]])
    mn = np.full(len(P), np.inf)
    np.minimum.at(mn, E[:, 0], P[E[:, 1], 2]); np.minimum.at(mn, E[:, 1], P[E[:, 0], 2])
    pits = P[P[:, 2] < mn - .05]
    levels = sorted(set(pits[:, 2].round(2)))
    cand = {4 + i: pits[pits[:, 2].round(2) == z] for i, z in enumerate(levels)}
    assert [len(cand[k]) for k in (4, 5, 6, 7)] == [14, 10, 10, 8], [len(v) for v in cand.values()]
    for k, n in ((2, 16), (3, 8)):
        t, r = np.radians(np.arange(n) * 360 / n), PETAL_R[k]
        cand[k] = np.array([(r * np.cos(a), r * np.sin(a), ztop(r * np.cos(a), r * np.sin(a))) for a in t])

    wrap = lambda x: (x + np.pi) % (2 * np.pi) - np.pi
    seats = {}
    for k, pts in RING.items():  # match by angle, keeping the cyclic order
        p = np.array(pts, float); c = p.mean(0)
        a = np.arctan2(c[1] - p[:, 1], p[:, 0] - c[0])
        q = cand[k]; b = np.arctan2(q[:, 1], q[:, 0])
        ia, ib, n = np.argsort(a), np.argsort(b), len(p)
        s = min(range(n), key=lambda s: (wrap(a[ia] - b[ib[(np.arange(n) + s) % n]]) ** 2).sum())
        out = np.empty((n, 3)); out[ia] = q[ib[(np.arange(n) + s) % n]]
        err = np.degrees(abs(wrap(a - np.arctan2(out[:, 1], out[:, 0]))))
        print(f'āvaraṇa {k}: {n} seats, page-to-model angle error max {err.max():.0f}°')
        seats[(k, '')] = out

    def along(u, half):  # the book's place along a side → mm on the model, kept between the gate and the corner
        a = abs(u)
        return np.sign(u) * (a / GATE_U * GATE if a <= GATE_U else GATE + (a - GATE_U) / (1 - GATE_U) * (half - GATE))

    for g, pts in SQUARE.items():  # each group goes round its own level of the square
        h, r = LEVEL[g]; out = []
        for px, py in pts:
            u, v = (px - 822) / 344, (py - 537.5) / 343.5
            x, y = (along(u, r), -np.sign(v) * r) if abs(v) >= abs(u) else (np.sign(u) * r, -along(v, r))
            z = ztop(x, y)
            assert z is not None and abs(z - h) < .05, (g, px, py, x, y, z)   # she stands on her level
            out.append((x, y, z))
        seats[(1, g)] = np.array(out)

    top = P[(P[:, 2] > 57.95) & (P[:, 2] < 58.05) & (np.hypot(P[:, 0], P[:, 1]) > 5)]
    corners = [top[top[:, 1].argmin()], top[top[:, 0].argmax()], top[top[:, 0].argmin()]]  # E apex, NW, SW
    seats[(8, '')] = np.array([(x * .6, y * .6, ztop(x * .6, y * .6)) for x, y, _ in corners])
    peak = P[P[:, 2].argmax()]
    seats[(9, '')] = np.array([(0, 0, peak[2])])

    devis = json.load(open(path))
    seen = {}
    for d in devis:
        key = (d['av'], d['grp'] if d['av'] == 1 else '')
        i = seen[key] = seen.get(key, -1) + 1
        x, y, z = seats[key][i]
        d['pos'] = [round(x / 100, 4), round(z / 100, 4), round(-y / 100, 4)]  # STL mm → three.js (x, z, −y) / 100
    assert all(len(seats[k]) == n + 1 for k, n in seen.items()), seen
    json.dump(devis, open(path, 'w'), ensure_ascii=False, indent=0)
    print(f'{len(devis)} devīs seated')


if __name__ == '__main__':
    main(*sys.argv[1:3])
