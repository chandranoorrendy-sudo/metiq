"""Membuat pengantar bab dari naskah: suara, waktu setiap kata, dan data gambar.
Pakai: pip install edge-tts av numpy ; python tools/intro/buat-suara.py [en] [--cek]
  en     buat versi Inggris (tanpa ini: versi Indonesia)
  --cek  hanya periksa naskah, tanpa merekam
Naskah (tools/intro/naskah/kelas-*.txt), satu bab:
  @BAB|pilihan,pilihan*,pilihan|nama topik|lambang       * = jawaban benar, ; di dalam pilihan = koma
  w kenapa   u kapan dipakai (emoji kalimat|...)   d apa itu   h caranya   t coba   o benar   n salah
  > gambar untuk baris di atasnya (lihat js/intro-draw.js)
{a} di depan kata = isyarat waktu untuk gambar. contoh.json = tiga bab yang gambarnya dibuat khusus di js/intro-scenes.js.
Hanya kalimat yang berubah yang direkam ulang (tools/intro/suara.json mencatat rekaman yang sudah ada).
Versi Inggris (naskah/en/): kepala bab ditambah |judul bab, gambarnya memakai baris > dari naskah Indonesia,
  dan tulisan di dalam gambar diterjemahkan lewat naskah/en/gambar.txt. Baris > di naskah Inggris mengganti gambar itu.
Hasil: audio/intro/id/*.mp3, js/intro-id.js, js/intro-pics.js, tools/intro/suara.json
       audio/intro/en/*.mp3, js/intro-en.js, js/intro-pics-en.js, tools/intro/suara-en.json
"""
import asyncio, hashlib, io, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
EN = 'en' in sys.argv[1:]
LANG = 'en' if EN else 'id'
SRC, OUT = ROOT / 'tools/intro/naskah', ROOT / 'audio/intro' / LANG
VOICE = {'meti': ('id-ID-GadisNeural', '+22Hz'), 'nahla': ('id-ID-GadisNeural', '+30Hz'), 'tito': ('id-ID-ArdiNeural', '+30Hz'), 'lumo': ('id-ID-ArdiNeural', '+18Hz')}
RATE = {1: '-8%', 2: '-6%', 3: '-4%', 4: '-2%', 5: '+0%', 6: '+0%'}
USE = ['Supaya bisa menjawabnya, kita belajar {f}%s. Ini kita pakai saat {x}%s, {y}%s, dan {z}%s.',
       'Kita bisa menjawabnya dengan {f}%s. Kamu juga akan memakainya saat {x}%s, {y}%s, dan {z}%s.',
       'Nah, di bab ini kita belajar {f}%s. Gunanya banyak, lho! Misalnya untuk {x}%s, {y}%s, dan {z}%s.']
HOW = ['Begini caranya.', 'Yuk, kita coba bersama.', 'Perhatikan caranya, ya.']
OK = ['Hebat!', 'Benar sekali!', 'Keren!', 'Tepat!']
NO = ['Hampir!', 'Belum tepat, tapi tidak apa-apa.', 'Sedikit lagi!']
END = 'Kamu sudah siap. Yuk, mulai misinya!'
GRADE = 'Kelas'
HELLO, TURN, AGAIN = 'Hai, aku %s! ', 'Sekarang giliranmu! ', ' Coba pilih lagi, ya!'
if EN:
    VOICE = {'meti': ('en-US-AvaNeural', '+18Hz'), 'nahla': ('en-US-EmmaNeural', '+24Hz'), 'tito': ('en-US-AndrewNeural', '+26Hz'), 'lumo': ('en-US-BrianNeural', '+20Hz')}
    USE = ["To find out, let's learn about {f}%s. This helps with {x}%s, {y}%s, and {z}%s.",
           "We can work it out by learning about {f}%s. It also helps with {x}%s, {y}%s, and {z}%s.",
           "In this chapter, we'll learn about {f}%s. It's so useful! It helps with {x}%s, {y}%s, and {z}%s."]
    HOW = ["Here's how.", "Let's try it together.", 'Watch how it works.']
    OK = ['Great job!', "That's right!", 'Awesome!', 'You got it!']
    NO = ['Almost!', "Not quite, but that's okay.", 'So close!']
    END = "You're ready. Let's start the mission!"
    GRADE = 'Grade'
    HELLO, TURN, AGAIN = "Hi, I'm %s! ", "Now it's your turn! ", ' Try again!'
WORD = re.compile(r"[^\W_][\w\-'’]*")
MAX_STOP, MAX_COMMA = 0.62, 0.24   # hening paling lama di akhir kalimat dan di koma (detik)

def parse(s):
    text, marks = '', {}
    for part in re.split(r'(\{\w+\})', s):
        if re.fullmatch(r'\{\w+\}', part): marks[part[1:-1]] = len(text)
        else: text += part
    return text, marks

def spoken(t):
    """Teks yang diucapkan: koma yang membuat jeda janggal dibuang ("berapa, ya?" diucapkan menyambung)."""
    if EN: return re.sub(r'\b(Hi|Now|Next|First|Then|So|Look),', r'\1', t)
    t = re.sub(r',(?= (ya|kan|lho|dan|atau)\b)', '', t)
    return re.sub(r'\b(Hai|Yuk|Nah|Wah|Lho|Aduh|Jadi|Lalu|Sekarang|Baru|Eh),', r'\1', t)

LABELS = {'t': [0], 'chip': [0], 'br': [0], 'dot': [1], 'hop': [2], 'ang': [1], 'bal': [0, 1], 'rc': [2, 3], 'box': [0, 1, 2]}   # isi ke berapa yang berupa tulisan
UNITS = {'cm', 'kg', 'km', 'Rp', 'Tito', 'Meti', 'Nahla', 'Dina', 'Budi', 'Ani', 'Beni', 'II', 'III', 'IV', 'median', 'mean'}
def english(cid, spec, words, errs):
    """Terjemahkan tulisan di satu baris gambar; bentuk, letak, dan isyaratnya tetap."""
    def num(m):
        x = m[0]
        return x.replace(',', '.') if ',' in x else x.replace('.', ',') if re.search(r'\.\d{3}', x) else x.replace('.', ':')
    def label(s):
        k = s.replace('_', ' ')
        w = words.get(f'{cid}:{k}', words.get(k))
        if w is not None: return w.replace(' ', '_')
        if any(x not in UNITS for x in re.findall(r'[^\W\d_²³]{2,}', k)): errs.append(f'{cid}: "{k}" belum ada di en/gambar.txt')
        return re.sub(r'\d{1,3}(?:\.\d{3})+(?!\d)|\d+,\d+|\d{1,2}\.\d{2}(?!\d)', num, s)
    out = []
    for it in spec.split(' ; '):
        w = it.split(' '); k, n = w[1], 0
        for i in range(2, len(w)):
            if re.match(r'@-?\d|\*[\d.]+$|#[a-z]$|~', w[i]): continue
            if n in LABELS.get(k, []): w[i] = label(w[i])
            elif n == 0 and k == 'col': w[i] = w[i].replace(',', ';')
            elif n == 0 and k == 'tab': w[i] = '/'.join(','.join(label(c) for c in r.split(',')) for r in w[i].split('/'))
            elif n == 0 and k in ('pic', 'chart', 'lin'): w[i] = ','.join(':'.join([label(p.split(':')[0])] + p.split(':')[1:]) for p in w[i].split(','))
            elif n == 0 and k == 'bar': w[i] = ','.join(':'.join([p.split(':')[0], label(p.split(':')[1]).replace(',', ';')] + p.split(':')[2:]) for p in w[i].split(','))
            n += 1
        out.append(' '.join(w))
    return ' ; '.join(out)

def load():
    if not EN: return read(SRC)
    info, _, pics, errs = read(SRC)
    words = dict(l.split('|') for l in (SRC / 'en/gambar.txt').read_text('utf-8').splitlines() if l and l[0] != '#')
    for c, p in pics.items():
        for s in p: p[s] = english(c, 'x t ' + p[s].replace(' ', '_'), words, errs)[4:].replace('_', ' ') if s == 'sym' else english(c, p[s], words, errs) if isinstance(p[s], str) else p[s]
    i2, books, _, e2 = read(SRC / 'en', pics)
    return i2, books, pics, errs + e2

def read(SRC, base=None):
    info, books, pics, errs = json.loads((ROOT / 'tools/intro/naskah/bab.json').read_text('utf-8')), {}, base or {}, []
    for f in sorted(SRC.glob('kelas-*.txt')):
        cur = last = None
        for no, line in enumerate(f.read_text('utf-8').splitlines(), 1):
            if not line.strip(): continue
            if line[0] == '@':
                cid, opts, topic, last = line[1:].split('|')
                opts = [o.strip() for o in opts.split(',')]; ans = [i for i, o in enumerate(opts) if o.endswith('*')]
                if len(ans) != 1 or len(opts) != 3 or cid not in info: errs.append(f'{f.name}:{no} kepala bab salah')
                cur = books[cid] = {'raw': {}, 'options': [o.rstrip('*').replace(';', ',') for o in opts], 'answer': ans[0], 'labels': {'topic': topic}}
                
                if base: info[cid]['title'] = last
                else: pics[cid] = {'sym': last}
            elif line[0] == '>': pics[cid][last] = line[2:]
            else: last = {'w': 'why', 'u': 'why2', 'd': 'what', 'h': 'how', 't': 'try', 'o': 'ok', 'n': 'no'}[line[0]]; cur['raw'][last] = line[2:]
    for i, (cid, b) in enumerate(books.items()):
        r, who = b['raw'], info[cid]['who'].capitalize()
        uses = [x.split(' ', 1) for x in r['why2'].split('|')]; pics[cid]['icons'] = [u[0] for u in uses]
        topic = b['labels']['topic']; topic = topic if re.match(r'FPB|GCF', topic) else topic[0].lower() + topic[1:]
        b['say'] = {'why': (HELLO if base else 'Hai, aku %s! ') % who + r['why'], 'why2': USE[i % 3] % (topic, *(u[1] for u in uses)), 'what': r['what'],
                    'how': HOW[i % 3] + ' ' + r['how'], 'try': TURN + r['try'], 'ok': OK[i % 4] + ' ' + r['ok'],
                    'no': NO[i % 3] + ' ' + r['no'] + AGAIN}
        for sid in ('why', 'what', 'how', 'try', 'ok'):
            have = set(parse(b['say'][sid])[1])
            for it in pics[cid][sid].split(' ; '):
                for c in [it.split()[0].lstrip('!')] + [w[1:] for w in it.split() if w[0] == '~']:
                    m = re.fullmatch(r'([a-z]\w*)?([+-]?\d*\.?\d+)?', c)
                    if not m or (m[1] and m[1] not in have): errs.append(f'{cid} {sid}: isyarat "{c}" tidak ada di kalimat')
    for cid, b in json.loads((SRC / 'contoh.json').read_text('utf-8')).items():
        say = {k: v for k, v in b['say'].items() if k != 'end'}; say['why'] = re.sub(r"(aku|I'm) \w+!", lambda m: f"{m[1]} {info[cid]['who'].capitalize()}!", say['why'])
        if base: info[cid]['title'] = b['title']
        books[cid] = {'say': say, 'options': b['options'], 'answer': b['answer'], 'labels': b['labels']}
    errs += [f'bab tanpa naskah: {c}' for c in info if c not in books]
    return info, books, pics, errs

def tighten(mp3, words):
    """Pendekkan hening yang terlalu panjang di antara kata, lalu geser waktu kata sesudahnya."""
    import av, numpy as np
    src = av.open(io.BytesIO(mp3)); st = src.streams.audio[0]; sr = st.rate
    pcm = np.concatenate([f.to_ndarray().reshape(f.layout.nb_channels, -1).mean(0) if f.format.is_planar else f.to_ndarray().reshape(-1, f.layout.nb_channels).mean(1) for f in src.decode(st)]).astype(np.float32)
    if np.abs(pcm).max() > 2: pcm /= 32768
    h = sr // 100; env = np.array([np.abs(pcm[i:i + h]).max() for i in range(0, len(pcm), h)]); quiet = env < 0.012
    keep, shift, new = np.ones(len(pcm), bool), 0.0, [dict(words[0])]
    for a, b in zip(words, words[1:]):
        if b['t'] - a['e'] > 0.15:
            i, j = int(a['e'] * 100) - 5, int(b['t'] * 100) + 5
            run = best = (0, 0)
            for k in range(max(0, i), min(len(quiet), j)):   # hening terpanjang di sekitar jeda
                run = (run[0] if quiet[k] and run[1] == k else k, k + 1) if quiet[k] else (k + 1, k + 1)
                if run[1] - run[0] > best[1] - best[0]: best = run
            lim = MAX_STOP if b['stop'] else MAX_COMMA; extra = (best[1] - best[0]) / 100 - lim
            if extra > 0.03:
                m = (best[0] + best[1]) / 200; p, q = int((m - extra / 2) * sr), int((m + extra / 2) * sr)
                keep[p:q] = False; f = np.linspace(1, 0, 120, dtype=np.float32); pcm[p - 120:p] *= f; pcm[q:q + 120] *= f[::-1]; shift += (q - p) / sr
        new.append({**b, 't': b['t'] - shift, 'e': b['e'] - shift})
    end = int((words[-1]['e'] + 0.35) * sr); keep[end:] = False
    pcm = pcm[keep]
    buf = io.BytesIO(); dst = av.open(buf, 'w', format='mp3'); o = dst.add_stream('libmp3lame', rate=sr, layout='mono'); o.bit_rate = 40000
    fr = av.AudioFrame.from_ndarray((np.clip(pcm, -1, 1) * 32767).astype(np.int16)[None, :], format='s16', layout='mono'); fr.sample_rate = sr
    rs = av.AudioResampler(format=o.format, layout='mono', rate=sr, frame_size=o.frame_size or 576)
    for x in rs.resample(fr) + rs.resample(None):
        for p in o.encode(x): dst.mux(p)
    for p in o.encode(None): dst.mux(p)
    dst.close()
    return buf.getvalue(), new

async def record(text, voice, pitch, rate):
    import edge_tts
    say = spoken(text)
    for tries in range(4):
        try:
            audio, words, pos = b'', [], 0
            async for c in edge_tts.Communicate(say, voice, rate=rate, pitch=pitch, boundary='WordBoundary').stream():
                if c['type'] == 'audio': audio += c['data']
                elif c['type'] == 'WordBoundary':
                    i = say.index(c['text'], pos); between = say[pos:i]; pos = i + len(c['text'])
                    words.append({'t': c['offset'] / 1e7, 'e': (c['offset'] + c['duration']) / 1e7, 'i': i, 'j': pos, 'stop': bool(re.search(r'[.!?:]', between))})
            break
        except Exception as ex:
            if tries == 3: raise
            await asyncio.sleep(2 + 3 * tries)
    audio, words = await asyncio.to_thread(tighten, audio, words)
    # cocokkan kata yang diucapkan dengan kata di teks (jumlah katanya sama, hanya komanya yang beda)
    A, B = [m.span() for m in WORD.finditer(say)], len(WORD.findall(text)); assert len(A) == B, text
    times = [next((w['t'] for w in words if w['j'] > a), words[-1]['t']) for a, _ in A]
    return audio, [round(t * 100) for t in times], round(words[-1]['e'] * 100)

async def main():
    info, books, pics, errs = load()
    if errs: raise SystemExit('\n'.join(errs))
    print(len(books), 'bab,', sum(len(b['say']) for b in books.values()), 'kalimat'); 
    if '--cek' in sys.argv: return
    OUT.mkdir(parents=True, exist_ok=True)
    mf = ROOT / f"tools/intro/suara{'-en' if EN else ''}.json"; old = json.loads(mf.read_text('utf-8')) if mf.exists() else {}; man, gate, n = {}, asyncio.Semaphore(12), [0]
    async def take(name, text, who, grade):
        v, p = VOICE[who]; r = RATE[grade]; key = hashlib.sha1('|'.join([spoken(text), v, p, r, str(MAX_STOP), str(MAX_COMMA)]).encode()).hexdigest()[:12]
        f = OUT / f'{name}.mp3'
        if name in old and old[name]['k'] == key and f.exists(): man[name] = old[name]; return
        async with gate: audio, times, dur = await record(text, v, p, r)
        f.write_bytes(audio); man[name] = {'k': key, 'w': times, 'd': dur}; n[0] += 1
        if n[0] % 50 == 0: print(n[0], flush=True); mf.write_text(json.dumps({**old, **man}, separators=(',', ':')), 'utf-8')
    jobs = [take(f'{c}-{s}', parse(t)[0], info[c]['who'], info[c]['grade']) for c, b in books.items() for s, t in b['say'].items()]
    jobs += [take(f'end-{w}', END, w, 2) for w in VOICE]
    await asyncio.gather(*jobs)
    mf.write_text(json.dumps(man, separators=(',', ':')), 'utf-8')
    data = {}
    for c in info:
        b, sc = books[c], {}
        for s, raw in list(b['say'].items()) + [('end', END)]:
            text, marks = parse(raw); m = man[f'{c}-{s}' if s != 'end' else 'end-' + info[c]['who']]; ends = [x.end() for x in WORD.finditer(text)]
            sc[s] = [text, m['w'], {k: m['w'][next(i for i, e in enumerate(ends) if e > p)] for k, p in marks.items()}, m['d']]
        data[c] = {'grade': f"{GRADE} {info[c]['grade']}", 'title': info[c]['title'], 'who': info[c]['who'], 'options': b['options'], 'answer': b['answer'], 'labels': b['labels'], 'scenes': sc}
    note = '// Dibuat oleh tools/intro/buat-suara.py dari tools/intro/naskah. Jangan disunting langsung.\n'
    js = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
    (ROOT / f'js/intro-{LANG}.js').write_text(note + 'window.METIQ_INTRO_TEXT = ' + js(data) + ';\n', 'utf-8')
    (ROOT / f"js/intro-pics{'-en' if EN else ''}.js").write_text(note + 'window.METIQ_INTRO_PICS = ' + js(pics) + ';\n', 'utf-8')
    want = {f'{k}.mp3' for k in man}
    print('direkam', n[0], '| berkas tak terpakai:', [f.name for f in OUT.glob('*.mp3') if f.name not in want])

asyncio.run(main())
