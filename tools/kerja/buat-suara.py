"""Merekam suara misi Profesi TK dari js/jobs-new.js ke audio/kerja dan audio/en/kerja.
Pakai: pip install edge-tts ; python tools/kerja/buat-suara.py [--semua]
Tanpa --semua, hanya berkas yang belum ada yang direkam. Setelah mengubah kalimat, hapus berkasnya atau pakai --semua.
"""
import asyncio, json, subprocess, sys
from pathlib import Path
import edge_tts
ROOT = Path(__file__).resolve().parents[2]
VOICE = {'id': ('id-ID-GadisNeural', 'audio/kerja'), 'en': ('en-US-AvaNeural', 'audio/en/kerja')}
LINES = json.loads(subprocess.run(['node', 'tools/kerja/cek.js', '--suara'], cwd=ROOT, capture_output=True, check=True).stdout.decode('utf-8'))

async def main():
    gate, fail, n = asyncio.Semaphore(10), [], [0]
    async def one(name, text):
        lang, base = name.split('/'); voice, folder = VOICE[lang]; f = ROOT / folder / f'{base}.mp3'
        if f.exists() and '--semua' not in sys.argv: return
        async with gate:
            for i in range(4):
                try:
                    data = b''.join([c['data'] async for c in edge_tts.Communicate(text, voice, rate='-8%').stream() if c['type'] == 'audio'])
                    assert len(data) > 4000; f.write_bytes(data); n[0] += 1; return
                except Exception as e:
                    if i == 3: fail.append(f'{name}: {e!r}')
                    await asyncio.sleep(1 + 2 * i)
    await asyncio.gather(*[one(k, t) for k, t in LINES.items()])
    print('direkam', n[0], 'dari', len(LINES), 'gagal', fail)
asyncio.run(main())
