// Memeriksa semua contoh sebelum latihan (js/contoh.js): node tools/contoh/cek.js
// Lengkap untuk kelas 1–6, contohnya selalu sama, angka Indonesia dan Inggris cocok, dan langkahnya ada.
const fs = require('fs'), vm = require('vm'), path = require('path'), root = path.join(__dirname, '../..');
const FILES = ['curriculum', 'kolom', 'pola', 'grade2', 'kit-upper', 'grade3', 'grade4', 'grade5', 'grade6', 'contoh'];
function load(en) {
  const w = { METIQ_LANG: en ? 'en' : 'id', console }; w.window = w; vm.createContext(w);
  for (const f of FILES) { const p = path.join(root, 'js', en && f !== 'contoh' ? 'en' : '', f + '.js'); vm.runInContext(fs.readFileSync(p, 'utf8'), w, { filename: p }); }
  return { K: w.METIQ_CONTOH, S: Object.fromEntries(w.METIQ_CURRICULUM.UNITS.filter((u) => u.grade >= 1 && u.grade <= 6).flatMap((u) => u.skills.map((s) => [s.id, s]))) };
}
const id = load(false), en = load(true), bad = [], digits = (s) => id.K.plain(s).replace(/\D/g, '');
for (const k of Object.keys(id.S)) {
  if (!id.K.has(k)) { bad.push([k, 'belum punya contoh']); continue; }
  const a = id.K.get(id.S[k]), b = en.K.get(en.S[k]);
  if (JSON.stringify(a) !== JSON.stringify(id.K.get(id.S[k]))) bad.push([k, 'contohnya berubah-ubah']);
  if (digits(a.q.text) !== digits(b.q.text) || digits(a.q.answer) !== digits(b.q.answer)) bad.push([k, 'angka ID dan EN berbeda', a.q.text, b.q.text]);
  for (const [l, c] of [['id', a], ['en', b]]) {
    const all = [c.idea, c.q.text, ...c.steps].join(' ');
    if (!c.idea || c.idea.length > 190) bad.push([k, l, 'penjelasan kosong atau terlalu panjang', c.idea.length]);
    if (!c.steps.length || c.steps.length > 4) bad.push([k, l, 'banyak langkah', c.steps.length]);
    if (/undefined|NaN|\[object/.test(all)) bad.push([k, l, 'teks rusak', all]);
    if (l === 'en' && /\b(yang|dan|adalah|satuan|puluhan|jadi|nol|tidak|dengan)\b/i.test(all)) bad.push([k, 'sisa bahasa Indonesia', all]);
    const ans = c.q.options ? null : digits(c.q.answer), body = c.steps.map(digits).join(' ');
    if (ans && !body.includes(ans)) bad.push([k, l, 'jawaban tidak muncul di langkah', c.q.text, c.q.answer, c.steps.join(' / ')]);
  }
}
for (const k of id.K.ids()) if (!id.S[k]) bad.push([k, 'subbab tidak ada']);
bad.forEach((x) => console.log(x.join(' | ')));
console.log(bad.length ? bad.length + ' masalah' : Object.keys(id.S).length + ' contoh baik');
process.exit(bad.length ? 1 : 0);
