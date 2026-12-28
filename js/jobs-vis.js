/* Metiq — grafik bergerak untuk misi Profesi: panggung adegan, donat anggaran, stoples uang, nota, lapangan, panel kode, dan lainnya.
 * Setiap fungsi mengembalikan HTML/SVG; gerakannya memakai CSS dengan jeda per elemen, jadi diputar ulang setiap kali elemen ditempel.
 */
(function () {
  const rp = (n) => 'Rp' + Number(n).toLocaleString('id-ID');
  const COL = ['#2f6fed', '#ff7a59', '#1fbf9f', '#f5a524', '#8e5bd6', '#e0464b'];
  const d = (s) => `style="animation-delay:${s.toFixed(2)}s"`;
  const glyphs = (s) => (typeof Intl !== 'undefined' && Intl.Segmenter ? [...new Intl.Segmenter('id', { granularity: 'grapheme' }).segment(s)].map((x) => x.segment) : [s]);

  // Panggung adegan: orang berjalan masuk, benda kerja jatuh dari atas, awan bergerak
  function stage(people, art, color, big) {
    const P = glyphs(people), A = glyphs(art);
    return `<div class="jv-stage ${big ? 'big' : ''}" style="--c:${color}" aria-hidden="true"><i class="sun"></i><i class="cloud a"></i><i class="cloud b"></i><i class="ground"></i>
      <div class="art">${A.map((x, i) => `<span ${d(0.25 + i * 0.18)}>${x}</span>`).join('')}</div>
      <div class="ppl">${P.map((x, i) => `<span ${d(0.1 + i * 0.22)}>${x}</span>`).join('')}</div></div>`;
  }

  // Donat anggaran: tiap bagian tumbuh bergiliran. parts: [nama, nilai, warna?]
  function donut(parts, o = {}) {
    const tot = parts.reduce((a, p) => a + p[1], 0); let off = 0;
    const arcs = parts.map(([, v, c], i) => { const p = (v / tot) * 100, s = `<circle class="jv-arc" r="15.915" cx="21" cy="21" fill="none" stroke="${c || COL[i % 6]}" stroke-width="6.4" stroke-dasharray="${p.toFixed(2)} ${(100 - p).toFixed(2)}" stroke-dashoffset="${(25 - off).toFixed(2)}" style="--p:${p.toFixed(2)};animation-delay:${(i * 0.32).toFixed(2)}s"/>`; off += p; return s; }).join('');
    const fmt = o.fmt || ((v) => `${Math.round((v / tot) * 100)}%`);
    return `<div class="jv-donut"><svg viewBox="0 0 42 42" role="img" aria-label="Diagram bagian">${arcs}${o.c ? `<text x="21" y="20" class="t1">${o.c}</text>` : ''}${o.c2 ? `<text x="21" y="24.6" class="t2">${o.c2}</text>` : ''}</svg>
      <ul>${parts.map(([l, v, c], i) => `<li ${d(0.2 + i * 0.32)}><i style="background:${c || COL[i % 6]}"></i><span>${l}</span><b>${fmt(v)}</b></li>`).join('')}</ul></div>`;
  }

  // Batang mendatar. rows: [nama, nilai, warna?]
  function bars(rows, o = {}) {
    const max = o.max || Math.max(...rows.map((r) => r[1])), fmt = o.fmt || ((v) => v.toLocaleString('id-ID'));
    return `<div class="jv-bars">${rows.map(([l, v, c], i) => `<div><span>${l}</span><p><i style="width:${(v / max) * 100}%;background:${c || COL[i % 6]};animation-delay:${(i * 0.22).toFixed(2)}s"></i></p><b ${d(0.3 + i * 0.22)}>${fmt(v)}</b></div>`).join('')}</div>`;
  }

  // Batang tegak yang naik bergiliran (pertumbuhan). rows: [label, nilai]
  function growth(rows, o = {}) {
    const max = Math.max(...rows.map((r) => r[1])), fmt = o.fmt || ((v) => v.toLocaleString('id-ID'));
    return `<div class="jv-grow">${rows.map(([l, v], i) => `<div><b ${d(0.25 + i * 0.3)}>${fmt(v)}</b><i style="height:${Math.max(6, (v / max) * 100)}%;background:${o.c || COL[0]};animation-delay:${(i * 0.3).toFixed(2)}s"></i><small>${l}</small></div>`).join('')}</div>`;
  }

  // Stoples uang: terisi sesuai persen. rows: [nama, persen, warna, emoji]
  const jars = (rows) => `<div class="jv-jars">${rows.map(([l, p, c, e], i) => `<div><span class="jar"><i style="height:${p}%;background:${c};animation-delay:${(i * 0.3).toFixed(2)}s"></i><em ${d(0.5 + i * 0.3)}>${e || '🪙'}</em></span><b>${p}%</b><small>${l}</small></div>`).join('')}</div>`;

  // Nota belanja: baris muncul satu per satu. rows: [nama, nilai teks]
  const receipt = (title, rows, total) => `<div class="jv-rec"><h5>${title}</h5>${rows.map(([l, v], i) => `<p ${d(0.15 + i * 0.28)}><span>${l}</span><b>${v}</b></p>`).join('')}${total ? `<p class="tot" ${d(0.25 + rows.length * 0.28)}><span>${window.METIQ_LANG === 'en' ? 'Total' : 'Jumlah'}</span><b>${total}</b></p>` : ''}</div>`;

  // Satu jumlah dibagi rata ke n orang
  const split = (total, n, who = '🧑', each = '?') => `<div class="jv-split ${n > 4 ? 'many' : ''}"><div class="pot">${total}</div><div class="lines">${[...Array(n)].map((_, i) => `<i ${d(0.3 + i * 0.1)}></i>`).join('')}</div><div class="ppl">${[...Array(n)].map((_, i) => `<span ${d(0.5 + i * 0.12)}><em>${glyphs(who)[i % glyphs(who).length]}</em><b>${each}</b></span>`).join('')}</div></div>`;

  // Lapangan bulu tangkis: kok terbang bolak-balik di atas net
  const court = (ppl = ['🧑', '🧑‍🦱', '👩', '👨']) => `<div class="jv-court" role="img" aria-label="Lapangan bulu tangkis"><i class="net"></i><i class="line a"></i><i class="line b"></i><i class="line c"></i>${ppl.map((x, i) => `<span class="p p${i}" ${d(i * 0.15)}>${x}</span>`).join('')}<span class="kok">🏸</span></div>`;

  // Panel kode: baris menyala bergiliran. lines: teks; vars: [[nama, nilai]]
  const code = (lines, vars) => `<div class="jv-code"><pre>${lines.map((l, i) => `<code ${d(0.2 + i * 0.55)}><i>${i + 1}</i>${l}</code>`).join('')}</pre>${vars ? `<div class="vars">${vars.map(([k, v]) => `<span><small>${k}</small><b>${v}</b></span>`).join('')}</div>` : ''}</div>`;

  // Robot berjalan di petak sampai bintang
  const robot = (n) => `<div class="jv-robot" style="--n:${n}">${[...Array(n + 1)].map(() => '<i></i>').join('')}<span class="bot" style="--to:${n}">🤖</span><span class="star">⭐</span></div>`;

  // Tempat duduk berkelompok. groups kelompok, per anak per kelompok
  const seats = (groups, per, e = '🧒') => `<div class="jv-seats">${[...Array(groups)].map((_, g) => `<div style="--c:${COL[g % 6]}" ${d(g * 0.18)}>${e.repeat(per)}</div>`).join('')}</div>`;

  // Alat ukur tegak (suntikan/gelas). val dari max
  const dose = (val, max, unit, label) => `<div class="jv-dose"><div class="tube"><i style="height:${(val / max) * 100}%"></i>${[...Array(5)].map((_, i) => `<u style="bottom:${(i + 1) * 20 - 20}%"><small>${(max * i) / 4 === 0 ? '' : (max * i) / 4}</small></u>`).join('')}</div><b>${val} ${unit}</b>${label ? `<small>${label}</small>` : ''}</div>`;

  // Deretan benda yang muncul bergiliran
  const chips = (items) => `<div class="jv-chips">${items.map((x, i) => `<span ${d(i * 0.12)}>${x}</span>`).join('')}</div>`;

  // Kembang api kecil saat jawaban benar
  const burst = () => `<div class="jv-burst" aria-hidden="true">${[...Array(14)].map((_, i) => `<i style="--a:${(i * 360) / 14}deg;--c:${COL[i % 6]}"></i>`).join('')}</div>`;


  // Gambar sampul profesi: alat khas setiap profesi, gaya sama dengan sampul permainan (SVG 120×90)
  const light = (hex, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(hex.substr(i, 2), 16) * (1 - t) + 255 * t).toString(16).padStart(2, '0')).join('');
  const TOOL = {
    // insinyur sipil: helm kerja
    'insinyur-sipil': '<path d="M24 60a36 32 0 0 1 72 0z" fill="#ffc63a" stroke="#c98a00" stroke-width="2.5"/><rect x="54" y="27" width="12" height="33" rx="6" fill="#ffd76a" stroke="#c98a00" stroke-width="2"/><path d="M36 44a24 22 0 0 1 14-14" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/><path d="M14 60h92q5 0 5 5v1q0 5-5 5H14q-5 0-5-5v-1q0-5 5-5z" fill="#f0a500" stroke="#c98a00" stroke-width="2.5"/>',
    // arsitek: gambar denah dan penggaris segitiga
    arsitek: '<rect x="20" y="18" width="66" height="50" rx="4" fill="#2f74d8" stroke="#1f5fbf" stroke-width="2.5"/><rect x="82" y="16" width="12" height="54" rx="6" fill="#4d8ee6" stroke="#1f5fbf" stroke-width="2.5"/><path d="M28 30h50M28 42h50M28 54h50M40 22v42M56 22v42" stroke="#fff" stroke-opacity=".18"/><path d="M34 60V42l16-12 16 12v18zM45 60v-9h10v9" stroke="#fff" stroke-width="2.5" fill="none" stroke-linejoin="round"/><path d="M64 80l38-44v44z" fill="#ffc63a" stroke="#e0a800" stroke-width="2.5" stroke-linejoin="round"/><path d="M76 74l18-21v21z" fill="#fffbe9"/>',
    // koki: topi koki
    koki: '<circle cx="42" cy="36" r="15" fill="#fff" stroke="#cfd8d6" stroke-width="2.5"/><circle cx="78" cy="36" r="15" fill="#fff" stroke="#cfd8d6" stroke-width="2.5"/><circle cx="60" cy="26" r="18" fill="#fff" stroke="#cfd8d6" stroke-width="2.5"/><rect x="38" y="38" width="44" height="28" rx="4" fill="#fff" stroke="#cfd8d6" stroke-width="2.5"/><path d="M50 44v18M60 44v18M70 44v18" stroke="#e3e9e7" stroke-width="2"/><rect x="35" y="64" width="50" height="10" rx="5" fill="#ff7a59" stroke="#d9573a" stroke-width="2"/>',
    // petani: caping dan batang padi
    petani: '<path d="M12 56L60 20l48 36q-48 14-96 0z" fill="#e9c37a" stroke="#b98b3c" stroke-width="2.5" stroke-linejoin="round"/><path d="M60 20L38 62M60 20l22 42M60 20v44M60 20L24 58M60 20l36 38" stroke="#c9a157" stroke-width="1.5"/><circle cx="60" cy="20" r="3.5" fill="#b98b3c"/><path d="M98 86q2-14-6-24M24 86q-2-14 6-22" stroke="#6bbf59" stroke-width="3" fill="none" stroke-linecap="round"/>' + [[93, 66], [90, 72], [96, 74], [29, 66], [26, 72], [32, 74]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="4.2" fill="#f2c94c" transform="rotate(${i % 2 ? 25 : -25} ${x} ${y})"/>`).join(''),
    // pengembang gim: stik permainan
    'pengembang-gim': '<path d="M32 34h56q14 0 18 16l4 14q2 12-8 13-7 1-12-6l-6-8H36l-6 8q-5 7-12 6-10-1-8-13l4-14q4-16 18-16z" fill="#9b6dff" stroke="#6f45d8" stroke-width="2.5" stroke-linejoin="round"/><rect x="31" y="47" width="18" height="6" rx="2" fill="#fff"/><rect x="37" y="41" width="6" height="18" rx="2" fill="#fff"/><circle cx="84" cy="44" r="4.5" fill="#ffc800"/><circle cx="93" cy="51" r="4.5" fill="#ff5a5f"/><circle cx="75" cy="51" r="4.5" fill="#4d96ff"/><circle cx="84" cy="58" r="4.5" fill="#35e0bd"/><path d="M40 38a20 8 0 0 1 14-2" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/>',
    // ilmuwan data: kaca pembesar di atas diagram
    'ilmuwan-data': '<path d="M16 76h70" stroke="#4c6460" stroke-width="3" stroke-linecap="round"/><rect x="22" y="52" width="13" height="24" rx="3" fill="#4d96ff"/><rect x="40" y="36" width="13" height="40" rx="3" fill="#1fbf9f"/><rect x="58" y="46" width="13" height="30" rx="3" fill="#ff9f43"/><circle cx="80" cy="34" r="19" fill="#e6f8fc" fill-opacity=".85" stroke="#00a8cc" stroke-width="6"/><path d="M70 40l7-7 6 5 8-10" stroke="#00a8cc" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M94 48l14 14" stroke="#00a8cc" stroke-width="8" stroke-linecap="round"/>',
    // pengusaha: tas kerja dan koin
    pengusaha: '<path d="M48 34v-8q0-4 4-4h16q4 0 4 4v8" stroke="#1f4fb8" stroke-width="5" fill="none"/><rect x="24" y="34" width="72" height="44" rx="8" fill="#2f6fed" stroke="#1f4fb8" stroke-width="2.5"/><rect x="24" y="50" width="72" height="6" fill="#1f4fb8" opacity=".55"/><rect x="54" y="47" width="12" height="12" rx="2.5" fill="#ffc800" stroke="#e0a800" stroke-width="2"/><circle cx="98" cy="24" r="12" fill="#ffc800" stroke="#e0a800" stroke-width="2.5"/><text x="98" y="28" text-anchor="middle" font-size="10" font-weight="900" fill="#8a6a00" font-family="Nunito,sans-serif">Rp</text>',
    // guru: papan tulis
    guru: '<path d="M34 68l-8 18M86 68l8 18" stroke="#8a5a3c" stroke-width="4" stroke-linecap="round"/><rect x="16" y="12" width="88" height="56" rx="4" fill="#2f6f4f" stroke="#b5763a" stroke-width="5"/><text x="60" y="46" text-anchor="middle" font-size="19" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">2+3=5</text><path d="M30 56q10-4 20 0" stroke="#ffd76a" stroke-width="2.5" fill="none" stroke-linecap="round"/><rect x="70" y="64" width="14" height="5" rx="2" fill="#fff"/>',
    // programmer: laptop dengan kode
    programmer: '<rect x="26" y="16" width="68" height="46" rx="5" fill="#16302b" stroke="#0f9d76" stroke-width="3"/><text x="60" y="46" text-anchor="middle" font-size="20" font-weight="900" fill="#35e0bd" font-family="monospace">&lt;/&gt;</text><path d="M14 66h92l-7 12H21z" fill="#b8c3c0" stroke="#8a9a96" stroke-width="2" stroke-linejoin="round"/><rect x="50" y="68" width="20" height="4" rx="2" fill="#8a9a96"/>',
    // olahraga: sepatu olahraga
    olahraga: '<path d="M12 62q0-14 9-22l11-9q6 10 21 13l31 6q22 4 24 15v2H12z" fill="#e8590c" stroke="#b8440a" stroke-width="2.5" stroke-linejoin="round"/><path d="M12 66h96v4q0 6-6 6H18q-6 0-6-6z" fill="#fff" stroke="#cdd6d4" stroke-width="2.5"/><path d="M38 38l9 6M45 34l9 6M52 31l8 6" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M36 58q24 6 52-6" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M90 60q8 2 12 6" stroke="#b8440a" stroke-width="2" fill="none"/>',
    // pengatur uang keluarga: celengan babi
    keluarga: '<circle cx="58" cy="14" r="9" fill="#ffc800" stroke="#e0a800" stroke-width="2.5"/><path d="M28 50q-8-2-8 6" stroke="#d6336c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M68 32l9-11 4 15z" fill="#ff6f9a" stroke="#d6336c" stroke-width="2"/><ellipse cx="58" cy="52" rx="33" ry="24" fill="#ff9ab8" stroke="#d6336c" stroke-width="2.5"/><path d="M50 30h16" stroke="#b8245a" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="91" cy="52" rx="8" ry="7" fill="#ff6f9a" stroke="#d6336c" stroke-width="2"/><circle cx="89" cy="51" r="1.6" fill="#b8245a"/><circle cx="94" cy="51" r="1.6" fill="#b8245a"/><circle cx="76" cy="44" r="2.4" fill="#04382e"/><rect x="38" y="72" width="8" height="10" rx="3" fill="#ff6f9a"/><rect x="68" y="72" width="8" height="10" rx="3" fill="#ff6f9a"/>',
    // perawat dan dokter: stetoskop
    kesehatan: '<path d="M40 12v16q0 18 20 24M80 12v16q0 18-20 24" stroke="#4c6460" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="40" cy="11" r="4.5" fill="#4c6460"/><circle cx="80" cy="11" r="4.5" fill="#4c6460"/><path d="M60 52v8q0 16 16 16h6" stroke="#0b9aa8" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="92" cy="74" r="12" fill="#c9d1d6" stroke="#8a979b" stroke-width="3"/><circle cx="92" cy="74" r="6" fill="#eef3f4"/><rect x="18" y="56" width="18" height="18" rx="4" fill="#fff" stroke="#ff5a5f" stroke-width="2"/><path d="M27 60v10M22 65h10" stroke="#ff5a5f" stroke-width="3.5" stroke-linecap="round"/>',
  };
  // Sampul profesi baru: gambar berbayang supaya serasi dengan sampul bergambar lainnya (SVG 120×120). G(id, warna atas, warna bawah)
  const G = (id, a, b) => `<linearGradient id="jn-${id}" x1="0" y1="0" x2=".6" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const u = (id) => `fill="url(#jn-${id})"`, SH = '<ellipse cx="60" cy="110" rx="42" ry="5" fill="#17363c" opacity=".13"/>', HI = 'fill="none" stroke="#fff" stroke-linecap="round" opacity=".6"';
  const ART = {
    // perisai dengan gembok
    'keamanan-siber': `<defs>${G('s1', '#7d93ff', '#2337c9')}${G('s2', '#a9b8ff', '#4a60f0')}${G('s3', '#ffe07a', '#f0a000')}${G('s4', '#f4f7fb', '#a9b6c6')}</defs>${SH}<path d="M60 10q20 13 42 14 3 56-42 82Q15 80 18 24q22-1 42-14z" ${u('s1')}/><path d="M60 20q16 10 33 11 1 44-33 64Q26 75 27 31q17-1 33-11z" ${u('s2')}/><path d="M48 54V44a12 12 0 0 1 24 0v10" fill="none" stroke="url(#jn-s4)" stroke-width="7" stroke-linecap="round"/><rect x="40" y="52" width="40" height="30" rx="8" ${u('s3')}/><circle cx="60" cy="64" r="4.5" fill="#7a4d00"/><path d="M60 66v8" stroke="#7a4d00" stroke-width="4" stroke-linecap="round"/><path d="M45 58q1-2 4-2h16" ${HI} stroke-width="3"/><path d="M26 34q0 20 7 34" ${HI} stroke-width="4"/>`,
    // robot
    'robot-pintar': `<defs>${G('r1', '#ffffff', '#b9c4da')}${G('r2', '#a98bff', '#5a2be0')}${G('r3', '#2b3560', '#10152e')}${G('r4', '#ffe07a', '#f0a000')}</defs>${SH}<path d="M60 22V12" stroke="#8e9ab5" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="10" r="6.5" ${u('r4')}/><rect x="14" y="38" width="12" height="22" rx="6" ${u('r2')}/><rect x="94" y="38" width="12" height="22" rx="6" ${u('r2')}/><rect x="22" y="20" width="76" height="54" rx="22" ${u('r1')}/><rect x="31" y="30" width="58" height="34" rx="15" ${u('r3')}/><circle cx="47" cy="45" r="6.5" fill="#53f0e0"/><circle cx="73" cy="45" r="6.5" fill="#53f0e0"/><circle cx="49" cy="43" r="2" fill="#fff"/><circle cx="75" cy="43" r="2" fill="#fff"/><path d="M53 55q7 5 14 0" fill="none" stroke="#53f0e0" stroke-width="3" stroke-linecap="round"/><path d="M34 82q-14 2-16 16M86 82q14-4 15-20" fill="none" stroke="url(#jn-r1)" stroke-width="9" stroke-linecap="round"/><circle cx="18" cy="99" r="7" ${u('r2')}/><path d="M36 78h48l-5 26q-1 5-6 5H47q-5 0-6-5z" ${u('r1')}/><circle cx="60" cy="92" r="8" ${u('r2')}/><path d="M57 92l2.5 2.5 5-5" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><path d="M32 32q4-6 12-7" ${HI} stroke-width="4"/>`,
    // drone membawa paket
    'insinyur-drone': `<defs>${G('d1', '#6fd0ff', '#0369a1')}${G('d2', '#eaf2f8', '#9fb2c2')}${G('d3', '#f0c08a', '#b5763a')}${G('d4', '#33415c', '#141b2c')}</defs>${SH}<path d="M58 40L24 28M62 40l34-12" stroke="url(#jn-d4)" stroke-width="7" stroke-linecap="round"/><rect x="19" y="18" width="10" height="16" rx="4" ${u('d4')}/><rect x="91" y="18" width="10" height="16" rx="4" ${u('d4')}/><ellipse cx="24" cy="17" rx="22" ry="4.5" ${u('d2')}/><ellipse cx="96" cy="17" rx="22" ry="4.5" ${u('d2')}/><path d="M42 56l-8 14M78 56l8 14" stroke="url(#jn-d4)" stroke-width="5" stroke-linecap="round"/><rect x="34" y="30" width="52" height="30" rx="15" ${u('d1')}/><circle cx="60" cy="46" r="10" ${u('d4')}/><circle cx="60" cy="46" r="5" fill="#4d96ff"/><circle cx="57.5" cy="43.5" r="2" fill="#fff"/><path d="M42 38q4-5 12-5" ${HI} stroke-width="3.5"/><path d="M50 60v14M70 60v14" stroke="#7a8794" stroke-width="2.5"/><rect x="40" y="73" width="40" height="32" rx="5" ${u('d3')}/><path d="M55 73h10v12l-5-3-5 3z" fill="#ffe9c9"/><path d="M45 97h11" stroke="#7a4a1c" stroke-width="3" stroke-linecap="round"/>`,
    // panel surya, matahari, dan daun
    'energi-bersih': `<defs>${G('e1', '#fff0a0', '#ff9f1a')}${G('e2', '#5aa2ff', '#123a9c')}${G('e3', '#f4f7fb', '#a9b6c6')}${G('e4', '#9cf07a', '#15803d')}</defs>${SH}<g stroke="#ffb52e" stroke-width="5" stroke-linecap="round"><path d="M86 6v6M86 50v6M61 31h6M105 31h6M68 13l4 4M100 45l4 4M104 13l-4 4M72 45l-4 4"/></g><circle cx="86" cy="31" r="15" ${u('e1')}/><path d="M78 26q3-5 8-5" ${HI} stroke-width="3"/><path d="M55 88v16M38 106h34" stroke="url(#jn-e3)" stroke-width="8" stroke-linecap="round"/><path d="M26 44h56q4 0 5 4l9 38q1 5-4 5H18q-5 0-4-5l8-38q1-4 4-4z" ${u('e3')}/><path d="M28 49h52l8 37H20z" ${u('e2')}/><path d="M45 49l-3 37M63 49l3 37M26 60h57M23 73h63" stroke="#cfe0ff" stroke-width="2"/><path d="M32 53h9l-7 28h-7z" fill="#fff" opacity=".18"/><path d="M88 108q-6-26 22-32 4 28-22 32z" ${u('e4')}/><path d="M89 107q6-14 15-23" fill="none" stroke="#e4ffd8" stroke-width="2.5" stroke-linecap="round"/>`,
    // otak dan sirkuit
    'otak-komputer': `<defs>${G('o1', '#ffc2dc', '#e0468f')}${G('o2', '#ff9cc6', '#b81d68')}${G('o3', '#7fe9ff', '#0284c7')}</defs>${SH}<path d="M58 18c-9-9-25-4-26 8-12 1-18 14-11 23-9 8-6 23 5 26 1 13 17 19 26 11 3 0 6-2 6-6z" ${u('o1')}/><path d="M62 18c9-9 25-4 26 8 12 1 18 14 11 23 9 8 6 23-5 26-1 13-17 19-26 11-3 0-6-2-6-6z" ${u('o2')}/><path d="M34 30q8 0 10 8M22 50q10-4 16 4M30 73q2-9 12-9M48 24q-3 8 5 12M50 80q-6-6 2-12" fill="none" stroke="#b81d68" stroke-width="3.5" stroke-linecap="round" opacity=".55"/><g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M68 34h10l6 6M68 50h20M68 66h9l7 7"/></g><g ${u('o3')} stroke="#fff" stroke-width="2.5"><circle cx="86" cy="42" r="5"/><circle cx="92" cy="54" r="5"/><circle cx="86" cy="75" r="5"/></g><path d="M12 101h22l5-9 8 16 7-12 4 5h50" fill="none" stroke="url(#jn-o3)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M27 36q4-6 9-7" ${HI} stroke-width="4"/>`,
    // gunung api dengan lapisan Bumi
    'bumi-dalam': `<defs>${G('b1', '#b98a6a', '#5b3420')}${G('b2', '#ffd65a', '#e8380d')}${G('b3', '#9be07a', '#2f8f3f')}${G('b4', '#f4f7fb', '#b9c4d2')}</defs>${SH}<circle cx="50" cy="16" r="9" ${u('b4')}/><circle cx="63" cy="11" r="10" ${u('b4')}/><circle cx="74" cy="19" r="8" ${u('b4')}/><path d="M12 76l32-42q3-4 8-4h16q5 0 8 4l32 42z" ${u('b1')}/><path d="M44 34q3-4 8-4h16q5 0 8 4l4 6q-5 9-9 2-3 15-9 6-5 14-10-2-5 6-12-6z" ${u('b2')}/><path d="M12 74h96v8H12z" ${u('b3')}/><path d="M12 82h96v10H12z" fill="#b5703c"/><path d="M12 92h96v8q0 7-7 7H19q-7 0-7-7z" fill="#7a3b1e"/><path d="M55 44h10l3 48H52z" fill="#ff8a2a" opacity=".9"/><ellipse cx="60" cy="97" rx="26" ry="7" ${u('b2')}/><path d="M24 87h10M84 87h12M18 99h8" stroke="#ffd9b0" stroke-width="2.5" stroke-linecap="round" opacity=".6"/><path d="M32 60l10-14" ${HI} stroke-width="4"/>`,
  };
  const icon = (pid, color) => {
    if (ART[pid]) return `<svg class="jicon jart" viewBox="0 0 120 120" aria-hidden="true">${ART[pid]}</svg>`;
    const t = TOOL[pid]; if (!t) return '';
    const positions = { 'insinyur-sipil': 0, arsitek: 1, koki: 2, petani: 3, 'pengembang-gim': 4, 'ilmuwan-data': 5, pengusaha: 6, guru: 7, programmer: 8, olahraga: 9, keluarga: 10, kesehatan: 11 };
    if (positions[pid] !== undefined) { const i = positions[pid]; return `<span class="job-sprite" style="--px:${(i % 4) * 33.333}%;--py:${Math.floor(i / 4) * 50}%" aria-hidden="true"></span>`; }
    const c = color || '#19b796';
    return `<svg class="gart jicon" viewBox="0 0 120 90" aria-hidden="true"><circle cx="60" cy="46" r="38" fill="${light(c, 0.82)}"/><circle cx="14" cy="18" r="3.5" fill="${c}" opacity=".5"/><circle cx="108" cy="78" r="4" fill="${c}" opacity=".45"/><circle cx="106" cy="12" r="2.5" fill="${c}" opacity=".4"/>${t}</svg>`;
  };

  window.METIQ_JV = { rp, stage, donut, bars, growth, jars, receipt, split, court, code, robot, seats, dose, chips, burst, icon, light, COL };
})();
