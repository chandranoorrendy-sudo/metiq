// node tools/lab/cek.js : periksa semua Lab bab tanpa peramban (teks lengkap, percobaan bisa diselesaikan, gambar tidak rusak)
const fs = require('fs'); global.window = {}; let bad = 0; const say = (...a) => { bad++; console.log(...a); };
eval(fs.readFileSync('js/lab-bab.js', 'utf8')); const show = process.argv.includes('--isi');
const units = Object.keys(JSON.parse(fs.readFileSync('tools/intro/naskah/bab.json', 'utf8')));
for (const [lang, file] of [['id', 'js/lab-teks.js'], ['en', 'js/en/lab-teks.js']]) {
  eval(fs.readFileSync(file, 'utf8')); const T = window.METIQ_LAB_TEXT, { BAB, quiet } = window.METIQ_LAB_BAB(lang === 'en');
  for (const u of units) if (!['B', '3E', '4H'].includes(u) && (!BAB[u] || !T.bab[u])) say(lang, u, 'tidak ada');
  for (const [k, X] of Object.entries(BAB)) {
    const t = T.bab[k], ks = Object.keys(X.v), ok = (s, w) => { if (/NaN|undefined|Infinity/.test(s)) say(lang, k, w, s.match(/.{30}(NaN|undefined|Infinity).{20}/) || ''); };
    if (!X.who || !X.grade) say(lang, k, 'tokoh/kelas'); if (t[4].split('|').length !== ks.length) say(lang, k, 'label tombol');
    const start = Object.fromEntries(ks.map((n) => [n, X.v[n][0]])); ok(quiet(() => (X.guess0 ? X.guess0() : X.pic(start))), 'cerita'); ok(quiet(() => (X.help ? X.help() : X.pic(X.use))), 'petunjuk');
    let all = [{}]; for (const n of ks) { const [, lo, hi, st] = X.v[n], r = []; for (let x = lo; x <= hi; x += st || 1) r.push(x); all = all.flatMap((v) => r.map((x) => ({ ...v, [n]: x }))); if ((X.v[n][0] - lo) % (st || 1)) say(lang, k, 'langkah', n); }
    const notes = new Set(), kinds = new Set();
    for (const v of all) { ok(X.pic(v), 'gambar ' + JSON.stringify(v)); if (X.show) ks.forEach((n) => ok(String(X.show(n, v[n])), 'tombol')); if (!(X.ok && X.ok(v))) { const s = X.note(v); ok(s, 'catatan'); notes.add(s); if (X.kind) kinds.add(X.kind(v)); } }
    if (notes.size < 3) say(lang, k, 'catatan kurang dari 3'); if (X.kind && kinds.size < 2) say(lang, k, 'jenis hasil');
    if (show && lang === 'id') { const v = { ...start, ...X.start }; console.log(k, '|', X.ok && X.ok(v) ? X.ok(v) : X.note(v), '|', notes.size, '|', t[7], '=>', t[8].split('|')[0]); }
  }
}
console.log(bad ? bad + ' masalah' : 'semua Lab baik'); process.exit(bad ? 1 : 0);
