// Panggung 3D: berjalan, berenang, kamera, tokoh, dan benda misi di dunia yang luas. Tidak tahu isi misinya; index.js yang mengatur.
import * as T from 'three';
import { dispose, shellGeo, jarModel, bloomModel, starModel } from './props.js';
import { height, makeWorld, regrid, isFree, open, blocksNear, regionAt, HALF, STEP, N, WATER, BODY, SPOT, mix, smooth } from './world.js';
import { createLand } from './land.js';
import { heroAt } from './look.js';
import { makeMascot } from './mascots.js';
import { createMirror } from './water.js';
import { createPost } from './post.js';
import { createParticles } from './particles.js';

const { sin, cos, PI, min, max, hypot, atan2, floor, abs } = Math;
const SPEED = 5.2, turnTo = (a, b) => ((b - a + PI * 5) % (PI * 2)) - PI, SWIMS = { tito: 1, nahla: 1 };
const top = (x, z) => { const h = height(x, z); return h < -1.1 ? h : max(h, WATER); }; // tempat benda diletakkan: di air dangkal mengikuti permukaan

// Tingkat mutu. 0: semua efek (komputer), 1: HP bagus, 2: tanpa pantulan, bayangan, dan efek layar, 3: resolusi paling hemat
const QUALITY = [{ ratio: 2, post: { samples: 4, steps: 14, ao: true }, mirror: 0.5, every: 1, bits: 1 }, { ratio: 1.5, post: { samples: 2, steps: 8, ao: false }, mirror: 0.34, every: 2, bits: 0.7 }, { ratio: 1.25, bits: 0.4 }, { ratio: 1, bits: 0.25 }], LEVEL = 'metiq_adv_mutu';

export function createStage(host, { who, tone, low, force, onSlow, onLost }) {
  const canvas = document.createElement('canvas'); canvas.className = 'adv-canvas'; const gl = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); host.prepend(canvas);
  let level = matchMedia('(pointer: coarse)').matches ? 1 : 0; try { level = max(level, min(3, +sessionStorage.getItem(LEVEL) || 0)); } catch (e) { /* tanpa penyimpanan */ } if (low) level = max(2, level); if (force !== undefined) level = force;
  gl.shadowMap.type = T.PCFShadowMap; gl.shadowMap.enabled = level < 2; gl.shadowMap.autoUpdate = false; gl.info.autoReset = false; gl.toneMapping = T.CustomToneMapping; // hanya berlaku saat menggambar langsung ke layar (tingkat 2 dan 3)
  const scene = new T.Scene(); scene.fog = new T.Fog('#bfeaf8', 45, 150);
  const cam = new T.PerspectiveCamera(45, 1, 0.5, 320), time = { value: 0 }, hemi = new T.HemisphereLight('#ffffff', '#9db96a', 1.6), sun = new T.DirectionalLight('#fff0cf', 2.5), fill = new T.DirectionalLight('#eef4ff', 0.7); fill.position.set(4, 8, 15); scene.add(hemi, sun, sun.target, fill); cam.layers.enable(1);
  const mirror = createMirror(WATER), dust = createParticles(scene, time); let post = null;
  sun.castShadow = level < 2; sun.shadow.mapSize.setScalar(level ? 1536 : 2048); sun.shadow.radius = 2.2; sun.shadow.bias = -0.0009; sun.shadow.normalBias = 0.045; Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 52 }); const veil = (m) => { m.layers.set(1); return m; }; // lapisan 1 tidak masuk pantulan
  const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,250,215,.95)'); g.addColorStop(0.45, 'rgba(255,236,150,.35)'); g.addColorStop(1, 'rgba(255,230,120,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })();
  const glow = (s) => { const g = veil(new T.Sprite(new T.SpriteMaterial({ map: glowTex, depthWrite: false, transparent: true, color: new T.Color(1.35, 1.25, 1.05), fog: false }))); g.scale.setScalar(s); return g; };
  const W = makeWorld(), land = createLand(time, { level, mirror, dust, glow }); scene.add(land.group);
  const hero = makeMascot(who); scene.add(hero.root); const swims = !!SWIMS[who];
  const spotM = new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;void main(){gl_FragColor=vec4(.05,.2,.15,.42*smoothstep(.5,.1,length(u-.5)));}' });
  const mkSpot = () => { const m = new T.Mesh(new T.CircleGeometry(0.95, 28).rotateX(-PI / 2), spotM); scene.add(veil(m)); return m; }, spot = mkSpot();
  // tanda di atas kepala teman: ! ada tugas, … sedang dikerjakan, ? sudah siap dilaporkan, ♥ selesai
  const signs = {}; const signM = (k) => signs[k] || (signs[k] = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = k === '♥' ? '#ff6f91' : k === '…' ? '#ffffff' : '#ffc21f'; x.strokeStyle = '#ffffff'; x.lineWidth = 8; x.beginPath(); x.arc(64, 58, 46, 0, 7); x.fill(); x.stroke(); x.beginPath(); x.moveTo(50, 98); x.lineTo(64, 122); x.lineTo(78, 98); x.fill(); x.fillStyle = k === '♥' ? '#ffffff' : '#0b4a4d'; x.font = '900 72px system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(k, 64, k === '…' ? 44 : 62); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return new T.SpriteMaterial({ map: t, depthWrite: false, fog: false, toneMapped: false }); })());
  const ringM = () => new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false, opacity: 0 });
  const goal = new T.Mesh(new T.RingGeometry(0.36, 0.48, 32).rotateX(-PI / 2), ringM()); goal.renderOrder = 3; scene.add(veil(goal)); let goalT = 1;
  const ripples = [...Array(6)].map(() => { const m = new T.Mesh(new T.RingGeometry(0.86, 1, 32).rotateX(-PI / 2), ringM()); m.renderOrder = 2; scene.add(veil(m)); return { m, t: 1 }; }); let ripN = 0;
  const arrow = (() => { const s = new T.Shape(); [[0, 0.42], [0.34, 0], [0.13, 0], [0.13, -0.3], [-0.13, -0.3], [-0.13, 0], [-0.34, 0]].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const m = new T.Mesh(new T.ExtrudeGeometry(s, { depth: 0.1, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2 }).rotateX(PI / 2), new T.MeshLambertMaterial({ color: '#ffc21f', emissive: '#7a4a00' })); m.scale.setScalar(1.25); m.visible = false; scene.add(m); return m; })();
  const NB = 90, bits = new T.InstancedMesh(new T.PlaneGeometry(0.16, 0.1), new T.MeshBasicMaterial({ side: T.DoubleSide }), NB), bit = [...Array(NB)].map((_, i) => { bits.setColorAt(i, new T.Color(['#ffc21f', '#ff6f91', '#35e0bd', '#4d96ff', '#ffffff'][i % 5])); return {}; }), O = new T.Object3D(); bits.frustumCulled = false; bits.visible = false; scene.add(bits); let bitT = 9;
  const burst = (n, power) => { bit.forEach((b, i) => { const a = Math.random() * 6.28, v = Math.random() * power; Object.assign(b, { on: i < n, x: me.pos.x, y: me.y + 1.6, z: me.pos.z, vx: cos(a) * v, vz: sin(a) * v, vy: 2.5 + Math.random() * power * 1.3, r: Math.random() * 6 }); }); bitT = 0; bits.visible = true; };

  /* ---------- Keadaan ---------- */
  const me = { pos: new T.Vector3(), y: 0, dir: 0, speed: 0, phase: 0, target: null, path: [], idle: 0, cheer: 0, wave: 0, lift: 0, jump: 0, best: 1e9, stuck: 0, swim: 0, wet: 0 };
  let t = 0, items = [], npcs = [], paused = true, close = false, onTouch = () => {}, onMove = () => {}, moved = 0, aim = null, dead = false, ready = false, focus = null, bub = 0, extra = [], woke = {}, bud = null;

  /* ---------- Jalur: garis lurus bila bebas, jika tidak lewat kisi 0,5 satuan ---------- */
  const un = (i) => i * STEP - HALF, cell = (v) => min(N - 1, max(0, Math.round((v + HALF) / STEP)));
  const clear = (x, z) => { for (let n = 0; n < 3; n++) for (const [bx, bz, br] of blocksNear(x, z)) { const d = hypot(x - bx, z - bz), R = br + BODY; if (d < R) { const k = R / (d || 1); x = bx + (x - bx || 0.01) * k; z = bz + (z - bz) * k; } } return [x, z]; };
  const seen = (a, b) => { const n = Math.ceil(hypot(b.x - a.x, b.z - a.z) / 0.3); for (let i = 1; i <= n; i++) if (!isFree(mix(a.x, b.x, i / n), mix(a.z, b.z, i / n))) return false; return true; };
  const from = new Int32Array(N * N), queue = new Int32Array(N * N);
  function route(a, b) {
    if (isFree(b.x, b.z) && seen(a, b)) return [b]; from.fill(-1); let s0 = cell(a.z) * N + cell(a.x);
    if (!W.walk[s0]) { let bd = 1e9; const ci = cell(a.x), cj = cell(a.z); for (let j = max(0, cj - 5); j <= min(N - 1, cj + 5); j++) for (let i = max(0, ci - 5); i <= min(N - 1, ci + 5); i++) if (W.walk[j * N + i]) { const d = hypot(un(i) - a.x, un(j) - a.z); if (d < bd) { bd = d; s0 = j * N + i; } } }
    let q = 1, end = s0, ed = 1e9; queue[0] = s0; from[s0] = s0; const ti = cell(b.x), tj = cell(b.z);
    for (let h = 0; h < q; h++) { const k = queue[h], ki = k % N, d = hypot(ki - ti, (k - ki) / N - tj); if (d < ed) { ed = d; end = k; if (d < 0.5) break; } for (const o of [1, -1, N, -N, N + 1, N - 1, -N + 1, -N - 1]) { const n = k + o; if (n >= 0 && n < N * N && W.walk[n] && from[n] < 0 && abs(n % N - ki) < 2) { from[n] = k; queue[q++] = n; } } }
    const pts = [ed < 1.5 && isFree(b.x, b.z) ? b : { x: un(end % N), z: un(floor(end / N)) }]; for (let k = end; ; k = from[k]) { pts.push({ x: un(k % N), z: un(floor(k / N)) }); if (k === from[k]) break; } pts.reverse();
    const out = []; let now = a, i = 0; while (i < pts.length) { let j = min(pts.length - 1, i + 90); while (j > i && !seen(now, pts[j])) j = j - i > 12 ? j - 6 : j - 1; out.push(pts[j]); now = pts[j]; i = j + 1; } return out;
  }
  function walkTo(x, z, exact) {
    if (paused) return; const near = !exact && items.find((s) => s.on && hypot(s.x - x, s.z - z) < 1.1); if (near) { x = near.x; z = near.z; } // ketukan dekat benda dianggap menuju benda itu
    npcs.forEach((n) => { n.want = false; }); [x, z] = clear(x, z); me.path = route({ x: me.pos.x, z: me.pos.z }, { x, z }); me.target = me.path[me.path.length - 1]; ({ x, z } = me.target); me.best = 1e9; me.stuck = 0; items.forEach((s) => { if (hypot(s.x - x, s.z - z) < s.r) s.armed = true; });
    goal.position.set(x, top(x, z) + 0.06, z); goalT = 0;
  }
  function walkNpc(n) { if (hypot(n.x - me.pos.x, n.z - me.pos.z) < 2.6) return onTouch(n.id); walkTo(n.x + sin(n.dir) * 1.8, n.z + cos(n.dir) * 1.8, true); n.want = true; }

  /* ---------- Masukan ---------- */
  const ray = new T.Raycaster(), v2 = new T.Vector2(), hit = new T.Vector3(); let holding = false, holdAt = 0; const off = new AbortController(), sig = { signal: off.signal };
  // titik ketukan: susuri sinar pada kisi tinggi tanah
  function ground() { const o = ray.ray.origin, d = ray.ray.direction; let a = 0; const under = o.y < WATER; for (let s = 1; s < 190; s += s < 40 ? 0.4 : 1) { const x = o.x + d.x * s, y = o.y + d.y * s, z = o.z + d.z * s; if (y < height(x, z)) { let lo = a, hi = s; for (let i = 0; i < 7; i++) { const m = (lo + hi) / 2; if (o.y + d.y * m < height(o.x + d.x * m, o.z + d.z * m)) hi = m; else lo = m; } return [o.x + d.x * hi, o.z + d.z * hi]; } if (under && y > WATER) break; a = s; } const f = min(46, a); return [o.x + d.x * f, o.z + d.z * f]; }
  function tap(e, first) {
    const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2);
    // benda melayang di atas tanah: ketukan tepat pada gambarnya selalu menuju benda itu
    const px = (o, up) => { hit.copy(o.position); hit.y += up; hit.project(cam); return hit.z > 1 ? 1e9 : hypot((hit.x - v2.x) * r.width / 2, (hit.y - v2.y) * r.height / 2); };
    if (first) { const n = npcs.map((x) => [x, min(px(x.m.root, 1.4), px(x.m.root, 2.9))]).sort((a, b) => a[1] - b[1])[0]; if (n && n[1] < 54 && hypot(n[0].x - me.pos.x, n[0].z - me.pos.z) < 26) return walkNpc(n[0]); }
    const on = items.filter((s) => s.on).map((s) => [s, px(s.m, s.up)]).sort((a, b) => a[1] - b[1])[0]; if (on && on[1] < on[0].px && hypot(on[0].x - me.pos.x, on[0].z - me.pos.z) < 26) return walkTo(on[0].x, on[0].z, true);
    ray.setFromCamera(v2, cam); walkTo(...ground());
  }
  canvas.addEventListener('pointerdown', (e) => { if (!e.isPrimary || paused) return; holding = true; holdAt = performance.now(); try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* penunjuk sudah lepas */ } tap(e, true); }, sig);
  canvas.addEventListener('pointermove', (e) => { last = e; }, sig); let last = null;
  const drag = () => { if (holding && last && !paused && performance.now() - holdAt > 160) { holdAt = performance.now(); if (!npcs.some((n) => n.want)) tap(last); } }; // jari ditahan: tokoh terus mengikuti
  ['pointerup', 'pointercancel'].forEach((n) => canvas.addEventListener(n, () => { holding = false; last = null; }, sig));
  const keys = {}, KEY = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  addEventListener('keydown', (e) => { if (KEY[e.key] && !paused && !e.target.closest('input,select,textarea')) { keys[e.key] = 1; e.preventDefault(); } }, sig); addEventListener('keyup', (e) => { delete keys[e.key]; }, sig); addEventListener('blur', () => { for (const k in keys) delete keys[k]; holding = false; }, sig);

  function move(dt) {
    let dx = 0, dz = 0, far = 9; const p = me.pos; if (!paused) for (const k in keys) { dx += KEY[k][0]; dz += KEY[k][1]; }
    if (paused) dx = dz = 0; else if (dx || dz) { me.target = null; npcs.forEach((n) => { n.want = false; }); }
    else if (me.target) {
      let to = me.path[0]; if (me.path.length > 1 && hypot(to.x - p.x, to.z - p.z) < 0.3) { me.path.shift(); to = me.path[0]; me.best = 1e9; }
      dx = to.x - p.x; dz = to.z - p.z; far = hypot(dx, dz); if (far < me.best - 0.02) { me.best = far; me.stuck = 0; } else me.stuck += dt;
      if ((me.path.length < 2 && far < 0.12) || me.stuck > 1.2) { me.target = null; dx = dz = 0; }
    }
    const L = hypot(dx, dz), want = L ? SPEED * mix(1, 0.88, me.wet) * min(1, 0.35 + (me.target && me.path.length > 1 ? 9 : far) / 1.2) : 0; me.speed += (want - me.speed) * min(1, dt * 9);
    if (L) { dx /= L; dz /= L; me.dir += turnTo(me.dir, atan2(dx, dz)) * min(1, dt * 11); const st = min(me.speed * dt, far); let [nx, nz] = clear(p.x + dx * st, p.z + dz * st); if (!open(nx, nz)) { if (open(nx, p.z)) nz = p.z; else if (open(p.x, nz)) nx = p.x; else { nx = p.x; nz = p.z; } } p.x = nx; p.z = nz; me.idle = 0; }
    else { me.idle += dt; if (me.idle > 0.9 || close) me.dir += turnTo(me.dir, 0) * min(1, dt * 5); }
    const w = min(1, me.speed / SPEED), before = me.phase; me.phase += dt * 11.5 * w; const fl = height(p.x, p.z); me.wet = smooth(-0.9, -2.3, fl); me.swim += ((swims ? me.wet : 0) - me.swim) * min(1, dt * 5); me.y += (fl + me.swim * 1.15 - me.y) * min(1, dt * 12);
    if (w > 0.3 && me.swim < 0.3 && floor(before / PI) !== floor(me.phase / PI)) { const wade = fl < WATER - 0.02 && fl > -1.3; tone(wade ? 420 : me.wet ? 150 : 190, 0, 0.07, wade ? 0.025 : 0.03, 'triangle'); if (wade) { const r = ripples[ripN++ % 6]; r.t = 0; r.m.position.set(p.x, WATER + 0.05, p.z); dust.burst(9, [p.x, WATER + 0.05, p.z], { color: '#f2ffff', up: 2.1, out: 0.9, size: 0.13, grav: -7 }); } else { const r = regionAt(p.x, p.z), c = r === 'desert' ? '#f0c888' : r === 'sea' ? '#d8e8e0' : fl > 9.5 ? '#ffffff' : fl < 0.42 ? '#f3dba6' : null; if (c) dust.burst(6, [p.x, fl + 0.05, p.z], { color: c, up: 0.7, size: 0.28, life: 0.55, grav: -1 }); } }
    if (me.wet > 0.4 && (bub -= dt) < 0) { bub = w > 0.3 ? 0.28 : 0.9; dust.burst(3, [p.x + sin(me.dir) * 0.3, me.y + 2, p.z + cos(me.dir) * 0.3], { color: '#e6fdff', up: 1.1, out: 0.25, size: 0.17, life: 1.9, kind: 2, grav: 0.7 }); }
    me.cheer += ((t < me.jump ? 1 : 0) - me.cheer) * min(1, dt * 9); me.lift = t < me.jump ? abs(sin((me.jump - t) * 7)) * 0.55 * me.cheer : me.lift * 0.8; me.wave += ((me.idle > 1.6 && me.idle % 9 < 3.2 && !paused ? 1 : 0) - me.wave) * min(1, dt * 6);
    hero.root.position.set(p.x, me.y, p.z); hero.root.rotation.y = me.dir; hero.update(t, dt, { phase: me.phase, walk: w, cheer: me.cheer, wave: me.wave, lift: me.lift, swim: me.swim }); spot.position.set(p.x, top(p.x, p.z) + 0.05, p.z); spot.scale.setScalar(1.15 - me.lift * 0.5 - me.swim * 0.2); heroAt.value.set(p.x, me.y + 1.2, p.z);
    for (const n of npcs) {
      const d = hypot(p.x - n.x, p.z - n.z); n.m.root.visible = d < 60; if (d > 60) continue; const a = d < 9 ? atan2(p.x - n.x, p.z - n.z) : 0; n.dir += turnTo(n.dir, a) * min(1, dt * 3); n.m.root.rotation.y = n.dir; const c = t < me.jump && d < 8 ? 1 : 0; n.c += (c - n.c) * min(1, dt * 8); n.m.update(t + n.x, dt, { phase: 0, walk: 0, cheer: n.c, wave: !paused && t % 6 < 2.6 && d < 22 ? 1 : 0, lift: n.c * abs(sin(t * 7)) * 0.4, swim: 0 }); n.sign.position.y = 3.05 + sin(t * 3) * 0.1;
      if (paused) continue; if (d < 2.7) { if (n.want || (n.armed && n.auto)) { n.want = n.armed = false; me.target = null; onTouch(n.id); return; } } else if (d > 3.4) n.armed = true; if (n.want && !me.target && d < 4) { n.want = false; onTouch(n.id); return; }
    }
    if ((moved += dt) > 0.2) { moved = 0; onMove(p.x, p.z, regionAt(p.x, p.z)); }
  }

  /* ---------- Teman bermain (HP lain): mengikuti jalur yang dikirim, sedikit lebih cepat bila tertinggal ---------- */
  const plate = (text, big) => { const c = document.createElement('canvas'), x = c.getContext('2d'), f = big ? '84px system-ui, sans-serif' : '900 44px system-ui, sans-serif'; x.font = f; c.width = big ? 150 : Math.ceil(x.measureText(text).width) + 56; c.height = big ? 150 : 72; x.font = f; x.textAlign = 'center'; x.textBaseline = 'middle'; if (big) { x.fillStyle = '#ffffff'; x.beginPath(); x.arc(75, 66, 62, 0, 7); x.fill(); x.beginPath(); x.moveTo(56, 118); x.lineTo(75, 148); x.lineTo(94, 118); x.fill(); x.fillStyle = '#0b4a4d'; x.fillText(text, 75, 72); } else { x.fillStyle = '#0b4a4d'; x.beginPath(); x.roundRect(2, 2, c.width - 4, 68, 34); x.fill(); x.fillStyle = '#ffffff'; x.fillText(text, c.width / 2, 38); }
    const t2 = new T.CanvasTexture(c); t2.colorSpace = T.SRGBColorSpace; const s = veil(new T.Sprite(new T.SpriteMaterial({ map: t2, depthWrite: false, fog: false, toneMapped: false }))); s.scale.set(c.width / c.height, 1, 1).multiplyScalar(big ? 1.7 : 0.62); s.renderOrder = 7; return s; };
  const drop = (s) => { if (!s) return; s.removeFromParent(); s.material.map.dispose(); s.material.dispose(); };
  const budPlace = (x, z) => { bud.pos.set(x, 0, z); bud.path = []; bud.wet = smooth(-0.9, -2.3, height(x, z)); bud.swim = SWIMS[bud.who] ? bud.wet : 0; bud.y = height(x, z) + bud.swim * 1.15; };
  function buddy(id, name, x, z) { if (bud) { drop(bud.say); drop(bud.tag); dispose(bud.m.root); dispose(bud.spot); bud = null; } if (!id) return; bud = { who: id, m: makeMascot(id), pos: new T.Vector3(), path: [], y: 0, dir: 0, phase: 0, speed: 0, cheer: 0, lift: 0, jump: 0, sayT: 0, say: null, away: false, spot: mkSpot(), tag: plate(name) }; scene.add(bud.m.root, bud.tag); budPlace(x, z); }
  function buddyTo(v) { if (!bud) return; const [x, z] = v, d = hypot(x - bud.pos.x, z - bud.pos.z); if (d > 16) budPlace(x, z); const p = []; if (d > 1.2 && d <= 16) p.push({ x, z }); for (let i = 2; i + 1 < v.length; i += 2) p.push({ x: v[i], z: v[i + 1] }); if (!p.length && d > 0.25) p.push({ x, z }); bud.path = p; }
  function moveBud(dt) {
    const b = bud, p = b.pos; let way = 0, q = p; for (const n of b.path) { way += hypot(n.x - q.x, n.z - q.z); q = n; } let want = 0;
    if (b.path.length) { const to = b.path[0], dx = to.x - p.x, dz = to.z - p.z, d = hypot(dx, dz); want = SPEED * mix(1, 0.88, b.wet) * min(1, 0.35 + way / 1.2); b.speed += (want - b.speed) * min(1, dt * 9); if (d < 0.12) b.path.shift(); else { const st = min(b.speed * dt, d); p.x += dx / d * st; p.z += dz / d * st; b.dir += turnTo(b.dir, atan2(dx, dz)) * min(1, dt * 11); } }
    else { b.speed += (0 - b.speed) * min(1, dt * 9); const f = atan2(me.pos.x - p.x, me.pos.z - p.z); if (hypot(me.pos.x - p.x, me.pos.z - p.z) < 8) b.dir += turnTo(b.dir, f) * min(1, dt * 3); }
    const w = min(1, b.speed / SPEED), fl = height(p.x, p.z); b.phase += dt * 11.5 * w; b.wet = smooth(-0.9, -2.3, fl); b.swim += ((SWIMS[b.who] ? b.wet : 0) - b.swim) * min(1, dt * 5); b.y += (fl + b.swim * 1.15 - b.y) * min(1, dt * 12); b.cheer += ((t < b.jump ? 1 : 0) - b.cheer) * min(1, dt * 9); b.lift = t < b.jump ? abs(sin((b.jump - t) * 7)) * 0.55 * b.cheer : b.lift * 0.8;
    const far = hypot(p.x - me.pos.x, p.z - me.pos.z), on = far < 60; b.m.root.visible = b.tag.visible = b.spot.visible = on; if (b.say) { b.say.visible = on; if (t > b.sayT) { drop(b.say); b.say = null; } } if (!on) return;
    b.m.root.position.set(p.x, b.y, p.z); b.m.root.rotation.y = b.dir; b.m.update(t + 0.7, dt, { phase: b.phase, walk: w, cheer: b.cheer, wave: b.sayT > t ? 1 : 0, lift: b.lift, swim: b.swim }); b.spot.position.set(p.x, top(p.x, p.z) + 0.05, p.z); b.tag.position.set(p.x, b.y + b.lift + 2.95, p.z); b.tag.material.opacity = b.away ? 0.5 : 1; if (b.say) b.say.position.set(p.x, b.y + 4.1 + sin(t * 4) * 0.08, p.z);
  }

  /* ---------- Benda misi ---------- */
  const lift = (m) => { m.scale.setScalar(1.15); return m; };
  const KINDS = {
    shell: (it) => { const m = new T.Mesh(shellGeo(it.color), new T.MeshPhongMaterial({ vertexColors: true, shininess: 60, specular: '#666666', side: T.DoubleSide })); m.castShadow = true; return { spin: lift(m), glow: 1.9, up: 0, float: 0.7, r: 1.15, px: 46 }; },
    jar: () => ({ spin: lift(jarModel()), glow: 2, up: 0, float: 0.72, r: 1.15, px: 46 }), bloom: () => ({ spin: lift(bloomModel()), glow: 2, up: 0, float: 0.8, r: 1.15, px: 46 }), star: (it) => ({ spin: lift(starModel(it.color)), glow: 2.2, up: 0, float: 0.9, r: 1.15, px: 46 }),
    gate: () => ({ still: new T.Group(), r: 2.4, up: 1, px: 80 }),
  };
  function add(it) { const k = KINDS[it.kind](it), m = new T.Group(); m.add(k.spin || k.still); if (k.glow) { const g = glow(k.glow); k.g = g; m.add(g); } const [x, z] = it.at, s = { ...it, ...k, m, x, z, on: true, armed: true, fly: 0, y: top(x, z) }; m.position.set(x, s.y + (k.float || 0), z); scene.add(m); items.push(s); return s; }
  const get = (id) => items.find((s) => s.id === id);
  function collect(id, mate) { const s = get(id); if (!s || s.fly) return; s.on = false; s.fly = 0.0001; s.mate = !!(mate && bud); if (s.mate) bud.jump = t + 0.45; else { me.jump = t + 0.45; burst(16, 1.6); } dust.burst(26, [s.x, s.y + 0.6, s.z], { color: s.color || '#ffd873', up: 2.2, out: 1.6, size: 0.3, life: 1.1, kind: 1, grav: -1.5 }); }
  function dress(dt) {
    const p = me.pos; items = items.filter((s) => !s.gone);
    for (let i = 0; i < items.length; i++) { const s = items[i];
      if (s.fly) { s.fly += dt * 1.7; const k = min(1, s.fly), p = s.mate && bud ? bud.pos : me.pos; s.m.position.set(mix(s.x, p.x, k), s.y + 0.6 + sin(k * PI * 0.6) * 2.3, mix(s.z, p.z, k)); s.m.scale.setScalar(max(0.001, 1 - k ** 3)); if (s.spin) s.spin.rotation.y += dt * 14; if (k >= 1) { s.fly = 0; s.gone = true; dispose(s.m); } continue; }
      const d = hypot(p.x - s.x, p.z - s.z); s.m.visible = d < 70; if (d > 70) continue; if (s.spin) { s.m.position.y = s.y + s.float + sin(t * 2.2 + i) * 0.09; s.spin.rotation.y = sin(t * 1.1 + i) * 0.55; } if (s.g) s.g.scale.setScalar(s.glow * (1 + sin(t * 3 + i) * 0.1));
      if (!s.on || paused) continue; if (d < s.r) { if (s.armed) { s.armed = false; me.target = null; onTouch(s.id); } } else if (d > s.r + 0.35) s.armed = true;
    }
    goalT += dt * 1.6; goal.material.opacity = me.target ? 0.55 + 0.35 * sin(t * 8) : max(0, goal.material.opacity - dt * 4); goal.scale.setScalar(1 + max(0, 0.7 - goalT) * 1.2);
    ripples.forEach((r) => { r.t += dt * 1.1; r.m.material.opacity = max(0, 0.5 * (1 - r.t)); r.m.scale.setScalar(0.5 + r.t * 1.1); r.m.visible = r.t < 1; });
    const far = aim ? hypot(aim[0] - p.x, aim[1] - p.z) : 0; arrow.visible = !paused && far > 4.2; // panah selalu menunjuk tujuan berikutnya
    if (arrow.visible) { const a = atan2(aim[0] - p.x, aim[1] - p.z), r = 2 + sin(t * 5) * 0.12, x = p.x + sin(a) * r, z = p.z + cos(a) * r; arrow.position.set(x, max(top(x, z), me.y - 0.6) + 0.4, z); arrow.rotation.y = a; }
    if (bitT < 3) { bitT += dt; bit.forEach((b, i) => { if (b.on) { b.vy = max(b.vy - 5 * dt, -1.6); b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; } O.position.set(b.x, b.y, b.z); O.rotation.set(b.r + t * 5, b.r * 2, t * 4 + b.r); O.scale.setScalar(b.on ? min(1, (3 - bitT) * 2) : 0); O.updateMatrix(); bits.setMatrixAt(i, O.matrix); }); bits.instanceMatrix.needsUpdate = true; } else bits.visible = false;
  }

  /* ---------- Kamera, udara, ukuran, mutu ---------- */
  const look = new T.Vector3(), camAt = new T.Vector3(), dir = land.air.dir.value, sx = new T.Vector3(), sy = new T.Vector3(); let tall = 1, wide = 1, dist = 11, deep = -1, camY = 0, tick = 0;
  function size() { const w = host.clientWidth || innerWidth, h = host.clientHeight || innerHeight; tall = min(1, max(0, (1.25 - w / h) / 0.75)); cam.aspect = w / h; cam.fov = mix(42, 52, tall); cam.updateProjectionMatrix(); wide = Math.tan(cam.fov * PI / 360) * cam.aspect * 1.12; const q = QUALITY[level]; gl.setPixelRatio(min(devicePixelRatio || 1, q.ratio)); gl.setSize(w, h, false); const W = canvas.width, H = canvas.height; dust.size(H * 0.5 * cam.projectionMatrix.elements[5]); land.resize();
    if (q.mirror) mirror.size(W * q.mirror, H * q.mirror); if (post && post.level !== level) { post.dispose(); post = null; } if (q.post && !post) { post = createPost(gl, scene, cam, sun, q.post); post.level = level; } if (post) post.size(W, H); }
  let shine = 0; const wetNear = () => { for (let j = -20; j <= 6; j += 3) for (let i = -12; i <= 12; i += 3) if (height(me.pos.x + i, me.pos.z + j) < -0.15) return true; return false; };
  function draw() { gl.info.reset(); gl.shadowMap.needsUpdate = true; if (tick++ % 20 === 0) shine = QUALITY[level].mirror && cam.position.y > WATER + 0.3 && wetNear() ? 1 : 0; mirror.on.value = shine; if (shine) mirror.render(gl, scene, cam, QUALITY[level].every); if (post) post.render(t); else { gl.setRenderTarget(null); gl.render(scene, cam); } }
  addEventListener('resize', size, sig); size();
  function follow(dt, snap) {
    const p = me.pos, near = close ? 0.78 : 1, sub = smooth(-0.7, -2.4, height(p.x, p.z)), full = smooth(-4, -7.5, height(p.x, p.z)); let D = mix(11.4, 13.2, tall) * near * mix(1, 0.86, sub), H = mix(6.6, 7.9, tall) * near; H = mix(H, mix(2.1, 4.3, full), sub); const k = snap ? 1 : 1 - Math.exp(-dt * 3.2);
    let ty = me.y + H, lx = p.x, ly = me.y + (close ? mix(0.9, -1.3, tall) : mix(1.3, 1.5, tall)), lz = p.z - (close ? 0 : 1.1), cx = p.x, cz = p.z + D;
    if (focus) { const [fx, fy, fz] = focus; lx = mix(p.x, fx, 0.7); ly = mix(me.y + 1, fy, 0.7); lz = mix(p.z, fz, 0.7); cz = p.z + D * 1.25; ty = me.y + H * 1.15; }
    if (sub > 0.9) ty = min(ty, WATER - 0.7); for (const q of [0.3, 0.5, 0.75, 1]) ty = max(ty, me.y + 1 + (height(cx, mix(p.z, cz, q)) + 0.7 - me.y - 1) / q); // tanah tidak boleh menutupi tokoh
    look.lerp(hit.set(lx, ly, lz), k); camAt.lerp(hit.set(cx, ty, cz), k); cam.position.copy(camAt); cam.position.y = max(cam.position.y, height(cam.position.x, cam.position.z) + 0.6); cam.lookAt(look); dist = D;
    // di bawah permukaan: udara berganti menjadi air
    const d = smooth(0.12, -0.12, cam.position.y - WATER); land.breathe(p.x, p.z, d); const a = land.air, kk = a.k; land.hero.value.set(p.x, me.y, p.z, sub * (1 - d));
    scene.fog.color.copy(a.haze.value); scene.fog.near = kk[4]; scene.fog.far = kk[5]; hemi.color.copy(a.sky.value); hemi.groundColor.copy(a.soil.value); hemi.intensity = kk[1]; sun.color.copy(a.sun.value); sun.intensity = kk[0]; fill.intensity = kk[2]; if (post) { post.air.beam.value = kk[3]; post.air.beamC.value.copy(a.sun.value); post.air.glow.value = 0.4; }
    // kamera bayangan mengikuti tokoh, dibulatkan ke piksel bayangan supaya tepinya tidak bergetar
    const px = 34 / sun.shadow.mapSize.x; sx.set(0, 1, 0).cross(dir).normalize(); sy.copy(dir).cross(sx); hit.set(p.x, me.y, p.z - 3); const u = hit.dot(sx), v = hit.dot(sy), wv = hit.dot(dir); hit.copy(sx).multiplyScalar(Math.round(u / px) * px).addScaledVector(sy, Math.round(v / px) * px).addScaledVector(dir, wv); sun.target.position.copy(hit); sun.position.copy(hit).addScaledVector(dir, 25); sun.target.updateMatrixWorld();
    if ((deep >= 0 ? d > 0.5 : true) !== (deep > 0.5) || camY !== zone()) { deep = d; camY = zone(); ambience(); } deep = d;
  }
  const zone = () => { const r = regionAt(me.pos.x, me.pos.z); return deep > 0.5 ? 'sea' : r === 'mount' && me.y > 8.5 ? 'snow' : r === 'sea' ? 'isle' : r; };
  let warm = 0, times = [], bad = 0, awful = 0; const info = { fps: 0, get level() { return level; } };
  const relight = () => { const on = level < 2; if (gl.shadowMap.enabled !== on) { gl.shadowMap.enabled = sun.castShadow = on; scene.traverse((o) => { [].concat(o.material || []).forEach((m) => { m.needsUpdate = true; }); }); } land.setLevel(level); size(); ambience(); };
  function meter(raw) { // turunkan mutu bila dua kali berturut-turut di bawah 27 fps (banyak HP membatasi diri di 30 fps)
    if (raw > 1 || document.hidden) { times = []; return; } warm += raw; if (warm < 3) return; times.push(raw); if (times.length < 30) return; times.sort((a, b) => a - b); info.fps = Math.round(1 / times[15]); times = []; // nilai tengah, dan tiga detik pertama dilewati: jeda memuat bukan tanda HP lambat
    bad = info.fps < 27 ? bad + 1 : 0; awful = level === 3 && info.fps < 14 ? awful + 1 : 0; if (awful >= 4) { awful = -1e9; onSlow(); return; }
    if (bad >= 2 && level < 3 && force === undefined) { level++; bad = 0; warm = 0; try { sessionStorage.setItem(LEVEL, level); } catch (e) { /* abaikan */ } relight(); }
  }
  const step = (dt) => { t += dt; time.value = t; drag(); move(dt); if (bud) moveBud(dt); dress(dt); follow(dt); land.update(t, dt, me.pos, cam.position, wide, dist); if (woke.meti === 2 && who === 'meti') land.gem(hit.set(me.pos.x + 1.15, me.y + me.lift + 2.35 + sin(t * 2) * 0.06, me.pos.z + 0.2)); dust.center.copy(me.pos).setY(me.y); dust.update(); };
  // Partikel khas setiap wilayah; posisinya relatif terhadap tokoh
  function ambience() {
    const R = (a, b) => a + Math.random() * (b - a), box = (lo, hi) => () => [R(-14, 14), R(lo, hi), R(-14, 14)], calm = (k) => () => [R(-k, k), R(-k, k) * 0.5, R(-k, k)], mote = (n, color, size = 0.07) => ({ n, at: box(0.4, 5), v: calm(0.18), color, life: 9, size, kind: 0 });
    const petal = { n: 26, at: box(2.5, 5), v: () => [R(0.2, 0.6), R(-0.5, -0.3), R(-0.1, 0.3)], color: ['#ffd0e2', '#fff1c4', '#c8ee7a'], life: 7, size: 0.11, kind: 3 };
    dust.ambient({ isle: [mote(90, '#fff3c0'), petal], desert: [mote(80, '#ffe1a6'), { n: 70, at: box(0.1, 1.6), v: () => [R(1, 2.4), R(-0.05, 0.15), R(-0.2, 0.3)], color: '#f6d49a', life: 4, size: 0.3, kind: 3 }], mount: [mote(80, '#f2ffd8'), { ...petal, color: ['#9fd06a', '#dff0a0', '#ffd0e2'] }], snow: [{ n: 240, at: box(1, 8), v: () => [R(-0.3, 0.5), R(-1.1, -0.6), R(-0.2, 0.3)], color: '#ffffff', life: 7, size: 0.13, kind: 3 }, mote(40, '#ffffff')], sea: [{ n: 110, at: box(-0.5, 2), v: () => [R(-0.05, 0.05), R(0.4, 0.9), 0], color: '#dffcff', life: 6, size: 0.17, kind: 2 }, mote(110, '#bff6ff', 0.08), { n: 36, at: box(0.4, 4), v: calm(0.15), color: ['#9fe8ff', '#d9a8ff', '#c8ffd8'], life: 8, size: 0.32, kind: 1 }] }[zone()], QUALITY[level].bits);
  }
  let prev = 0; const loop = (now) => { if (!ready) return; const raw = prev ? (now - prev) / 1000 : 0.016; prev = now; let dt = min(raw, 0.1); while (dt > 0) { const d = min(dt, 0.034); step(d); dt -= d; } draw(); meter(raw); };
  gl.setAnimationLoop(loop); canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (!dead) onLost(); }, sig);
  const place = (x, z) => { me.pos.set(x, 0, z); me.wet = smooth(-0.9, -2.3, height(x, z)); me.swim = swims ? me.wet : 0; me.y = height(x, z) + me.swim * 1.15; me.dir = 0; me.target = null; me.speed = 0; items.forEach((s) => { s.armed = hypot(s.x - x, s.z - z) > s.r + 0.35; }); npcs.forEach((n) => { n.armed = true; n.want = false; }); deep = height(x, z) < -2.6 ? 1 : 0; camY = ''; follow(0, true); land.refresh(me.pos, wide, dist, true); prev = 0; warm = 0; times = []; };
  const blocks = () => { extra = [...npcs.map((n) => [n.x, n.z, 0.75]), ...Object.values(SPOT.gate).map(([x, z]) => [x, z, 1.15])]; if (!woke.meti) extra.push(land.door); regrid(extra); };

  return {
    kind: '3d', walkTo, walkNpc: (id) => walkNpc(npcs.find((n) => n.id === id)), step, info, me, items: () => items, npcs: () => npcs, loop: (on) => gl.setAnimationLoop(on ? loop : null), gl, render: draw, scene, cam, land, setLevel(n) { force = level = n; relight(); }, get post() { return post; },
    // npcs: [{ id, at, sign, auto }]; done: tokoh yang misinya sudah selesai (tengaranya menyala)
    enter({ pos, list, npcs: who2, touch, moved: mv, done, lit }) {
      items.forEach((s) => dispose(s.m)); items = []; npcs.forEach((n) => dispose(n.m.root)); onTouch = touch; onMove = mv;
      npcs = who2.map(({ id, at: [x, z], sign, auto }) => { const m = makeMascot(id), s = new T.Sprite(signM(sign)); s.scale.setScalar(1.15); s.renderOrder = 6; m.root.add(veil(s)); m.root.position.set(x, height(x, z), z); scene.add(m.root); return { id, m, x, z, dir: 0, c: 0, sign: s, auto, armed: true, want: false }; });
      for (const w in done) if (done[w]) { woke[w] = 1; land.wake(w, true); } for (const w in lit) land.lit(w, lit[w]); blocks(); list.forEach(add); ready = true; close = false; focus = null; place(...pos);
    },
    travel(x, z) { place(x, z); onMove(x, z, regionAt(x, z)); }, add, collect, aim(p) { aim = p; }, lit: (w, n) => land.lit(w, n), mark(id, sign, auto) { const n = npcs.find((x) => x.id === id); if (n) { n.sign.material = signM(sign); n.auto = auto; } },
    // tengara hidup kembali: kamera menoleh ke sana sebentar, lalu tokoh bersorak
    wake(w, f) { const [x, z] = SPOT.mark[w]; woke[w] = 2; blocks(); land.wake(w); focus = [x, height(x, z) + { lumo: 6, tito: 2.4, nahla: 2.4, meti: 1.4 }[w], z]; const id = setTimeout(() => { if (dead) return; focus = null; close = true; me.jump = t + 3.4; if (bud) bud.jump = t + 3.4; me.idle = 1; burst(NB, 3.2); f(); }, 2600); off.signal.addEventListener('abort', () => clearTimeout(id)); },
    buddy, buddyTo, get bud() { return bud; }, buddyAway(on) { if (bud) bud.away = on; }, say(k, mine) { if (mine || !bud) return; drop(bud.say); bud.say = plate(k, true); scene.add(bud.say); bud.sayT = t + 4; },
    off(id) { const s = get(id); if (s) s.on = false; }, cheer(big) { me.jump = t + (big ? 3.6 : 0.9); burst(big ? NB : 24, big ? 3.2 : 2); }, wide() { close = false; focus = null; }, pause(on) { paused = on; if (on) { me.target = null; holding = false; for (const k in keys) delete keys[k]; } },
    destroy() { dead = true; off.abort(); gl.setAnimationLoop(null); dispose(scene); if (post) post.dispose(); mirror.dispose(); glowTex.dispose(); Object.values(signs).forEach((m) => { m.map.dispose(); m.dispose(); }); gl.dispose(); gl.forceContextLoss(); canvas.remove(); },
  };
}
