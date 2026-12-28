// node tools/kerja/cek.js [--suara] : periksa js/jobs-new.js dalam dua bahasa. --suara mencetak kalimat misi TK (JSON) untuk buat-suara.py.
const fs = require('fs'), path = require('path'), vm = require('vm'); process.chdir(path.join(__dirname, '..', '..'));
const load = (lang) => {
  const c = { window: { METIQ_LANG: lang }, Intl }; vm.createContext(c);
  for (const f of ['jobs-vis', 'jobs', 'jobs-real', 'jobs-new']) vm.runInContext(fs.readFileSync((lang === 'en' && !/-(vis|new)$/.test(f) ? 'js/en/' : 'js/') + f + '.js', 'utf8'), c);
  return c.window.METIQ_JOBS;
};
const A = load('id'), B = load('en'), isNew = (J) => J.MISSIONS.filter((m) => J.prof(m.profession).isNew), a = isNew(A), b = isNew(B);
if (process.argv.includes('--suara')) {
  const out = {}; [['id', a], ['en', b]].forEach(([l, ms]) => ms.filter((m) => m.audio).forEach((m) => { const put = (k, t) => { out[`${l}/${m.key}-${k}`] = t; }; put('s', m.scenario); put('w', m.wrapUp); m.steps.forEach((s, i) => { put('q' + (i + 1), s.question); put('h' + (i + 1), s.hint); put('e' + (i + 1), s.explanation); }); }));
  console.log(JSON.stringify(out)); process.exit();
}
let bad = 0; const no = (...x) => { bad++; console.log('!!', ...x); };
const units = new Set([...['curriculum', 'grade2', 'grade3', 'grade4', 'grade5', 'grade6', 'grade0', 'grade7', 'grade8', 'algebra1', 'geometry', 'algebra2', 'precalculus', 'calculus'].map((f) => fs.readFileSync(`js/${f}.js`, 'utf8')).join('\n').matchAll(/id: '([A-Z0-9]+)',\s*(?:grade|name|code)/g)].map((m) => m[1]));
const nums = (t, en) => (String(t).replace(en ? /(\d),(?=\d{3})/g : /(\d)\.(?=\d{3})/g, '$1').replace(/,(?=\d)/g, '.').match(/\d+(\.\d+)?/g) || []);
const keys = A.MISSIONS.map((m) => m.key), ids = A.MISSIONS.map((m) => m.id); if (new Set(keys).size !== keys.length || new Set(ids).size !== ids.length) no('kunci kembar');
A.PROFESSIONS.filter((p) => p.isNew).forEach((p) => A.BANDS.forEach((x) => { if (a.filter((m) => m.profession === p.id && m.level === x.id).length !== 1) no(p.id, x.id); }));
a.forEach((m, i) => { const e = b[i]; if (m.key.length > 8) no(m.key);
  m.units.forEach((u) => { if (!units.has(u)) no(m.key, 'bab', u); }); m.topics.forEach((x) => { if (!A.TOPICS[x]) no(m.key, x); });
  if (nums(m.scenario).join() !== nums(e.scenario, 1).join()) no(m.key, 'angka cerita beda', nums(m.scenario), nums(e.scenario, 1));
  m.steps.forEach((s, k) => { const z = e.steps[k], at = m.key + '#' + (k + 1);
    [s, z].forEach((q, en) => { const all = [q.question, q.hint, q.explanation, q.vis, q.done, ...(q.options || [])].join(' '); if (/undefined|NaN|\[object/.test(all)) no(at, 'undefined');
      if (q.type === 'choice' && (q.options.filter((o) => o === q.answer).length !== 1 || new Set(q.options).size !== q.options.length)) no(at, 'pilihan');
      if (q.type === 'number' && !nums(q.explanation, en).some((v) => Math.abs(v - Math.abs(q.answer)) <= (q.tol || 1e-9))) no(at, en ? 'en' : 'id', 'jawaban tidak ada di penjelasan', q.answer, q.explanation); });
    if (s.type === 'number' && s.answer !== z.answer) no(at, 'jawaban beda'); if (s.type === 'choice' && s.options.indexOf(s.answer) !== z.options.indexOf(z.answer)) no(at, 'urutan');
    ['question', 'explanation'].forEach((f) => { if (nums(s[f]).join() !== nums(z[f], 1).join()) no(at, f, 'angka beda', s[f], '|', z[f]); }); }); });
// setiap persamaan "… = hasil" di penjelasan dihitung ulang
a.forEach((m) => m.steps.forEach((s, k) => { for (const [, l, r] of s.explanation.matchAll(/(?<![\d.,/−)⁰-⁹²³]\s?)([−\d(][\d.,()\s×:+−%/]*[×:+−/][\d.,()\s×:+−%/]*[\d)%]) = (−?[\d.,]*\d(?:\/\d+)?%?)/g)) { const js = (x) => x.replace(/\.(?=\d{3})/g, '').replace(/,/g, '.').replace(/×/g, '*').replace(/:/g, '/').replace(/−/g, '-').replace(/(\d)%/g, '$1/100'); try { if (Math.abs(eval(js(l)) - eval(js(r))) > 1e-6) no(m.key + '#' + (k + 1), 'hitungan', l, '=', r); } catch (e) { no(m.key, 'tak terbaca', l); } } }));
console.log('misi baru', a.length, 'langkah', a.reduce((t, m) => t + m.steps.length, 0), 'semua', A.MISSIONS.length, 'masalah', bad); process.exit(bad ? 1 : 0);
