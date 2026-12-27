"""Put the new site live. Only on Jacob's words "go live" (and the studio name he picked).

  python tools/go_live.py            checks only, changes nothing
  python tools/go_live.py --really   makes the lead database, commits, pushes to main, deploys with wrangler (Cloudflare does NOT build main by itself, seen Dec 27 2026), tests the live site

Undo: npx wrangler rollback <the version id before> (ask Jacob first)
"""
import json, re, subprocess, sys, time, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "public"
REALLY = "--really" in sys.argv
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/140 Safari/537.36"}
bad = []


def run(cmd, need=True):
    r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, encoding="utf-8", errors="replace", shell=isinstance(cmd, str))
    if need and r.returncode:
        sys.exit(f"STOPPED at: {cmd}\n{(r.stdout + r.stderr)[-1500:]}")
    return (r.stdout + r.stderr).strip()


def check(ok, say):
    print(("ok    " if ok else "FIX   ") + say)
    if not ok: bad.append(say)


def get(url):
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=25) as r: return r.status, r.read(400000).decode("utf-8", "replace")
    except urllib.error.HTTPError as e: return e.code, ""


pages = sorted(PUB.glob("*.html"))
text = {p.name: p.read_text(encoding="utf-8") for p in pages}
name = re.search(r'^NAME\s*=\s*"([^"]+)"', (ROOT / "tools/brand.py").read_text(encoding="utf-8"), re.M)[1]
print(f"Studio name on the pages: {name}\n")
check(name in text["index.html"], "the home page carries the name")
check(not [n for n, t in text.items() if re.search(r"Khanna|\bKHS\b", t)], "no page names his employer")
check(not [n for n, t in text.items() if "assets/files/" in t], "no page links a resume")
check(not [n for n, t in text.items() if n.startswith("for-") and "noindex" not in t], "pages made for one employer stay out of Google")
check("for-" not in (PUB / "sitemap.xml").read_text(encoding="utf-8"), "and out of the sitemap")
big = [f"{f.name} {f.stat().st_size / 1e6:.1f} MB" for f in PUB.rglob("*") if f.is_file() and f.stat().st_size > 25e6]
check(not big, "no file over Cloudflare's 25 MB limit" + (f": {big}" if big else ""))
links = {(n, m) for n, t in text.items() for m in re.findall(r'(?:href|src)="(?!https?:|mailto:|#|data:|tel:)([^"?#]+)', t)}
gone = sorted({f"{n} -> {m}" for n, m in links if not any((PUB / (m.lstrip("/") + s)).is_file() for s in ("", ".html", "index.html")) and m != "/"})
check(not gone, "every local link and file exists" + (f": {gone[:6]}" if gone else ""))
run("git fetch origin")
before = run("git rev-parse origin/main")
check(run("git merge-base HEAD origin/main") == before, "nobody changed the live branch since this work started")
who = run("npx --yes wrangler whoami", need=False)
check("logged in" in who.lower() or "Account Name" in who, "Cloudflare is signed in on this PC")
cfg = ROOT / "wrangler.jsonc"
print(f"      lead database: {'not made yet, made by --really' if 'FILL-AT-GO-LIVE' in cfg.read_text(encoding='utf-8') else 'ready'}")
print(f"      live now (before): {before[:9]}")
if bad: sys.exit(f"\n{len(bad)} to fix. Nothing was changed.")
if not REALLY: sys.exit("\nAll checks pass. Nothing was changed. On his 'go live': python tools/go_live.py --really")

if "FILL-AT-GO-LIVE" in cfg.read_text(encoding="utf-8"):
    out = run("npx --yes wrangler d1 create portfolio-leads")
    uid = re.search(r"[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}", out)
    if not uid: sys.exit("STOPPED: no database id in:\n" + out[-800:])
    cfg.write_text(cfg.read_text(encoding="utf-8").replace("FILL-AT-GO-LIVE", uid[0]), encoding="utf-8")
print(run("npx --yes wrangler d1 migrations apply portfolio-leads --remote")[-400:])
run(["git", "add", "-A"])
run(["git", "commit", "-m", f"New site: {name}. Showreel, design page, contact form\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"])
run("git push origin HEAD:main")
print("Pushed. Deploying...")
print(run("npx --yes wrangler deploy")[-300:])
want = re.search(r"<title>(.*?)</title>", text["index.html"])[1]          # the exact new title: the old page carried his name too
for _ in range(12):
    if want in get("https://jacobgonzales.tv/")[1]: break
    time.sleep(10)
else: sys.exit("The live page does not show the new title after 2 minutes.")
for path in ("", "work", "services", "design", "about", "contact", "for-bolt-farm", "assets/video/showreel.mp4"):
    print(get(f"https://jacobgonzales.tv/{path}")[0], path or "home")
print("\nLIVE. Now: send one test lead through /contact, check it with tools/lead_watch.py, then schedule lead_watch.py.")
