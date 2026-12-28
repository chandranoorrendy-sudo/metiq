/* Uji main: buka http://localhost:5191/?uji&lang=id&b=1#/permainan sebagai siswa contoh, lalu muat skrip ini.
 * ujiKe([x, z], siapa, q) langsung ke satu titik; ujiPetualangan(kelas, siapa) memainkan misi dari awal sampai akhir. */
(() => {
  const jam = []; let buka = 0; const kanal = new MessageChannel(); // timer sendiri: timer browser melambat saat panel tidak terlihat
  kanal.port1.onmessage = () => { const t = performance.now(); for (const j of jam.splice(0)) { if (j.mati) continue; if (j.t <= t) j.f(...j.a); else jam.push(j); } if (jam.length) kanal.port2.postMessage(0); else buka = 0; };
  const asli = window.clearTimeout.bind(window), real = (f, ms, ...a) => { const j = { f, a, t: performance.now() + (ms || 0), id: 1e9 + Math.random() * 1e9 | 0 }; jam.push(j); if (!buka) { buka = 1; kanal.port2.postMessage(0); } return j.id; }; window.clearTimeout = (id) => { const j = jam.find((x) => x.id === id); if (j) j.mati = 1; else asli(id); }; const lama = window.setTimeout;
  const nap = (n) => new Promise((r) => real(r, n)), $ = (q) => document.querySelector(q), log = [], ses = JSON.parse(localStorage.metiq_session || '{}'), SID = ses.role === 'siswa' ? ses.id : null, K = 'metiq_adv_' + (SID || 'tamu');
  const until = async (f, what, ms = 9000) => { const t = performance.now(); while (!f()) { if (performance.now() - t > ms) throw new Error('macet: ' + what); await nap(8); } };
  const skip = async () => { while ($('.adv-talk')) { $('.adv-talk .mq-btn').click(); await nap(4); } };
  const start = async (who, g) => { location.hash = '#/permainan'; await nap(80); g ? localStorage.setItem(K, JSON.stringify(g)) : localStorage.removeItem(K); location.hash = '#/petualangan'; await until(() => $('.adv-pick [data-go]'), 'pilih tokoh'); $(`[data-w="${who}"]`).click(); $('.adv-pick [data-go]').click(); await until(() => window.ADV.stage && $('.adv-load').hidden, 'masuk', 20000); };
  window.ujiKe = async (pos, who = 'meti', q = {}, more = {}) => { const base = { ask: [], got: [], key: [], lock: 0, done: 0, free: false }; await start(who, { v: 2, who, q: { [who]: { ...base, ...q } }, seen: more.seen || '', found: more.found || ['isle', 'desert', 'mount', 'sea'], pos, said: { [who]: 1 } }); await skip(); await nap(900); const s = window.ADV.stage; return JSON.stringify([s.kind, s.info.level, s.gl && s.gl.info.render, s.gl && s.gl.info.memory]); };
  const answer = async (id, mode) => { // mode: 0 benar, 1 salah lalu benar, 2 salah dua kali
    await until(() => $('.adv-q [data-go]') || ($('.adv-q [data-focus]')), 'soal ' + id); if (!$('.adv-q [data-go]')) { log.push('contoh ' + id); $('.adv-q [data-focus]').click(); await until(() => $('.adv-q [data-go]'), 'soal setelah contoh ' + id); }
    const q = window.ADV.held[id].q, ans = String(q.answer);
    const put = (right) => { const opts = [...document.querySelectorAll('.adv-q .mq-opt:not(:disabled)')]; if (opts.length) { const tmp = document.createElement('div'); tmp.innerHTML = ans; const isRight = (b) => b.innerHTML === tmp.innerHTML; const b = opts.find((x) => isRight(x) === right); if (!b) throw new Error('pilihan tidak ada: ' + q.text); b.click(); return; }
      const inp = $('.adv-q input.mq-disp'); if (inp) { inp.value = right ? ans : 'x9'; inp.dispatchEvent(new Event('input')); return; } const v = right ? ans.replace(/[.\s]/g, '') : String(+ans.replace(/[.\s]/g, '') + 3); for (const d of v) $(`.adv-q [data-k="${d}"]`).click(); };
    const go = () => $('.adv-q [data-go]'); for (let i = 0; i < mode; i++) { put(false); go().click(); if (!$(i ? '.adv-fb.show' : '.adv-fb.try')) throw new Error('umpan balik salah tidak muncul: ' + q.text); }
    if (mode < 2) { put(true); go().click(); if (!$('.adv-fb.ok')) throw new Error(`jawaban benar ditolak: ${q.text} = ${ans}`); } go().click();
  };
  // jalan sungguhan sampai syaratnya terpenuhi; mencatat waktu jalan dalam detik permainan
  const secs = {}; const walk = async (id, done) => { const st = window.ADV.stage; if (st.kind === 'flat') { const w = ['meti', 'tito', 'nahla', 'lumo'].find((x) => id.startsWith(x)) || window.ADV.G.who, r = { lumo: 'isle', tito: 'desert', nahla: 'mount', meti: 'sea' }[w]; $(`[data-r="${r}"]`).click(); $(`[data-it="${id}"]`).click(); return until(done, 'ketuk ' + id); }
    const n0 = st.npcs().find((x) => x.id === id), s = st.items().find((x) => x.id === id); if (!n0 && !s) throw new Error('benda tidak ada: ' + id); if (n0) st.walkNpc(id); else st.walkTo(s.x, s.z, true); let n = 0; while (!done() && n++ < 1500) { st.step(0.034); if (n % 60 === 0) await nap(0); } secs[id] = +(n * 0.034).toFixed(1); await until(done, 'jalan ke ' + id, 1500); };
  window.ujiPetualangan = async (grade, who) => {
    const errs = [], onerr = (e) => errs.push(String(e.message || e.reason)), ce = console.error; console.error = (...a) => { errs.push(a.map(String).join(' ').slice(0, 300)); ce(...a); }; addEventListener('error', onerr); addEventListener('unhandledrejection', onerr); window.setTimeout = (f, ms, ...a) => real(f, (ms || 0) / 10, ...a); const t0 = performance.now(); log.length = 0; for (const k in secs) delete secs[k];
    try {
      localStorage.setItem('metiq_grade', grade); const before = SID ? Store.answersOf(SID).length : 0, stars0 = SID ? Store.starsOf(SID) : 0; await start(who); const A = window.ADV, sheet = () => !!$('.adv-q'), talk = async (w) => { await until(() => $('.adv-talk'), 'percakapan ' + w); await skip(); };
      await talk('awal'); let k = 0; for (const w of ['lumo', 'tito', 'meti', 'nahla'].filter((x) => x !== who)) {
        await walk(w, () => $('.adv-talk')); await skip(); if (A.state(w) !== 'busy') throw new Error('tugas tidak diterima ' + w); for (let i = 0; i < 3; i++) { await walk(w + i, sheet); await answer(w + i, k++ % 3); await until(() => A.Q().got.includes(w + i), 'benda ' + w + i); }
        if (A.state(w) !== 'ready') throw new Error('belum siap ' + w); await walk(w, () => $('.adv-talk')); await skip(); if (A.state(w) !== 'done') throw new Error('kunci tidak diberikan ' + w); }
      await talk('kunci lengkap'); await walk('gate', sheet); $('.adv-q [data-focus]').click(); await until(() => A.held.lock, 'kunci kedua'); await answer('lock', 1); await until(() => A.Q().lock === 2 && $('.adv-gart'), 'permainan'); $('.adv-q [data-go]').click(); await until(() => $('.adv-game button'), 'kartu'); await solve(); await until(() => $('.adv-mid'), 'hasil permainan', 15000); $('.adv-qf .mq-btn').click();
      await until(() => A.Q().free, 'misi selesai'); const st = A.stage; for (let i = 0; i < 40; i++) { if (st.step) st.step(0.034); await nap(3); } await until(() => $('.adv-end'), 'akhir'); const rows = SID ? Store.answersOf(SID).slice(before) : [];
      return { grade, who, kind: st.kind, ok: true, jawaban: rows.length, benar: rows.filter((a) => a.ok).length, sumber: [...new Set(rows.map((a) => a.rid[0]))].join(), bintang: SID ? Store.starsOf(SID) - stars0 : 0, keterampilan: new Set(rows.map((a) => a.skill)).size, jelajah: A.seen.share(), wilayah: A.G.found.length, akhir: $('.adv-end h1').textContent, log: [...log], detik: { ...secs }, errs, ms: Math.round(performance.now() - t0) };
    } catch (e) { return { grade, who, ok: false, gagal: e.message, layar: ($('.adv-over') || {}).innerText, errs, log: [...log], secs: { ...secs } }; } finally { window.setTimeout = lama; console.error = ce; removeEventListener('error', onerr); removeEventListener('unhandledrejection', onerr); }
  };
  async function solve() { // kartu memori: coba setiap pasangan sampai semua terbuka
    const c = [...document.querySelectorAll('.adv-game .gcard')], done = (b) => b.classList.contains('done');
    for (let i = 0; i < c.length; i++) for (let j = i + 1; j < c.length && !done(c[i]); j++) { if (done(c[j])) continue; c[i].click(); c[j].click(); await until(() => done(c[i]) || !c[i].classList.contains('up'), 'kartu'); }
  }
})();
/* Semua keterampilan kelas 1–6 di lembar soal: jawaban benar diterima dan tidak ada yang meluber ke samping. */
window.ujiSoal = async (per = 2) => {
  const C = window.METIQ_CURRICULUM, A = window.ADV, $ = (q) => document.querySelector(q), bad = [], nap = (n) => new Promise((r) => setTimeout(r, n)); let n = 0; const st = A.stage; if (st.loop) st.loop(false); const old = A.D.answer, oldNext = A.D.next, sfx = A.D.sfx; let last = null; A.D.sfx = { correct() {}, wrong() {} }; A.D.answer = (sk, q, g, ms) => { last = old({ id: sk.id }, q, g, ms, false); return last; };
  for (let g = 1; g <= 6; g++) for (const u of C.unitsOf(g)) for (const sk of u.skills) for (let i = 0; i < per; i++) {
    const q = sk.gen(); A.D.next = () => ({ sk, q }); for (const k in A.held) delete A.held[k]; n++; const name = `${sk.id}: ${String(q.text).replace(/<[^>]+>/g, ' ').slice(0, 50)}`;
    try { const p = A.ask('uji', 'Uji', 'meti'); const box = $('.adv-qb'); if (!box) { bad.push('tidak terbuka ' + name); continue; } if (box.scrollWidth > box.clientWidth + 1) bad.push(`meluber ${box.scrollWidth}/${box.clientWidth} ${name}`); if (!/^\s*\S/.test($('.adv-say .mq-bubble span').textContent) && !$('.adv-say .mq-bubble span *')) bad.push('kosong ' + name);
      const t = document.createElement('div'); t.innerHTML = q.answer; const opts = [...document.querySelectorAll('.adv-q .mq-opt')], inp = $('.adv-q input.mq-disp'); if (opts.length) { const b = opts.find((x) => x.innerHTML === t.innerHTML); if (!b) bad.push('tanpa jawaban ' + name); else b.click(); } else if (inp) { inp.value = q.answer; inp.dispatchEvent(new Event('input')); } else for (const d of String(q.answer).replace(/[.\s]/g, '')) $(`.adv-q [data-k="${d}"]`).click();
      last = null; $('.adv-q [data-go]').click(); if (!last || !last.ok) bad.push('ditolak ' + name + ' = ' + q.answer); const x = $('.adv-q [data-x]'); x.hidden = false; x.click(); await p; } catch (e) { bad.push('galat ' + name + ' ' + e.message); const x = $('.adv-q [data-x]'); if (x) x.click(); }
    if (n % 25 === 0) await nap(0);
  }
  A.D.answer = old; A.D.next = oldNext; A.D.sfx = sfx; if (st.loop) st.loop(true); return { n, buruk: bad.length, contoh: bad.slice(0, 25) };
};
/* Waktu gambar per tingkat mutu (ms, dengan GPU ditunggu selesai) di titik sekarang. */
window.ujiCepat = async (n = 30, levels = [0, 1, 2, 3]) => {
  const s = window.ADV.stage, g = s.gl.getContext(), px = new Uint8Array(4), out = {}, wait = () => g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); s.loop(false);
  for (const L of levels) { s.setLevel(L); for (let i = 0; i < 6; i++) { s.step(0.016); s.render(); wait(); } await new Promise((r) => setTimeout(r, 30)); const t = performance.now(); for (let i = 0; i < n; i++) { s.step(0.016); s.render(); wait(); } out[L] = { ms: +((performance.now() - t) / n).toFixed(1), gambar: s.gl.info.render.calls, segitiga: s.gl.info.render.triangles }; }
  s.setLevel(0); s.loop(true); return JSON.stringify(out);
};
