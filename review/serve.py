"""Local review server: serves the worktree, saves Jacob's show/hide choices to review/decisions.json.
Run: python review/serve.py  ->  http://127.0.0.1:8846/review/  (localhost only, never deployed)."""
import http.server, json, os, socketserver
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "review", "decisions.json")

class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def do_POST(self):
        if self.path != "/save": self.send_error(404); return
        n = int(self.headers.get("Content-Length", 0))
        if n > 2_000_000: self.send_error(413); return
        data = json.loads(self.rfile.read(n))
        if not isinstance(data.get("pieces"), dict): self.send_error(400); return
        with open(OUT, "w", encoding="utf-8") as f: json.dump(data, f, indent=1)
        self.send_response(200); self.end_headers(); self.wfile.write(b"ok")
    def log_message(self, *a): pass

socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(("127.0.0.1", 8846), H) as s: s.serve_forever()
