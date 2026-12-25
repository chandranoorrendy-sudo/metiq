"""Merekam suara Metiq Lab dari js/lab-teks.js ke audio/lab/<bahasa>/<lab>-<baris>.mp3.
Pakai: pip install edge-tts av numpy ; python tools/lab/buat-suara.py
Suara dan perapian jedanya sama dengan pengantar bab (tools/intro/buat-suara.py). Hanya baris yang berubah yang direkam ulang.
"""
import asyncio, hashlib, json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
SRC = (ROOT / 'tools/intro/buat-suara.py').read_text('utf-8').replace('asyncio.run(main())', '')
WHO = {'ten': ('tito', 1), 'kali': ('meti', 3), 'bagi': ('nahla', 4)}
s = (ROOT / 'js/lab-teks.js').read_text('utf-8'); TEXT = json.loads(s[s.index('= {') + 2:].strip().rstrip(';'))
MF = ROOT / 'tools/lab/suara.json'

def tool(lang):
    argv, sys.argv = sys.argv, ['x'] + (['en'] if lang == 'en' else [])
    g = {'__file__': str(ROOT / 'tools/intro/buat-suara.py'), '__name__': 'suara'}
    exec(compile(SRC, 'buat-suara', 'exec'), g); sys.argv = argv
    return g

async def main():
    old = json.loads(MF.read_text('utf-8')) if MF.exists() else {}; man, gate, n = {}, asyncio.Semaphore(12), [0]
    async def take(g, lang, name, text, who, grade):
        v, p = g['VOICE'][who]; r = g['RATE'][grade]; f = ROOT / f'audio/lab/{lang}/{name}.mp3'
        key = hashlib.sha1('|'.join([text, v, p, r]).encode()).hexdigest()[:12]; man[f'{lang}/{name}'] = key
        if old.get(f'{lang}/{name}') == key and f.exists(): return
        async with gate: audio, _, dur = await g['record'](text, v, p, r)
        f.parent.mkdir(parents=True, exist_ok=True); f.write_bytes(audio); n[0] += 1
        if dur < 60 or len(audio) < 4000: print('periksa', name, dur)
    jobs = []
    for lang in ('id', 'en'):
        g = tool(lang)
        for lab, (who, grade) in WHO.items():
            for k, t in list(TEXT[lang][lab].items()) + [('all-' + k, t) for k, t in TEXT[lang]['all'].items()]:
                if k != 'title': jobs.append(take(g, lang, f'{lab}-{k}', t[1] if isinstance(t, list) else t, who, grade))
    await asyncio.gather(*jobs)
    MF.write_text(json.dumps(man, indent=0, sort_keys=True), 'utf-8')
    print('direkam', n[0], 'dari', len(man), '| tak terpakai:', [str(f) for f in (ROOT / 'audio/lab').rglob('*.mp3') if f'{f.parent.name}/{f.stem}' not in man])

asyncio.run(main())
