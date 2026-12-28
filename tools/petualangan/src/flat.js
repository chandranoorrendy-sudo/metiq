// Panggung datar untuk HP yang belum kuat menampilkan 3D: gambar pulau dari peta Belajar, satu wilayah setiap kali.
// Fungsinya sama dengan stage.js, jadi misinya persis sama. Tombol di bawah berpindah wilayah.
import { REGIONS, REGION, OWNER, SPOT } from './world.js';
const ART = { isle: ['lumo-islands.png', 0, 0, 2, 2], desert: ['desert-islands.png', 0, 0, 2, 2], mount: ['nahla-islands.png', 0, 0, 2, 2], sea: ['sea-islands.png', 1, 0, 2, 2] };
const AT = [[26, 60], [52, 42], [76, 62]], FACE = { shell: '🐚', jar: '🏺', bloom: '🌸', star: '⭐', gate: '🔒' };
export function createFlat(host, { asset, svg, name, label, region }) {
  const el = document.createElement('div'); el.className = 'adv-flat'; host.prepend(el); let stop = true, touch = () => {}, moved = () => {}, id = 'isle', npcs = [], items = [], who = '', lit = {}, woke = {};
  el.addEventListener('click', (e) => { if (stop) return; const b = e.target.closest('[data-it]'), r = e.target.closest('[data-r]'); if (b) touch(b.dataset.it); else if (r) go(r.dataset.r); });
  const go = (r) => { id = r; me.region = r; const s = SPOT.npc[OWNER[r]]; me.pos.x = s[0]; me.pos.z = s[1]; draw(); moved(s[0], s[1], r); }, me = { pos: { x: 0, z: 0 }, region: 'isle' };
  const btn = (it, x, y) => `<button type="button" class="adv-it ${it.kind}" data-it="${it.id}" aria-label="${label(it)}" style="left:${x}%;top:${y}%">${it.kind === 'gate' && (lit[who] || 0) >= 3 ? '🔓' : FACE[it.kind]}</button>`;
  function draw() {
    const [src, cx, cy, nx, ny] = ART[id], n = npcs.find((q) => REGION[q.id] === id), here = items.filter((i) => i.region === id); el.dataset.p = id;
    el.innerHTML = `<div class="adv-isle" style="background-image:url('${asset(src)}');background-size:${nx * 100}% ${ny * 100}%;background-position:${cx * 100}% ${cy * 100}%">${here.map((i) => btn(i, ...(i.kind === 'gate' ? [50, 48] : AT[i.n]))).join('')}</div>${n ? `<button type="button" class="adv-npc" data-it="${n.id}" aria-label="${name(n.id)}">${svg(n.id, 'hello', 96)}<i>${n.sign}</i></button>` : `<div class="adv-npc">${svg(who, 'happy', 96)}</div>`}<nav class="adv-regs">${REGIONS.map((r) => `<button type="button" data-r="${r}" ${r === id ? 'aria-current="true"' : ''}>${region(r)}</button>`).join('')}</nav>`;
  }
  return { kind: 'flat', info: {}, me, go, enter({ pos, region: r0, list, npcs: n, touch: f, moved: mv, lit: l, hero }) { touch = f; moved = mv; who = hero; lit = { ...l }; npcs = n; items = list.slice(); go(r0 || 'isle'); },
    add(it) { items.push(it); draw(); }, collect(k) { const b = el.querySelector(`[data-it="${k}"]`); items = items.filter((i) => i.id !== k); if (b) b.classList.add('gone'); }, off() {}, aim() {}, lit(w, n) { lit[w] = n; if (id === REGION[w]) draw(); }, mark(k, sign, auto) { const n = npcs.find((q) => q.id === k); if (n) { n.sign = sign; n.auto = auto; draw(); } }, travel(x, z, r) { go(r); }, wide() {},
    wake(w, f) { woke[w] = 1; el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); setTimeout(f, 300); }, cheer() { el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); }, pause(on) { stop = on; }, destroy() { el.remove(); } };
}
