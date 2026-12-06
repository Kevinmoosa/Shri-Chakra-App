// Interactive 3D Śrī Meru: loads assets/meru.bin (see tools/convert_stl.py), one mesh per region.
// Regions 0–8 = āvaraṇa 1–9, region 9 = the three circles. A devī's seat is marked with mark(pos, label, dv).
import * as THREE from 'three';   // three@0.170.0 via the import map in index.html
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const GOLD = new THREE.Color(0xe0b25a), DIM = new THREE.Color(0x4f3922), HOT = new THREE.Color(0xffd27a);
// camera focus per region: target height (scene units), distance, elevation (deg)
const VIEW = [[.05, 3.1, 48], [.13, 2.45, 52], [.2, 2.05, 55], [.3, 1.65, 58], [.37, 1.35, 61], [.43, 1.08, 63], [.5, .85, 65], [.56, .66, 67], [.62, .5, 70], [.07, 2.8, 50]];

async function fetchBin(url, onProgress) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const total = +res.headers.get('content-length') || 0, reader = res.body?.getReader();
  if (!reader) return res.arrayBuffer();
  const parts = []; let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value); got += value.length; onProgress?.(got, total);
  }
  const out = new Uint8Array(got); let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  return out.buffer;
}

function parse(buf) {
  const dv = new DataView(buf);
  if (String.fromCharCode(...new Uint8Array(buf, 0, 4)) !== 'MERU') throw new Error('Bad model file');
  const nreg = dv.getUint32(4, true), lo = [8, 12, 16].map((o) => dv.getFloat32(o, true)), S = dv.getFloat32(20, true);
  let o = 28; const cnt = [];
  for (let k = 0; k < nreg; k++, o += 8) cnt.push([dv.getUint32(o, true), dv.getUint32(o + 4, true)]);
  const pad = (x) => (x + 3) & ~3;
  return cnt.map(([nv, ni]) => {
    const pos = new Uint16Array(buf, o, nv * 3); o += pad(nv * 6);
    const nor = new Int8Array(buf, o, nv * 3); o += pad(nv * 3);
    const big = nv >= 65536, idx = big ? new Uint32Array(buf, o, ni) : new Uint16Array(buf, o, ni); o += pad(ni * (big ? 4 : 2));
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3, true));
    g.setAttribute('normal', new THREE.BufferAttribute(nor, 3, true));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    return { g, lo, S };
  });
}

export async function createMeru(host, { onPick, onProgress } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  host.prepend(renderer.domElement);
  const scene = new THREE.Scene(), pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const sun = new THREE.DirectionalLight(0xfff0d0, 1.4); sun.position.set(2, 4, 1.5);
  scene.add(sun, new THREE.HemisphereLight(0xffe1b0, 0x3a0c16, 0.5));
  const camera = new THREE.PerspectiveCamera(32, 1, 0.02, 40);
  const controls = new OrbitControls(camera, renderer.domElement);
  Object.assign(controls, { enableDamping: true, enablePan: false, minDistance: .35, maxDistance: 6, maxPolarAngle: Math.PI * .47, autoRotate: true, autoRotateSpeed: .5 });
  controls.target.set(0, .1, 0); camera.position.set(0, 2.3, 2.1).multiplyScalar(host.clientWidth < host.clientHeight * 1.1 ? 1.25 : 1);
  controls.addEventListener('start', () => { controls.autoRotate = false; fly = null; });

  // binary mesh; hosts that cannot serve .bin get the same bytes as base64 text
  const buf = await fetchBin(new URL('../assets/meru.bin', import.meta.url), onProgress).catch(async () => {
    const s = atob(new TextDecoder().decode(await fetchBin(new URL('../assets/meru.b64.txt', import.meta.url), onProgress)).trim());
    const u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
    return u.buffer;
  });
  const parts = parse(buf);
  const root = new THREE.Group(); root.scale.setScalar(.01); scene.add(root);
  const meshes = parts.map(({ g, lo, S }, k) => {
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: GOLD, metalness: .9, roughness: .3, emissive: 0xff7a00, emissiveIntensity: 0 }));
    m.scale.setScalar(S); m.position.set(...lo); m.userData.region = k; root.add(m);
    return m;
  });

  let sel = null, fly = null;
  // flights orbit the Meru: target, azimuth, elevation and distance are eased separately
  const flyTo = (t, az, el, d) => {
    const o = camera.position.clone().sub(controls.target), d0 = o.length(), a0 = Math.atan2(o.x, o.z);
    fly = { t0: performance.now(), ft: controls.target.clone(), tt: t, a0, da: (az - a0 + 3 * Math.PI) % (2 * Math.PI) - Math.PI,
      e0: Math.asin(o.y / d0), e1: el * Math.PI / 180, d0, d1: d * (camera.aspect < 1 ? 1.25 : 1) };
    controls.autoRotate = false;
  };
  const azNow = () => Math.atan2(camera.position.x - controls.target.x, camera.position.z - controls.target.z);
  function select(k, move = true) {
    sel = k; mark(null);
    meshes.forEach((m, i) => { const on = k == null || i === k; m.material.color.copy(k == null ? GOLD : on ? HOT : DIM); m.material.envMapIntensity = k == null ? 1 : on ? 1.25 : .3; m.material.emissiveIntensity = 0; });
    if (!move) return;
    const [ty, d, el] = k == null ? [.1, 2.9, 45] : VIEW[k];   // null: the whole Meru
    flyTo(new THREE.Vector3(0, ty, 0), azNow(), el, d);
  }

  // a devī's seat: a glowing pin, and a name tag (a button carrying data-dv) that follows it
  const pin = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshBasicMaterial({ color: 0xff5a36, depthTest: false, transparent: true }));
  pin.renderOrder = 1; pin.visible = false; scene.add(pin);
  const tag = Object.assign(document.createElement('button'), { className: 'tag', hidden: true }), v = new THREE.Vector3();
  host.append(tag);
  function mark(p, label, dv) {
    pin.visible = !!p; tag.hidden = !p;
    if (!p) return;
    pin.position.set(p[0], p[1], p[2]); pin.userData.y = p[1]; tag.textContent = label; tag.dataset.dv = dv;
    // look at her from outside, closer and steeper toward the centre; on the bhūpura come close and low, so that its
    // three levels show and it is clear which one she stands on
    const r = Math.hypot(p[0], p[2]), edge = r > .9;
    flyTo(pin.position.clone(), r > .02 ? Math.atan2(p[0], p[2]) : azNow(), edge ? 22 : 70 - 20 * Math.min(1, r), edge ? .38 : Math.min(1.8, .42 + 1.2 * r));
  }

  // tap (not drag) picks a region
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let down = null;
  renderer.domElement.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY, performance.now()]; });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 8 || performance.now() - down[2] > 600) return;
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(meshes, false)[0];
    if (hit) onPick?.(hit.object.userData.region, hit.point);
  });

  let W = 1, H = 1;
  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    W = w; H = h;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.fov = w < h ? 44 : 32; camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(host); resize();

  const ease = (x) => x < .5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
  renderer.setAnimationLoop((now) => {
    if (!host.offsetParent) return;                       // view hidden: skip work
    if (fly) {
      const p = Math.min(1, (now - fly.t0) / 900), q = ease(p), t = controls.target.lerpVectors(fly.ft, fly.tt, q);
      const a = fly.a0 + fly.da * q, e = fly.e0 + (fly.e1 - fly.e0) * q, d = fly.d0 + (fly.d1 - fly.d0) * q;
      camera.position.set(t.x + Math.sin(a) * Math.cos(e) * d, t.y + Math.sin(e) * d, t.z + Math.cos(a) * Math.cos(e) * d);
      if (p === 1) fly = null;
    }
    if (sel != null) meshes[sel].material.emissiveIntensity = .26 + .16 * Math.sin(now / 320);
    controls.update();
    if (pin.visible) {
      const rad = camera.position.distanceTo(pin.position) * .013;
      pin.position.y = pin.userData.y + rad;   // resting on her seat (the pulse below does not move it)
      pin.scale.setScalar(rad * (1 + .2 * Math.sin(now / 250)));
      v.copy(pin.position).project(camera);
      tag.style.transform = `translate(${(v.x + 1) * W / 2}px,${(1 - v.y) * H / 2}px) translate(-50%,calc(-100% - 14px))`;
    }
    renderer.render(scene, camera);
  });
  return { select, resize, mark };
}
