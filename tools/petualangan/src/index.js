/* Metiq — Petualangan: dunia 3D dengan misi. Sumber di tools/petualangan/src, dibangun ke js/petualangan.js (npm run build).
 * Dimuat hanya saat anak membuka #/petualangan. window.METIQ_PETUALANGAN.mount(el, deps) mengembalikan fungsi penutup.
 * Anak bermain sebagai satu maskot dengan misinya sendiri. Tiga maskot lain menunggu di wilayahnya dan memberi tahu apa yang harus dilakukan.
 * Soal, penilaian, bab yang terbuka, bintang, dan suara berasal dari app.js (deps), sama dengan bagian Belajar. */
import { createStage } from './stage.js';
import { createFlat } from './flat.js';
import { SPOT, REGION, REGIONS, OWNER, regionAt, makeWorld } from './world.js';
import { createSeen, drawMap, mapSpot, LABEL, TAG, RATIO } from './map.js';

const NOTE = [523, 587, 659, 784, 1047], WHO = ['meti', 'tito', 'nahla', 'lumo'], ITEM = { lumo: 'shell', tito: 'jar', nahla: 'bloom', meti: 'star' }, HUE = { lumo: ['#ff8fb1', '#ffb14a', '#b58cff'], tito: ['#d9793f', '#d9793f', '#d9793f'], nahla: ['#c05be0', '#c05be0', '#c05be0'], meti: ['#ff7d4d', '#ffcf3f', '#ff6fa0'] };
const TEXT = {
  id: {
    title: 'Dunia Metiq', pick: 'Kamu mau jadi siapa?', go: 'Berangkat', cont: 'Lanjutkan', next: 'Lanjut', check: 'Periksa', again: 'Main lagi', other: 'Jadi tokoh lain', free: 'Jelajahi dunia', home: 'Ke halaman Main', close: 'Tutup', exit: 'Keluar', sound: 'Suara', map: 'Peta', hear: 'Dengarkan soal', type: 'Ketik jawaban', del: 'Hapus', start: 'Mulai', later: 'Nanti dulu', yes: 'Siap!', done: 'Selesai',
    quest: { meti: 'Mutiara yang Hilang', tito: 'Mata Air yang Tidur', nahla: 'Bunga di Puncak Gunung', lumo: 'Mercusuar yang Padam' },
    region: { isle: 'Pulau Lumo', desert: 'Gurun Tito', mount: 'Gunung Nahla', sea: 'Laut Dalam Meti' }, side: { isle: 'di pulau tengah', desert: 'di sebelah timur', mount: 'di sebelah utara', sea: 'di laut selatan' },
    gate: { meti: 'gua mutiara', tito: 'mata air', nahla: 'puncak gunung', lumo: 'mercusuar' },
    it: { shell: 'Kerang', jar: 'Guci air', bloom: 'Bunga', star: 'Bintang laut', gate: 'Tugu kunci' }, many: { shell: '3 kerang', jar: '3 guci air', bloom: '3 bunga', star: '3 bintang laut' },
    goal: { find: (n, r) => `Cari ${n} ${r}`, meet: (n, r) => `Temui ${n} di ${r}`, get: (x) => `Kumpulkan ${x}`, back: (n) => `Kembali ke ${n}`, gate: (g) => `Pergi ke ${g}`, free: 'Jelajahi dunia Metiq' }, tip: 'Ketuk tempat yang ingin dituju', tipFlat: 'Pilih wilayah, lalu ketuk temanmu', fresh: 'Tempat baru', need: (n) => `Perlu 3 kunci. Kamu punya ${n}.`,
    intro: { meti: ['Aku Meti. Mutiaraku terkunci di dalam gua, jadi laut dalam kehilangan cahayanya.', 'Tito, Nahla, dan Lumo masing-masing menyimpan satu kunci. Ayo temui mereka!'], tito: ['Aku Tito. Mata air di gurunku berhenti mengalir.', 'Meti, Nahla, dan Lumo masing-masing menyimpan satu kunci tugunya. Ayo temui mereka!'], nahla: ['Aku Nahla. Bunga besar di puncak gunungku tidak mau mekar.', 'Meti, Tito, dan Lumo masing-masing menyimpan satu kunci tugunya. Ayo temui mereka!'], lumo: ['Aku Lumo. Mercusuarku padam, jadi perahu sulit mencari jalan pulang.', 'Meti, Tito, dan Nahla masing-masing menyimpan satu kunci tugunya. Ayo temui mereka!'] },
    task: { lumo: (h) => [`Hai, ${h}! Kunci itu ada padaku. Tolong carikan 3 kerang di pulauku, ya.`], tito: (h) => [`Hai, ${h}! Kunci itu ada padaku. Tiga guci airku tertinggal di gurun. Tolong ambilkan, ya.`], nahla: (h) => [`Hai, ${h}! Kunci itu ada padaku. Tolong petikkan 3 bunga di lereng gunung, ya.`], meti: (h) => [`Hai, ${h}! Kunci itu ada padaku. Tolong carikan 3 bintang laut di dasar laut, ya.`] },
    each: (c) => `Setiap benda punya satu soal dari bab ${c}. Ikuti panah kuning.`, left: (n, x) => `Masih kurang ${n} ${x}. Ikuti panah kuning, ya.`, thanks: ['Terima kasih! Ini kuncinya untukmu.'], after: (n) => `Terima kasih sudah membantu. Sekarang coba cari ${n}.`, afterAll: (g) => `Kuncimu sudah lengkap. Pergilah ke ${g}!`, full: (g) => ['Tiga kunci sudah lengkap!', `Sekarang ayo ke ${g}.`], calm: ['Senang bertemu kamu! Jelajahi dunia ini sesukamu.'],
    helmet: 'Aku pakai helm dulu supaya bisa berenang di bawah air!', walkSea: { meti: 'Di dasar laut aku tetap berjalan dengan delapan lenganku!', lumo: 'Aku melompat-lompat saja di dasar laut!' },
    ex: 'Kunci pertama: lihat caraku', exNew: 'Pelajaran baru: lihat caranya dulu', exBtn: 'Aku mengerti', key2: 'Kunci kedua: giliranmu', key3: 'Kunci ketiga', ok: ['Hebat!', 'Benar!', 'Pintar!', 'Mantap!'], no: 'Belum tepat. Coba sekali lagi, ya.', near1: 'Hampir! Selisihnya cuma 1. Hitung sekali lagi.', near2: 'Hampir! Coba cek letak angka puluhan dan satuannya.', ans: 'Jawabannya', how: 'Begini caranya', saved: 'Benda ini tetap untukmu. Lanjut, yuk!',
    opened: (n) => `Terbuka juga di Belajar: ${n}`, openedCh: (n) => `Bab baru terbuka di Belajar: ${n}`,
    gameT: (n) => `Mainkan ${n}`, gameP: 'Berapa pun poinmu, kunci ini akan terbuka.', gameEnd: (p) => `Selesai! Kamu dapat ${p} poin.`, end: { meti: 'Mutiaranya ketemu!', tito: 'Mata airnya mengalir lagi!', nahla: 'Bunganya mekar!', lumo: 'Mercusuarnya menyala!' }, gain: (n) => `+${n} bintang`, noGain: 'Bintang misi ini sudah pernah kamu dapat.', guest: 'Masuk sebagai siswa agar bintang dan jawabanmu tersimpan.', trained: 'Yang kamu latih', flat: 'HP ini lebih lancar memakai peta datar. Misinya tetap sama.', count: (a, b) => `${a} dari ${b}`, load: 'Menyiapkan dunia',
    seen: (n) => `${n}% sudah kamu jelajahi`, mapHelp: 'Ketuk tempat yang sudah kamu temukan untuk pergi ke sana.', hidden: 'Belum dijelajahi. Jalan ke sana dulu, ya.', you: 'Kamu', unknown: 'Belum dijelajahi',
  },
  en: {
    title: 'World of Metiq', pick: 'Who do you want to be?', go: 'Set off', cont: 'Continue', next: 'Next', check: 'Check', again: 'Play again', other: 'Be someone else', free: 'Explore the world', home: 'Back to Play', close: 'Close', exit: 'Leave', sound: 'Sound', map: 'Map', hear: 'Listen to the question', type: 'Type the answer', del: 'Delete', start: 'Start', later: 'Not now', yes: 'Ready!', done: 'Done',
    quest: { meti: 'The Lost Pearl', tito: 'The Sleeping Spring', nahla: 'The Mountaintop Flower', lumo: 'The Dark Lighthouse' },
    region: { isle: "Lumo's Island", desert: "Tito's Desert", mount: "Nahla's Mountain", sea: "Meti's Deep Sea" }, side: { isle: 'on the middle island', desert: 'in the east', mount: 'in the north', sea: 'in the southern sea' },
    gate: { meti: 'the pearl cave', tito: 'the spring', nahla: 'the mountaintop', lumo: 'the lighthouse' },
    it: { shell: 'Shell', jar: 'Water jar', bloom: 'Flower', star: 'Starfish', gate: 'Key stone' }, many: { shell: '3 shells', jar: '3 water jars', bloom: '3 flowers', star: '3 starfish' },
    goal: { find: (n, r) => `Look for ${n} ${r}`, meet: (n, r) => `Meet ${n} at ${r}`, get: (x) => `Collect ${x}`, back: (n) => `Go back to ${n}`, gate: (g) => `Go to ${g}`, free: 'Explore the world of Metiq' }, tip: 'Tap where you want to go', tipFlat: 'Choose a place, then tap your friend', fresh: 'New place', need: (n) => `You need 3 keys. You have ${n}.`,
    intro: { meti: ["I'm Meti. My pearl is locked in a cave, so the deep sea has lost its light.", "Tito, Nahla and Lumo each keep one key. Let's go and meet them!"], tito: ["I'm Tito. The spring in my desert has stopped flowing.", "Meti, Nahla and Lumo each keep one key to its stone. Let's go and meet them!"], nahla: ["I'm Nahla. The big flower on my mountaintop will not open.", "Meti, Tito and Lumo each keep one key to its stone. Let's go and meet them!"], lumo: ["I'm Lumo. My lighthouse has gone dark, so boats can't find their way home.", "Meti, Tito and Nahla each keep one key to its stone. Let's go and meet them!"] },
    task: { lumo: (h) => [`Hi, ${h}! I have the key. Please find 3 shells on my island.`], tito: (h) => [`Hi, ${h}! I have the key. I left three water jars in the desert. Please bring them.`], nahla: (h) => [`Hi, ${h}! I have the key. Please pick 3 flowers on the mountainside.`], meti: (h) => [`Hi, ${h}! I have the key. Please find 3 starfish on the sea floor.`] },
    each: (c) => `Each one has a question from the chapter ${c}. Follow the yellow arrow.`, left: (n, x) => `Still to find: ${n} (${x}). Follow the yellow arrow.`, thanks: ['Thank you! Here is the key.'], after: (n) => `Thanks for helping me. Now go and look for ${n}.`, afterAll: (g) => `You have all the keys. Go to ${g}!`, full: (g) => ['We have all three keys!', `Now let's go to ${g}.`], calm: ['Nice to see you! Explore this world as you like.'],
    helmet: "I'll put on my helmet so I can swim under water!", walkSea: { meti: 'On the sea floor I still walk with my eight arms!', lumo: "I'll just hop along the sea floor!" },
    ex: 'First lock: watch how I do it', exNew: 'Something new: see how it works first', exBtn: 'I understand', key2: 'Second lock: your turn', key3: 'Third lock', ok: ['Great!', 'Correct!', 'Clever!', 'Well done!'], no: 'Not quite. Try once more.', near1: 'So close! You are off by just 1. Count again.', near2: 'So close! Check the tens and the ones.', ans: 'The answer is', how: 'Here is how', saved: "This one is still yours. Let's go on!",
    opened: (n) => `Also unlocked in Learn: ${n}`, openedCh: (n) => `New chapter unlocked in Learn: ${n}`,
    gameT: (n) => `Play ${n}`, gameP: 'Whatever your score, this lock will open.', gameEnd: (p) => `Done! You got ${p} points.`, end: { meti: 'You found the pearl!', tito: 'The spring is flowing again!', nahla: 'The flower is open!', lumo: 'The lighthouse is shining!' }, gain: (n) => `+${n} stars`, noGain: 'You already earned the stars for this quest.', guest: 'Sign in as a student to save your stars and answers.', trained: 'What you practised', flat: 'This device runs better with the flat map. The quest is the same.', count: (a, b) => `${a} of ${b}`, load: 'Getting the world ready',
    seen: (n) => `You have explored ${n}%`, mapHelp: 'Tap a place you have found to go there.', hidden: "Not explored yet. Walk there first.", you: 'You', unknown: 'Not explored yet',
  },
};
const X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>', SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';
const MAP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M9 4v13.5M15 6.5V20" stroke="currentColor" stroke-width="2.2"/></svg>';
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function mount(root, D) {
  const L = TEXT[D.en ? 'en' : 'id'], KEY = 'metiq_adv_' + (D.kid ? D.kid.id : 'tamu'), FLAT = 'metiq_adv_datar';
  // simpanan v2: who = tokoh, q[tokoh] = { ask: tugas yang diterima, got: benda, key: kunci dari teman, lock: 0..3, done }, seen = petak peta, found = wilayah
  const read = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 2 && s.q && Array.isArray(s.found)) return s; } catch (e) { /* simpanan rusak: mulai baru */ } return { v: 2, who: null, q: {}, seen: '', found: [], pos: null, said: {} }; };
  const G = read(), save = () => { try { localStorage.setItem(KEY, JSON.stringify(G)); } catch (e) { /* penyimpanan penuh: misi tetap bisa dimainkan */ } };
  const NEW = () => ({ ask: [], got: [], key: [], lock: 0, done: 0, free: false }), Q = (w = G.who) => { const q = G.q[w]; return q && Array.isArray(q.key) && Array.isArray(q.got) && Array.isArray(q.ask) ? q : (G.q[w] = NEW()); };
  let dead = false, stage = null, stopGame = null, ac = null, busy = false, held = {}, guide = 'meti', seen = null, savedAt = 0, fresh = [], practised = new Map(); const timers = new Set(), wait = (ms, f) => { const id = setTimeout(() => { timers.delete(id); if (!dead) f(); }, ms); timers.add(id); }, pause = (ms) => new Promise((r) => wait(ms, r));

  root.innerHTML = `<div class="adv"><div class="adv-stage"></div><header class="adv-hud" hidden><button type="button" class="adv-ic" data-adv="exit" aria-label="${L.exit}">${X}</button><button type="button" class="adv-goal" data-adv="map"><b></b><span class="adv-dots" aria-hidden="true"></span></button><span class="adv-pair"><button type="button" class="adv-ic" data-adv="map" aria-label="${L.map}">${MAP}</button><button type="button" class="adv-ic" data-adv="sound" aria-label="${L.sound}" aria-pressed="${D.soundOn()}">${D.soundOn() ? '🔔' : '🔕'}</button></span></header><div class="adv-num" aria-hidden="true"></div><div class="adv-new" aria-hidden="true"><small></small><b></b></div><div class="adv-tip" hidden></div><p class="adv-live" role="status"></p><div class="adv-load" hidden>${L.load}…</div><div class="adv-over" hidden></div></div>`;
  const $ = (q) => root.querySelector(q), over = $('.adv-over'), hud = $('.adv-hud'), tip = $('.adv-tip'), live = $('.adv-live');

  function tone(f, at, dur, vol = 0.14, type = 'sine') { if (!D.soundOn()) return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { ac = ac || new A(); if (ac.state === 'suspended') ac.resume(); const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur + 0.05); } catch (e) { /* suara tidak wajib */ } }

  /* ---------- Lapisan di atas panggung ---------- */
  function show(html, cls) { busy = true; if (stage) stage.pause(true); over.className = 'adv-over ' + (cls || ''); over.innerHTML = html; over.hidden = false; hud.inert = true; const b = over.querySelector('[data-focus]'); if (b) b.focus({ preventScroll: true }); return over; }
  function hide() { over.hidden = true; over.innerHTML = ''; hud.inert = false; busy = false; D.quiet(false); if (stage) stage.pause(false); }
  // tokoh berbicara, satu gelembung setiap ketukan
  const talk = (lines, who, last = L.next) => new Promise((res) => {
    guide = who; let i = 0; const one = () => { const end = i === lines.length - 1; show(`<div class="adv-talk"><div class="adv-face">${D.svg(who, i ? 'happy' : 'hello', 104)}</div><div class="adv-bub"><b>${D.name(who)}</b><p>${esc(lines[i])}</p><button type="button" class="mq-btn" data-focus>${end ? last : L.next}</button></div></div>`, 'low'); D.say(who, lines[i]); over.querySelector('.mq-btn').onclick = () => { if (dead) return; i++; if (i < lines.length) one(); else { hide(); res(); } }; }; one();
  });

  /* ---------- Soal ---------- */
  // Jawaban pertama dicatat seperti latihan biasa. Salah sekali: petunjuk dan coba lagi. Salah dua kali: cara mengerjakannya, lalu lanjut.
  const ask = async (id, title, world) => {
    const it = held[id] || (held[id] = D.next(world, held.skill)); held.skill = null; practised.set(it.sk.id, it.sk.name);
    if (it.fresh) { it.fresh = false; await example(L.exNew, D.next(world, it.sk)); if (dead) return false; }
    return new Promise((res) => {
    const { q } = it, choice = q.type === 'choice', digits = !choice && /^\d+$/.test(String(q.answer).replace(/[.\s]/g, '')); let given = '', tries = it.tries || 0, t0 = Date.now(); D.quiet(true);
    const opts = choice ? (it.opts || (it.opts = [...new Set([q.answer, ...q.options].map(String))].sort(() => Math.random() - 0.5))) : [];
    show(`<div class="adv-q" role="dialog" aria-label="${esc(title)}"><div class="adv-qh"><b>${esc(title)}</b><button type="button" class="adv-ic sm" data-x aria-label="${L.later}">${X}</button></div>
      <div class="adv-qb"><div class="adv-say">${D.svg(guide, 'ask', 72)}<div class="mq-bubble"><button type="button" class="mq-spk" data-spk aria-label="${L.hear}">${SPK}</button><span>${q.text}</span></div></div>${q.vis ? `<div class="mq-vis">${q.vis}</div>` : ''}
      ${choice ? `<div class="mq-opts ${opts.every((o) => o.replace(/<[^>]+>/g, '').length <= 4) ? 'short' : ''}">${opts.map((o, i) => `<button type="button" class="mq-opt" data-o="${i}" ${it.out === o ? 'disabled' : ''}>${o}</button>`).join('')}</div>` : `<div class="mq-ans">${q.unit ? `<span class="u">${q.unit}</span>` : ''}${digits ? `<output class="mq-disp" aria-live="polite"></output>` : `<input class="mq-disp mq-entry" type="text" autocomplete="off" spellcheck="false" aria-label="${L.type}">`}</div>`}<div class="adv-fb" role="status"></div></div>
      <div class="adv-qf">${choice ? '' : `${q.keys ? `<div class="mq-keys extra">${q.keys.map((k) => `<button type="button" class="mq-key" data-k="${k}">${k}</button>`).join('')}</div>` : ''}${digits ? `<div class="mq-keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button type="button" class="mq-key" data-k="${n}">${n}</button>`).join('')}<button type="button" class="mq-key del" data-k="del" aria-label="${L.del}">⌫</button><button type="button" class="mq-key" data-k="0">0</button><span></span></div>` : ''}`}<button type="button" class="mq-btn" data-go disabled>${L.check}</button></div></div>`, 'sheet');
    const go = over.querySelector('[data-go]'), fb = over.querySelector('.adv-fb'), disp = over.querySelector('.mq-disp'), box = over.querySelector('.adv-qb'), say = over.querySelector('.adv-say'); let lock = false;
    const set = (v) => { given = v; if (disp) { if (digits) disp.textContent = v; else if (disp.value !== v) disp.value = v; disp.classList.toggle('has', v !== ''); } go.disabled = v === ''; };
    const close = (won) => { hide(); if (won) delete held[id]; res(won); };
    const mood = (pose) => { const s = say.querySelector('svg'); if (s) s.outerHTML = D.svg(guide, pose, 72); };
    const finish = (cls, html, r) => { if (r && r.opened) { fresh.push(r.opened); html += `<p class="adv-open">🔓 ${esc(r.opened.chapter ? L.openedCh(r.opened.chapter) : L.opened(r.opened.skill))}</p>`; } lock = true; over.querySelectorAll('.mq-opt,.mq-key').forEach((b) => { b.disabled = true; }); const k = over.querySelectorAll('.mq-keys'); k.forEach((x) => x.remove()); if (disp) disp.setAttribute('readonly', ''); over.querySelector('[data-x]').hidden = true; fb.className = 'adv-fb ' + cls; fb.innerHTML = html; go.disabled = false; go.textContent = L.next; go.onclick = () => close(true); go.focus({ preventScroll: true }); box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' }); };
    const check = () => {
      if (lock || given === '') return; const r = D.answer(it.sk, q, given, Date.now() - t0, tries === 0); tries++; it.tries = tries; t0 = Date.now(); const right = opts.indexOf(String(q.answer));
      if (r.ok) { if (choice) over.querySelector(`[data-o="${right}"]`).classList.add('right'); D.sfx.correct(); mood('cheer'); return finish('ok', `<b>${L.ok[Math.floor(Math.random() * 4)]}</b>`, r); }
      D.sfx.wrong(); mood('think');
      if (tries < 2) { it.out = choice ? given : null; const b = over.querySelector('.mq-opt.sel'); if (b) { b.classList.remove('sel'); b.classList.add('wrong'); b.disabled = true; } set(''); fb.className = 'adv-fb try'; fb.innerHTML = `<b>${r.tag === 'meleset-satu' ? L.near1 : r.tag === 'tertukar-digit' ? L.near2 : L.no}</b>`; box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' }); return; }
      if (choice) { const b = over.querySelector('.mq-opt.sel'); if (b) b.classList.replace('sel', 'wrong'); over.querySelector(`[data-o="${right}"]`).classList.add('right'); } finish('show', `<p>${L.ans} <b class="big">${q.answer}</b></p><p><b>${L.how}</b></p><div class="explain">${q.explain || ''}</div><p>${L.saved}</p>`);
    };
    go.onclick = check; over.querySelector('[data-x]').onclick = () => close(false); over.querySelector('[data-spk]').onclick = () => D.speak(q);
    over.querySelectorAll('.mq-opt').forEach((b) => { b.onclick = () => { over.querySelectorAll('.mq-opt').forEach((x) => x.classList.toggle('sel', x === b)); set(opts[+b.dataset.o]); }; });
    over.querySelectorAll('.mq-key').forEach((b) => { b.onclick = () => { const k = b.dataset.k; set(k === 'del' ? given.slice(0, -1) : given.length < 12 ? given + k : given); }; });
    if (disp && !digits) { disp.oninput = () => { given = disp.value; go.disabled = given.trim() === ''; }; disp.onkeydown = (e) => { if (e.key === 'Enter' && !lock) check(); }; }
    over.onkeydown = (e) => { if (lock || !digits) return; if (/^\d$/.test(e.key)) set(given.length < 12 ? given + e.key : given); else if (e.key === 'Backspace') set(given.slice(0, -1)); else if (e.key === 'Enter' && !e.target.closest('button')) check(); else return; e.preventDefault(); }; if (digits) { const d = over.querySelector('.adv-q'); d.tabIndex = -1; d.focus({ preventScroll: true }); }
    });
  };
  // teman membuka kunci pertama sebagai contoh; soal anak berikutnya dari keterampilan yang sama
  const example = (title, it) => new Promise((res) => {
    const { q } = it; D.quiet(true);
    show(`<div class="adv-q" role="dialog" aria-label="${esc(title)}"><div class="adv-qh"><b>${esc(title)}</b></div><div class="adv-qb"><div class="adv-say">${D.svg(guide, 'happy', 72)}<div class="mq-bubble"><span>${q.text}</span></div></div>${q.vis ? `<div class="mq-vis">${q.vis}</div>` : ''}<div class="adv-fb show"><p>${L.ans} <b class="big">${q.answer}</b></p><p><b>${L.how}</b></p><div class="explain">${q.explain || ''}</div></div></div><div class="adv-qf"><button type="button" class="mq-btn" data-focus>${L.exBtn}</button></div></div>`, 'sheet');
    over.querySelector('.mq-btn').onclick = () => { hide(); res(); };
  });
  const game = () => new Promise((res) => {
    const g = D.game; D.quiet(true);
    show(`<div class="adv-q" role="dialog" aria-label="${esc(g.name)}"><div class="adv-qh"><b>${esc(L.gameT(g.name))}</b><button type="button" class="adv-ic sm" data-x aria-label="${L.later}">${X}</button></div><div class="adv-qb"><div class="adv-gart">${g.art}</div><div class="mq-ghow">${g.how}</div><p class="adv-note">${L.gameP}</p></div><div class="adv-qf"><button type="button" class="mq-btn" data-focus data-go>${L.start}</button></div></div>`, 'sheet');
    const quit = () => { if (stopGame) { stopGame(); stopGame = null; } hide(); res(false); }; over.querySelector('[data-x]').onclick = quit;
    over.querySelector('[data-go]').onclick = () => { const b = over.querySelector('.adv-qb'), f = over.querySelector('.adv-qf'); f.hidden = true; b.className = 'adv-qb mq-gplay adv-game'; b.innerHTML = ''; stopGame = g.play(b, (p) => { stopGame = null; if (dead) return; b.className = 'adv-qb'; b.innerHTML = `<div class="adv-mid">${D.svg(guide, 'cheer', 130)}<h2>${L.gameEnd(p)}</h2></div>`; f.hidden = false; f.innerHTML = `<button type="button" class="mq-btn">${L.next}</button>`; over.querySelector('[data-x]').hidden = true; const n = f.firstChild; n.onclick = () => { hide(); res(true); }; n.focus({ preventScroll: true }); }); };
  });

  /* ---------- Misi ---------- */
  const friends = () => WHO.filter((w) => w !== G.who), id = (w, n) => w + n, left = (w) => [0, 1, 2].filter((n) => !Q().got.includes(id(w, n)));
  const state = (w) => { const q = Q(); return q.free || q.key.includes(w) ? 'done' : !q.ask.includes(w) ? 'new' : left(w).length ? 'busy' : 'ready'; }, SIGN = { new: '!', busy: '…', ready: '?', done: '♥' };
  const things = (w) => left(w).map((n) => ({ id: id(w, n), kind: ITEM[w], n, region: REGION[w], color: HUE[w][n], at: SPOT.things[w][n] })), gateIt = () => ({ id: 'gate', kind: 'gate', n: 0, region: REGION[G.who], at: SPOT.gate[G.who] });
  const near = (list, f) => { const p = stage && stage.me ? stage.me.pos : { x: 0, z: 0 }; return list.map((w) => [w, Math.hypot(f(w)[0] - p.x, f(w)[1] - p.z)]).sort((a, b) => a[1] - b[1])[0][0]; };
  // tujuan berikutnya: benda terdekat dari tugas yang sedang berjalan, teman yang menunggu, teman baru, lalu tugu
  function goal() {
    const q = Q(), F = friends(), by = (s) => F.filter((w) => state(w) === s), npc = (w) => SPOT.npc[w]; let text, at = null, dots;
    if (q.free) text = L.goal.free; else if (by('ready').length) { const w = near(by('ready'), npc); text = L.goal.back(D.name(w)); at = npc(w); } else if (by('busy').length) { const w = near(by('busy'), npc), t = things(w), n = near(t, (x) => x.at); text = L.goal.get(L.many[ITEM[w]]); at = n.at; dots = [0, 1, 2].map((k) => `<i class="${ITEM[w]} ${q.got.includes(id(w, k)) ? 'on' : ''}" style="--c:${HUE[w][k]}"></i>`).join(''); }
    else if (by('new').length) { const w = near(by('new'), npc), r = REGION[w]; text = G.found.includes(r) ? L.goal.meet(D.name(w), L.region[r]) : L.goal.find(D.name(w), L.side[r]); at = npc(w); } else { text = L.goal.gate(L.gate[G.who]); at = SPOT.gate[G.who]; }
    $('.adv-goal b').textContent = text; $('.adv-dots').innerHTML = dots || (q.free ? '' : [0, 1, 2].map((k) => `<u class="${k < q.key.length ? 'on' : ''}">🗝️</u>`).join('')); live.textContent = text; stage.aim(at); F.forEach((w) => { const s = state(w); stage.mark(w, SIGN[s], s === 'new' || s === 'ready'); });
  }
  function pop(n) { const b = $('.adv-num'); b.textContent = n; b.classList.remove('go'); void b.offsetWidth; b.classList.add('go'); }
  function hint(text) { tip.textContent = text; tip.hidden = false; const off = () => { tip.hidden = true; root.removeEventListener('pointerdown', off); }; wait(60, () => root.addEventListener('pointerdown', off)); }

  async function meet(w) {
    const q = Q(), s = state(w), h = D.name(G.who), kind = ITEM[w];
    if (s === 'new') { await talk([...L.task[w](h), L.each(D.chapter(w))], w, L.yes); if (dead) return; q.ask.push(w); save(); things(w).forEach((t) => stage.add(t)); [523, 784].forEach((f, i) => tone(f, i * 0.1, 0.3)); goal(); return; }
    if (s === 'busy') { const n = left(w).length; await talk([L.left(n, L.it[kind].toLowerCase())], w); return; }
    if (s === 'ready') { await talk(L.thanks, w); if (dead) return; q.key.push(w); save(); stage.cheer(); NOTE.slice(0, 4).forEach((f, i) => tone(f, i * 0.1, 0.4)); pop('🗝️'); goal(); if (q.key.length === 3) { busy = true; await pause(1300); if (!dead) await talk(L.full(L.gate[G.who]), G.who); } return; }
    if (q.free) { await talk(L.calm, w); return; }
    const F = friends().filter((f) => state(f) !== 'done'); await talk([F.length ? L.after(D.name(near(F, (f) => SPOT.npc[f]))) : L.afterAll(L.gate[G.who])], w);
  }
  async function gate() {
    const q = Q(), w = G.who; if (q.free) return; if (q.key.length < 3) { hint(L.need(q.key.length)); return; } const step = (n) => { q.lock = n; save(); stage.lit(w, n); tone(NOTE[n], 0, 0.45); }; guide = near(friends(), (f) => SPOT.npc[f]);
    if (q.lock < 1) { const it = held.ex || (held.ex = D.next(w)); held.skill = it.sk; await example(L.ex, it); if (dead) return; delete held.ex; step(1); busy = true; await pause(600); if (dead) return; busy = false; }
    if (q.lock < 2) { if (!(await ask('lock', L.key2, w)) || dead) return; step(2); busy = true; await pause(600); if (dead) return; busy = false; }
    if (q.lock < 3) { if (!(await game()) || dead) return; step(3); }
    busy = true; stage.pause(true); hud.hidden = true; const r = D.finish(w); q.done++; q.free = true; held = {}; save(); await pause(500); if (dead) return; NOTE.forEach((f, i) => tone(f, i * 0.13, 0.5)); stage.wake(w, () => { if (dead) return; NOTE.forEach((f, i) => tone(f * 1.5, i * 0.1, 0.4, 0.08)); wait(2600, () => ending(r)); });
  }
  async function touch(k) {
    if (busy || dead) return; if (k === 'gate') return gate(); if (WHO.includes(k)) return meet(k); const w = WHO.find((x) => k.startsWith(x)); if (!w || Q().got.includes(k)) return; guide = w;
    if (!(await ask(k, L.it[ITEM[w]], w)) || dead) return; Q().got.push(k); save(); const n = 3 - left(w).length; stage.collect(k); tone(NOTE[n - 1], 0, 0.35); tone(NOTE[n - 1] * 1.5, 0.09, 0.4, 0.09); pop(n); live.textContent = L.count(n, 3); goal();
  }
  function ending(r) {
    const w = G.who, list = [...practised.values()].slice(0, 5); show(`<div class="adv-end" role="dialog" aria-label="${L.end[w]}"><h1>${L.end[w]}</h1>${r.gain ? `<div class="adv-stars" aria-hidden="true">${'<i></i>'.repeat(3)}</div><p><b>${L.gain(r.gain)}</b></p>` : `<p class="adv-note">${D.kid ? L.noGain : L.guest}</p>`}${list.length ? `<div class="adv-did"><b>${L.trained}</b><ul>${list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>${fresh.map((x) => `<p class="adv-open">🔓 ${esc(x.chapter ? L.openedCh(x.chapter) : L.opened(x.skill))}</p>`).join('')}</div>` : ''}<button type="button" class="mq-btn" data-focus data-o>${L.other}</button><button type="button" class="mq-btn ghost" data-f>${L.free}</button><button type="button" class="adv-link" data-h>${L.home}</button></div>`, 'low');
    fresh = []; practised = new Map(); over.querySelector('[data-h]').onclick = D.exit; over.querySelector('[data-o]').onclick = () => { stage.destroy(); stage = null; choose(); }; over.querySelector('[data-f]').onclick = () => { hide(); stage.wide(); hud.hidden = false; goal(); };
  }

  /* ---------- Penjelajahan dan peta ---------- */
  function moved(x, z, r) {
    if (dead) return; const f = seen.look(x, z); G.pos = [x, z]; G.at = r; const now = Date.now(); if (f || now - savedAt > 4000) { savedAt = now; G.seen = seen.text(); save(); }
    if (!G.found.includes(r) && (stage.kind === 'flat' || Math.hypot(LABEL[r][0] - x, LABEL[r][1] - z) < 27)) { G.found.push(r); save(); banner(L.fresh, L.region[r]); [392, 523, 659].forEach((q, i) => tone(q, i * 0.12, 0.4, 0.1)); goal(); }
    if (stage.kind === '3d' && r === 'sea' && stage.me.wet > 0.6 && !G.said[G.who]) { G.said[G.who] = 1; save(); hint(L.walkSea[G.who] || L.helmet); if (!L.walkSea[G.who]) { tone(300, 0, 0.12, 0.12, 'square'); tone(900, 0.12, 0.3, 0.06); } }
  }
  function banner(a, b) { const e = $('.adv-new'); e.firstChild.textContent = a; e.lastChild.textContent = b; e.classList.remove('go'); void e.offsetWidth; e.classList.add('go'); live.textContent = `${a}: ${b}`; }
  function map() {
    if (busy || !stage) return; G.seen = seen.text(); save(); const pos = ([x, z]) => { const [a, b] = mapSpot([x, z]); return `left:${a.toFixed(1)}%;top:${b.toFixed(1)}%`; }, F = friends(), p = stage.me.pos, q = Q(), known = (r) => G.found.includes(r), open = F.filter((w) => state(w) === 'busy' && known(REGION[w])).flatMap(things);
    show(`<div class="adv-map" role="dialog" aria-label="${L.map}"><div class="adv-qh"><b>${L.title}</b><button type="button" class="adv-ic sm" data-x data-focus aria-label="${L.close}">${X}</button></div><div class="adv-mw" style="aspect-ratio:${RATIO.toFixed(3)}"><canvas></canvas>
      ${REGIONS.map((r) => `<button type="button" class="adv-reg ${known(r) ? '' : 'no'}" data-r="${r}" style="${pos(known(r) ? TAG[r] : LABEL[r])}" ${known(r) ? '' : `aria-label="${L.unknown}"`}>${known(r) ? L.region[r] : '?'}</button>`).join('')}
      ${F.filter((w) => known(REGION[w])).map((w) => `<span class="adv-pin" style="${pos(SPOT.npc[w])}">${D.svg(w, 'happy', 38)}<i class="${state(w)}">${SIGN[state(w)]}</i></span>`).join('')}${open.map((t) => `<span class="adv-dot" style="${pos(t.at)};--c:${t.color}"></span>`).join('')}${known(REGION[G.who]) && !q.free ? `<span class="adv-dot key" style="${pos(SPOT.gate[G.who])}">🔒</span>` : ''}
      <span class="adv-pin me" style="${pos([p.x, p.z])}">${D.svg(G.who, 'happy', 46)}<b>${L.you}</b></span></div><p class="adv-mp"><b>${L.seen(seen.share())}</b><span>${L.mapHelp}</span></p></div>`, 'sheet mid');
    drawMap(over.querySelector('canvas'), seen); over.querySelector('[data-x]').onclick = hide; over.querySelectorAll('[data-r]').forEach((b) => { b.onclick = () => { const r = b.dataset.r; if (!known(r)) return D.toast(L.hidden); const to = r === REGION[G.who] ? SPOT.gate[G.who] : SPOT.npc[OWNER[r]], [x, z] = to; hide(); stage.travel(x, z + 3.6 > 72 ? z : z + 3.6, r); tone(392, 0, 0.2, 0.1); tone(587, 0.12, 0.3, 0.1); goal(); }; });
    over.onkeydown = (e) => { if (e.key === 'Escape') hide(); };
  }

  /* ---------- Masuk ke dunia ---------- */
  const flat = () => { stage = createFlat($('.adv-stage'), { asset: D.asset, svg: D.svg, name: D.name, label: (it) => L.it[it.kind] || '', region: (r) => L.region[r] }); };
  function makeStage() {
    let want = D.flat; try { want = want || localStorage.getItem(FLAT) === '1'; } catch (e) { /* tanpa penyimpanan */ }
    const drop = (keep) => { if (dead || !stage || stage.kind === 'flat') return; if (keep) try { localStorage.setItem(FLAT, '1'); } catch (e) { /* abaikan */ } const was = busy; stage.destroy(); flat(); put(); stage.pause(was); D.toast(L.flat); };
    if (want) return flat(); try { stage = createStage($('.adv-stage'), { who: G.who, tone, low: D.low, force: D.level, onSlow: () => drop(true), onLost: () => drop(false) }); } catch (e) { console.error(e); $('.adv-stage').innerHTML = ''; flat(); D.toast(L.flat); }
  }
  function put() {
    const q = Q(), list = friends().filter((w) => state(w) === 'busy').flatMap(things); if (!q.free) list.push(gateIt()); const done = {}, lit = {}; WHO.forEach((w) => { done[w] = (G.q[w] || {}).done > 0 && (w !== G.who || q.free); lit[w] = done[w] ? 3 : w === G.who ? q.lock : 0; });
    stage.enter({ pos: G.pos || SPOT.start, region: G.at, hero: G.who, list, npcs: friends().map((w) => ({ id: w, at: SPOT.npc[w], sign: SIGN[state(w)], auto: false })), touch, moved, done, lit }); hud.hidden = false; goal();
  }
  function enter() {
    const load = $('.adv-load'); hide(); busy = true; load.hidden = false; held = {};
    // jeda agar layar tunggu tampil sebelum dunia dibangun
    wait(80, async () => { makeWorld(); if (!seen) seen = createSeen(G.seen); if (G.pos && regionAt(...G.pos) !== G.at && G.at) G.pos = null; if (!stage) makeStage(); try { put(); } catch (e) { if (stage.kind === 'flat') throw e; console.error(e); stage.destroy(); $('.adv-stage').innerHTML = ''; flat(); D.toast(L.flat); put(); } stage.pause(true); load.hidden = true; const q = Q(), first = !q.ask.length && !q.free; if (first) await talk(L.intro[G.who], G.who, L.start); else hide(); if (dead) return; if (first) hint(stage.kind === 'flat' ? L.tipFlat : L.tip); goal(); });
  }
  function choose() {
    let who = G.who || 'meti'; const st = (w) => { const q = G.q[w]; return !q ? '' : q.free ? `✔ ${L.done}` : q.key.length || q.ask.length ? `🗝️ ${q.key.length}/3` : ''; };
    show(`<div class="adv-pick"><button type="button" class="adv-ic sm" data-adv="exit" aria-label="${L.exit}">${X}</button><small>${L.title} · ${D.grade}</small><h1 id="advpick">${L.pick}</h1><div class="adv-who" role="radiogroup" aria-labelledby="advpick">${WHO.map((w) => `<button type="button" role="radio" data-w="${w}">${D.svg(w, 'happy', 92)}<b>${D.name(w)}</b><span>${L.quest[w]}</span><em>${st(w)}</em></button>`).join('')}</div><button type="button" class="mq-btn" data-go></button></div>`, 'full');
    const go = over.querySelector('[data-go]'), mark = () => { over.querySelectorAll('[data-w]').forEach((b) => b.setAttribute('aria-checked', b.dataset.w === who)); const q = G.q[who]; go.textContent = q && q.free ? L.again : q && (q.ask.length || q.key.length) ? L.cont : L.go; }; mark(); over.querySelectorAll('[data-w]').forEach((b) => { b.onclick = () => { who = b.dataset.w; mark(); tone(660, 0, 0.15, 0.08); }; });
    go.onclick = () => { if (G.who !== who) G.pos = null; G.who = who; const q = Q(); if (q.free) G.q[who] = { ...NEW(), done: q.done }; save(); enter(); };
  }
  root.addEventListener('click', (e) => { const b = e.target.closest('[data-adv]'); if (!b) return; if (b.dataset.adv === 'exit') D.exit(); else if (b.dataset.adv === 'map') map(); else { const on = D.toggleSound(); b.textContent = on ? '🔔' : '🔕'; b.setAttribute('aria-pressed', on); } });
  choose();
  if (D.debug) window.ADV = { G, Q, L, D, SPOT, state, map, get seen() { return seen; }, get stage() { return stage; }, get busy() { return busy; }, get held() { return held; }, touch, ask };
  return () => { dead = true; if (seen) { G.seen = seen.text(); save(); } timers.forEach(clearTimeout); if (stopGame) stopGame(); if (stage) stage.destroy(); if (ac) ac.close().catch(() => {}); root.innerHTML = ''; };
}
window.METIQ_PETUALANGAN = { mount };
