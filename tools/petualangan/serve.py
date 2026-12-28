"""Server uji Petualangan: python tools/petualangan/serve.py [port]
Alamat basis data dikosongkan dan sw.js dimatikan, jadi percobaan tidak pernah menyentuh data asli."""
import http.server, os, re, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def end_headers(self): self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def log_message(self, *a): pass
    def do_GET(self):
        p = self.path.split('?')[0]
        if p == '/js/config.js':
            s = open(os.path.join(ROOT, 'js', 'config.js'), encoding='utf8').read()
            b = re.sub(r"(supabaseUrl|supabaseKey|googleClientId): '[^']*'", r"\1: ''", s).encode()
            self.send_response(200); self.send_header('Content-Type', 'text/javascript; charset=utf-8'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b); return
        if p == '/sw.js' or '/.' in p: return self.send_error(404)
        super().do_GET()
class S(http.server.ThreadingHTTPServer): request_queue_size = 128
S(('', int(sys.argv[1]) if len(sys.argv) > 1 else 5191), H).serve_forever()
