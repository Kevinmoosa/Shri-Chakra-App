"""Convert the Sri Chakra Meru STL into a compact, region-tagged mesh for the app.
Usage: python3 tools/convert_stl.py model.stl assets/meru.bin [icons_dir]
Regions 0-8 = avarana 1-9 (bhupura, 16 petals, 8 petals, 14/10/10/8 triangles, trikona, bindu); 9 = three circles.
Tier heights below were measured from 'Sri_Chakra_Meru_Optimal_200mm.stl' (z-up, mm)."""
import numpy as np, struct, sys
F, OUT = sys.argv[1], sys.argv[2]
d = open(F, 'rb').read(); n = struct.unpack_from('<I', d, 80)[0]
V = np.frombuffer(d, np.dtype([('n','<f4',3),('v','<f4',(3,3)),('a','<u2')]), n, 84)['v'].astype(np.float64)
C = V.mean(1); r = np.hypot(C[:,0], C[:,1]); th = np.degrees(np.arctan2(C[:,1], C[:,0])) % 360; zmax = V[:,:,2].max(1)
reg = np.zeros(n, np.uint8)
for thr, k in [(24.6,3),(32.1,4),(38.6,5),(45.1,6),(51.6,7),(58.05,8)]: reg[zmax > thr] = k
phi = th % 45; rb = 76.3 - 3.5 * np.minimum(phi, 45 - phi) / 22.5          # zig-zag border of 16- vs 8-petal rings
lot = (zmax <= 24.6) & (zmax > 5.3) & (r < 85.2)
reg[lot] = np.where(r[lot] > rb[lot], 1, 2)
reg[(zmax <= 7.35) & (zmax > 5.5) & (r >= 85.2) & (r < 90)] = 9
print('faces per region', np.bincount(reg, minlength=10).tolist())
# weld + creased normals (angle 35 deg), area weighted
P = V.reshape(-1, 3); _, inv = np.unique(np.round(P, 4), axis=0, return_inverse=True); cv = inv.ravel(); nv = cv.max() + 1
fn = np.cross(V[:,1]-V[:,0], V[:,2]-V[:,0]); fu = fn / np.maximum(np.linalg.norm(fn, axis=1, keepdims=True), 1e-12)
order = np.argsort(cv, kind='stable'); cnt = np.bincount(cv, minlength=nv); start = np.cumsum(cnt) - cnt
deg = cnt[cv]; cr = np.repeat(np.arange(cv.size), deg); off = np.arange(deg.sum()) - np.repeat(np.cumsum(deg) - deg, deg)
g = order[start[cv[cr]] + off] // 3; f = cr // 3
m = (np.einsum('ij,ij->i', fu[f], fu[g]) > np.cos(np.radians(35))).astype(float)
N = np.stack([np.bincount(cr, fn[g, k] * m, cv.size) for k in range(3)], 1); N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12)
# to three.js Y-up: (x, z, -y); uniform quantisation
Y = np.stack([P[:,0], P[:,2], -P[:,1]], 1); NY = np.stack([N[:,0], N[:,2], -N[:,1]], 1)
lo = Y.min(0); S = float((Y.max(0) - lo).max()); q = np.round((Y - lo) / S * 65535).astype(np.uint16); qn = np.round(NY * 127).astype(np.int8)
pad = lambda b: b + b'\0' * (-len(b) % 4)
head = [b'MERU', struct.pack('<I3fff', 10, *lo, S, 0)]; body = []
fr = np.repeat(reg, 3)
for k in range(10):
    cs = np.nonzero(fr == k)[0]
    key = np.concatenate([cv[cs, None].astype(np.int64), qn[cs].astype(np.int64)], 1)
    u, first, li = np.unique(key, axis=0, return_index=True, return_inverse=True)
    vi = cs[first]; idx = li.ravel().astype(np.uint16 if len(u) < 65536 else np.uint32)
    head.append(struct.pack('<II', len(u), idx.size)); body += [pad(q[vi].tobytes()), pad(qn[vi].tobytes()), pad(idx.tobytes())]
    print(f'region {k}: {len(u)} verts, {idx.size//3} tris')
open(OUT, 'wb').write(b''.join(head) + b''.join(body)); print('wrote', OUT, sum(map(len, head + body)), 'bytes')
if len(sys.argv) > 3:   # app icons: shaded top view of the real model
    import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt; from matplotlib.collections import PolyCollection
    L = np.array([-.35, .45, .82]); L /= np.linalg.norm(L); o = np.argsort(C[:,2])
    sh = np.clip(.28 + .8 * np.clip(fu[o] @ L, 0, 1), 0, 1)[:, None] * np.array([.95, .72, .32]) + np.array([.04, .02, 0])
    for size in (512, 192, 180):
        fig = plt.figure(figsize=(1, 1), dpi=size); ax = fig.add_axes([0, 0, 1, 1]); ax.set_facecolor('#3a0c16'); fig.patch.set_facecolor('#3a0c16')
        ax.add_collection(PolyCollection(V[o][:, :, :2], facecolors=np.clip(sh, 0, 1), edgecolors='none', antialiased=False))
        ax.set_xlim(-118, 118); ax.set_ylim(-118, 118); ax.axis('off'); fig.savefig(f'{sys.argv[3]}/icon-{size}.png', dpi=size); plt.close(fig)
