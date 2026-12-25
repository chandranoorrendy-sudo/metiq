"""Merekam suara Lab dari js/lab-teks.js dan js/en/lab-teks.js ke audio/lab/<bahasa>/<nama>.mp3.
Pakai: pip install edge-tts av numpy ; python tools/lab/buat-suara.py [--cek] [--bagian=1/5]
  --cek  hanya tampilkan ucapan yang berisi angka atau lambang, tanpa merekam
  --bagian=1/5  rekam seperlima bagian saja; jalankan 5 sekaligus supaya cepat, lalu sekali lagi tanpa --bagian untuk menggabungkan
Nama berkas: <lab>-<baris>, atau <tokoh>-<baris> untuk kalimat yang dipakai banyak Lab.
Suara dan perapian jedanya sama dengan pengantar bab (tools/intro/buat-suara.py). Hanya baris yang berubah yang direkam ulang.
"""
import asyncio, hashlib, json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
CEK = '--cek' in sys.argv
BAGIAN = next((tuple(map(int, a[9:].split('/'))) for a in sys.argv if a.startswith('--bagian=')), None)
SRC = (ROOT / 'tools/intro/buat-suara.py').read_text('utf-8').replace('asyncio.run(main())', '')
WHO = {'ten': ('tito', 1), 'kali': ('meti', 3), 'bagi': ('nahla', 4)}
SHARED = ['try', 'more', 'findNo', 'hint3']
BAB = json.loads((ROOT / 'tools/intro/naskah/bab.json').read_text('utf-8'))
MAIN = ROOT / 'tools/lab/suara.json'; MF = ROOT / f'tools/lab/suara-bagian-{BAGIAN[0]}.json' if BAGIAN else MAIN

def read(p):
    s = (ROOT / p).read_text('utf-8'); return json.loads(s[s.index('= {') + 2:].strip().rstrip(';'))

FR = {2: 'half', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth', 7: 'seventh', 8: 'eighth', 9: 'ninth', 10: 'tenth', 12: 'twelfth', 16: 'sixteenth', 20: 'twentieth', 21: 'twenty-first'}
def ucap(t, en):
    """Tulisan matematika menjadi kalimat yang diucapkan."""
    P = lambda a, b: a if en else b
    s = t.replace('= 4 = 2²', P('= 4, or 2²', '= 4, atau 2²'))
    if en: s = re.sub(r'(make|or|of|and|box is|^A) (\d) × (\d)( × (\d))?(?=[ .])', lambda m: f'{m[1]} {m[2]} by {m[3]}' + (f' by {m[5]}' if m[5] else ''), s) if re.search(r'tiles can make|made of|box is|rectangle', s) else s
    s = re.sub(r'Rp([\d.,]+\d)', lambda m: m[1] + P(' rupiah', ' rupiah'), s)
    s = re.sub(r'10([²³⁵])', lambda m: P('10 to the power of ', '10 pangkat ') + str('⁰¹²³⁴⁵'.index(m[1])), s)
    s = re.sub(r'²', P(' squared', ' kuadrat'), s)
    if en: s = re.sub(r'\b(\d{1,2}):00\b', lambda m: m[1] + (' hundred hours' if int(m[1]) > 12 else " o'clock"), s)
    else:
        s = re.sub(r'\b(jam) (\d{1,2})\.(\d\d)\b', lambda m: f'{m[1]} {m[2]}' + ('' if m[3] == '00' else f' lewat {int(m[3])} menit'), s, flags=re.I)
    s = re.sub(r'\((−?\w+), (−?\w+)\)', r'\1, \2', s)
    s = s.replace('2(x + 3)', P('2, times x plus 3 in parentheses,', '2 kali, x tambah 3 dalam kurung,')).replace('3(x + 4)', P('3, times x plus 4 in parentheses', '3 kali, x tambah 4 dalam kurung'))
    s = re.sub(r'\((\d) \+ (\d)\) × (\d)', P(r'\1 plus \2 in parentheses, times \3', r'\1 tambah \2 dalam kurung, dikali \3'), s)
    s = re.sub(r'\(−(\d)\)', P(r'negative \1', r'negatif \1'), s)
    s = re.sub(r'(?<![\dx)] )−(\d)', P(r'negative \1', r'negatif \1'), s)
    s = re.sub(r'\b(\d)x\b', r'\1 x', s)
    def frac(m):
        a, b = int(m[1]), int(m[2])
        if not en: return f'{a} per {b}'
        if (a, b) == (1, 2): return 'one half'
        a = 'one' if a == 1 else a
        return f'{a} over {b}' if b not in FR or b == 2 else f'{a} {FR[b]}' + ('' if a == 'one' else 's')
    s = re.sub(r'\b(\d+)/(\d+)\b', frac, s)
    for a, i, e in ((' × ', ' kali ', ' times '), (' ÷ ', ' dibagi ', ' divided by '), (' + ', ' tambah ', ' plus '), (' − ', ' kurang ', ' minus '), (' = ', ' sama dengan ', ' equals ')): s = s.replace(a, P(e, i))
    s = re.sub(r'°', P(' degrees', ' derajat'), s); s = re.sub(r'(\d)%', P(r'\1 percent', r'\1 persen'), s)
    s = re.sub(r'\bcm\b', P('centimeters', 'sentimeter'), s); s = re.sub(r'\bkm\b', P('kilometers', 'kilometer'), s, flags=re.I); s = re.sub(r'\bkg\b', P('kilograms', 'kilogram'), s)
    if en: s = re.sub(r'\b1 kilograms', '1 kilogram', s)
    return re.sub(r'  +', ' ', s)

def tool(lang):
    argv, sys.argv = sys.argv, ['x'] + (['en'] if lang == 'en' else [])
    g = {'__file__': str(ROOT / 'tools/intro/buat-suara.py'), '__name__': 'suara'}
    exec(compile(SRC, 'buat-suara', 'exec'), g); sys.argv = argv
    return g

def lines(lang):
    T = read('js/lab-teks.js' if lang == 'id' else 'js/en/lab-teks.js'); say = lambda t: t[1] if isinstance(t, list) else t; u = lambda t: ucap(t, lang == 'en')
    for lab, (who, grade) in WHO.items():
        for k, t in list(T[lab].items()) + [('all-' + k, t) for k, t in T['all'].items() if k not in SHARED]:
            if k != 'title': yield f'{lab}-{k}', say(t), who, grade
    for who in ('meti', 'nahla', 'tito', 'lumo'):
        for k, t in T['all'].items(): yield f'{who}-{k}', say(t), who, 3
    for lab, t in T['bab'].items():
        for k, i in (('guess', 1), ('try', 3), ('find', 5), ('use', 7), ('hint1', 9), ('hint2', 10), ('done', 11)):
            if t[i]: yield f'{lab}-{k}', u(t[i]), BAB[lab]['who'], BAB[lab]['grade']

async def main():
    parts = [] if CEK else list((ROOT / 'tools/lab').glob('suara-bagian-*.json')); old = {}
    for f in [MAIN] + parts: old.update(json.loads(f.read_text('utf-8')) if f.exists() else {})
    man, gate, n, fail = {}, asyncio.Semaphore(4 if BAGIAN else 12), [0], []
    async def take(g, lang, name, text, who, grade):
        v, p = g['VOICE'][who]; r = g['RATE'][grade]; f = ROOT / f'audio/lab/{lang}/{name}.mp3'
        key = hashlib.sha1('|'.join([text, v, p, r]).encode()).hexdigest()[:12]
        if old.get(f'{lang}/{name}') == key and f.exists(): man[f'{lang}/{name}'] = key; return
        async with gate:
            for i in range(4):
                try: audio, _, dur = await asyncio.wait_for(g['record'](text, v, p, r), 40); break
                except Exception as e:
                    if i == 3: fail.append(f'{lang}/{name}: {e!r}'); return
                    await asyncio.sleep(2 + 3 * i)
        f.parent.mkdir(parents=True, exist_ok=True); f.write_bytes(audio); man[f'{lang}/{name}'] = key; n[0] += 1
        if n[0] % 25 == 0: print(n[0], flush=True); MF.write_text(json.dumps({**({} if BAGIAN else old), **man}, indent=0, sort_keys=True), 'utf-8')
        if dur < 60 or len(audio) < 4000: print('periksa', name, dur)
    jobs, want = [], set()
    for lang in ('id', 'en'):
        g = None if CEK else tool(lang)
        for name, text, who, grade in lines(lang):
            want.add(f'{lang}/{name}')
            if CEK:
                if re.search(r'[×÷+−=/°%²³⁵()<>⟦|]|(?<![a-z])Rp', text): print('!!', end=' ')
                if re.search(r'\d.*(tambah|kurang|kali|bagi|per|plus|minus|times|divided|over|lewat|rupiah|negati|pangkat|power|th|rd|half|hours|x)|!!', text): print(lang, name, text)
            elif not BAGIAN or len(want) % BAGIAN[1] == BAGIAN[0] - 1: jobs.append(take(g, lang, name, text, who, grade))
    if CEK: return
    await asyncio.gather(*jobs)
    MF.write_text(json.dumps(man, indent=0, sort_keys=True), 'utf-8')
    if not BAGIAN:
        for f in parts: f.unlink()
    print('direkam', n[0], 'dari', len(want), '| gagal:', fail, '| tak terpakai:', [str(f) for f in (ROOT / 'audio/lab').rglob('*.mp3') if not BAGIAN and f'{f.parent.name}/{f.stem}' not in want])

asyncio.run(main())
