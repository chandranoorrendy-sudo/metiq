// Memeriksa modul Olimpiade (js/olim-modul.js): node tools/olim/cek.js
// Lengkap untuk semua jenis soal, contohnya tetap, jawabannya dihitung dua cara oleh bank soal, hitungan di langkah benar, angka Indonesia dan Inggris cocok.
const fs = require('fs'), vm = require('vm'), path = require('path'), root = path.join(__dirname, '../..');
function load(en) {
  const w = { METIQ_LANG: en ? 'en' : 'id', console }; w.window = w; vm.createContext(w);
  for (const f of ['curriculum', 'olimpiade', 'contoh', 'olim-modul']) { const p = path.join(root, 'js', en && !/contoh|modul/.test(f) ? 'en' : '', f + '.js'); vm.runInContext(fs.readFileSync(p, 'utf8'), w, { filename: p }); }
  return w;
}
const A = load(false), B = load(true), bad = [], O = A.METIQ_OLIM;
const plain = (h) => String(h).replace(/<span class="mfr"><b>(.*?)<\/b><b>(.*?)<\/b><\/span>/g, '($1)/($2)').replace(/<sup>(.*?)<\/sup>/g, '^$1').replace(/<[^>]+>/g, '').replace(/\u00a0/g, ' ');
const digits = (s) => plain(s).replace(/\D/g, '');
const nums = (s) => (plain(s).match(/\d+/g) || []).map(Number).sort((x, y) => x - y).join(' '); // urutan kata boleh berbeda
const js = (s) => plain(s).replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/−/g, '-').replace(/×/g, '*').replace(/ ÷ /g, '/').replace(/°| cm²?/g, '').replace(/²/g, '**2').replace(/³/g, '**3').replace(/\^(\d+)/g, '**$1');
let sums = 0;
O.P.forEach((p) => {
  const a = A.METIQ_OLMODUL.get(p.id), b = B.METIQ_OLMODUL.get(p.id); if (!a) return bad.push([p.id, 'belum ada pelajaran']);
  if (!a.pic) bad.push([p.id, 'tanpa gambar']);
  if (O.value(a.q.ans) !== O.value(a.q.alt)) bad.push([p.id, 'jawaban dua cara berbeda']);
  if (digits(a.q.text) !== digits(b.q.text) || String(a.q.ans) !== String(b.q.ans)) bad.push([p.id, 'soal ID dan EN berbeda']);
  a.steps.forEach((s, i) => { if (nums(s) !== nums(b.steps[i])) bad.push([p.id, i + 1, 'angka langkah berbeda', s, b.steps[i]]); });
  const ans = plain(Array.isArray(a.q.ans) ? O.show(...a.q.ans) : O.show(a.q.ans, 1)), last = plain(a.steps[a.steps.length - 1]);
  const esc = ans.replace(/[()/]/g, '\\$&'); if (!new RegExp('(^|[^\\d])' + esc + '(?![\\d])').test(last)) bad.push([p.id, 'jawaban tidak ada di langkah terakhir', ans, last]);
  // setiap "hitungan = hasil" di langkah dihitung ulang
  b.steps.concat(b.key).forEach((s) => plain(s).replace(/(\d) (cm²?|terms)/g, '$1').replace(/(= \d+) parts/g, '$1').replace(/C\((\d+), (\d+)\)/g, (m, n, k) => { let r = 1; for (let i = 0; i < k; i++) r = (r * (n - i)) / (i + 1); return r; }).replace(/GCF\((\d+), (\d+)\)/g, (m, x, y) => { while (+y) [x, y] = [y, x % y]; return x; }).split(/[;,] |\. |: |, then | is | are /).forEach((c) => {
    const parts = c.split(' = ').map((x) => js(x.trim().replace(/[.,]$/, ''))).filter((x) => /^[-\d(][-\d.()*/+ ]*$/.test(x));
    if (parts.length < 2) return; const v = parts.map((x) => { try { return vm.runInNewContext(x.replace(/^-(\d+)\*\*/, '0-$1**')); } catch (e) { return NaN; } });
    sums++; if (v.some((x) => Math.abs(x - v[0]) > 1e-9 || isNaN(x))) bad.push([p.id, 'hitungan', c, v.join(' ')]);
  }));
  for (const [l, c] of [['id', a], ['en', b]]) {
    const all = [c.idea, c.key, c.sign, ...c.steps, c.pic].join(' '); if (/undefined|NaN|\[object|\/\/|\^\{/.test(all)) bad.push([p.id, l, 'teks rusak']);
    if (l === 'en' && /\b(yang|dan|adalah|jadi|tidak|dengan|sisa|memuat|kasus|pangkat)\b/i.test(plain(all))) bad.push([p.id, 'sisa bahasa Indonesia', plain(all).match(/\b(yang|dan|adalah|jadi|tidak|dengan|sisa|memuat|kasus|pangkat)\b/i)[0]]);
  }
});
A.METIQ_OLMODUL.ids().forEach((k) => { if (!O.P.some((p) => p.id === k)) bad.push([k, 'jenis soal tidak ada']); });
Object.keys(O.LEVELS).forEach((l) => Object.keys(O.FIELDS).forEach((f) => { if (!A.METIQ_OLMODUL.open(l + '-' + f)) bad.push([l, f, 'tanpa pembuka']); }));
bad.forEach((x) => console.log(x.join(' | ')));
console.log(bad.length ? bad.length + ' masalah' : O.P.length + ' pelajaran baik,', sums, 'hitungan diperiksa');
process.exit(bad.length ? 1 : 0);
