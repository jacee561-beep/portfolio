"""Writes every page of the site from public/assets/{site-config,manifest,photos-manifest,studio}.js.

Run from the repo root after changing studio.js, the copy below, or prices:

    python tools/build_pages.py

It (re)writes: index, work, services, about, contact, clients, podcasts, photography,
404, case-<slug>.html, the redirect stubs for retired case pages, and sitemap.xml.
The site still has no build step: the written HTML files are committed and served
as they are.

Design (Dec 14, 2026 redesign, Jacob: "the site looks like it was made by AI"):
plain, first person, one person's site. Newsreader (serif) for headings, Public Sans
for text, one accent colour, warm paper background. No film-UI decoration.
Never reintroduce: custom cursor, RGB-split glitch, preloader, hero reel rotation,
headline reveal animation, orange accent, timecode / REC / SMPTE / clapper / credits.
"""
import html
import json
import re
import subprocess
from pathlib import Path

from design_cases import CASES as DESIGN_CASES
import brand

ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "public"
V = "62"  # cache version for css/js; bump on any css/js edit
BASE = "https://jacobgonzales.tv"

D = json.loads(subprocess.run(["node", str(ROOT / "tools" / "dump_data.js")],
                              capture_output=True, text=True, encoding="utf-8", check=True).stdout)
SITE = D["SITE"]
REELS = D["REELS"]          # hidden pieces are already removed by dump_data.js
BY_ID = {r["id"]: r for r in REELS}
BRAND = brand.NAME          # the studio name lives in tools/brand.py
OWN_NAME = BRAND == "Jacob Gonzales"      # trading under his own name: don't say it twice
COUNT = sum(1 for r in REELS if r["id"] != "showreel")
EMAIL = SITE.get("email") or ""
INSTA = SITE.get("instagram") or ""
# No resume file on the site: it names his employer, and the site never does. He attaches it to each application.
e = lambda s: html.escape(str(s if s is not None else ""), quote=True)

NOT_CLIENTS = {"Self-Directed", "Private Client", "Showreel"}
RETIRED_CASES = ["super-fit-champs", "the-unordinary-depot"]

for pid in D["FEATURED"] + [c["cover"] for c in D["CASES"]]:
    assert pid in BY_ID, f"{pid} is hidden or missing in manifest.js: pick a shown piece"


def dur_sec(d):
    t = 0
    for x in str(d or "0").split(":"):
        t = t * 60 + (int(x) if x.isdigit() else 0)
    return t


def runtime(secs):
    m = round(secs / 60)
    return f"about {m} minutes" if m > 1 else ("about a minute" if m == 1 else f"{secs} seconds")


def tall(r):
    return (r.get("h") or 0) > (r.get("w") or 0)


def poster(r, full=False):
    rid = r["id"]
    if rid.startswith("m-"):
        from urllib.parse import quote
        return f"https://media.jacobgonzales.tv/p/{quote(rid[2:])}.jpg"
    return f"assets/posters/{rid}.jpg?r=4" if full else f"assets/thumbs/{rid}.webp?r=4"


def img(r, full=False, lazy=True, alt=None):
    w, h = r.get("w") or 1920, r.get("h") or 1080
    return (f'<img src="{poster(r, full)}" data-poster="{e(r["id"])}" alt="{e(alt if alt is not None else r["title"])}" '
            f'width="{w}" height="{h}"{" loading=" + chr(34) + "lazy" + chr(34) if lazy else ""} decoding="async" />')


# ---------------------------------------------------------------- shell
FONTS = "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..800&display=swap"
FAVICON = ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E"
           "%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop stop-color='%23ffe600'/%3E%3Cstop offset='.35' stop-color='%23ff1f8f'/%3E"
           "%3Cstop offset='.7' stop-color='%232a1cff'/%3E%3Cstop offset='1' stop-color='%2300e0c0'/%3E%3C/linearGradient%3E%3C/defs%3E"
           "%3Ccircle cx='32' cy='32' r='30' fill='url(%23g)'/%3E%3C/svg%3E")

NAV = [("work.html", "Work", "work"), ("services.html", "Services", "services"),
       ("about.html", "About", "about"), ("contact.html", "Contact", "contact")]


def head(title, desc, path, extra="", robots=""):
    canon = BASE + path
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}" />{robots}
<meta property="og:title" content="{e(title)}" />
<meta property="og:description" content="{e(desc)}" />
<meta property="og:type" content="website" />
<meta property="og:url" content="{canon}" />
<meta property="og:image" content="{BASE}/assets/share.jpg?r=4" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="theme-color" content="#0a0a0b" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="{FONTS}" />
<link rel="stylesheet" href="/styles.css?v={V}" />
<link rel="stylesheet" href="/brand.css?v={V}" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png?r=4" />
<link rel="icon" href="{FAVICON}" />
<link rel="canonical" href="{canon}" />{extra}
</head>
<body>
"""


def header(active=None, only=None):
    """only: keep just these nav keys (the pages made for one employer don't need the price list)."""
    nav = [x for x in NAV if only is None or x[2] in only]
    cur = ' aria-current="page"'
    links = "\n".join(f'      <a href="{h}"{cur if k == active else ""}>{l}</a>' for h, l, k in nav)
    mlinks = "\n".join(f'        <a href="{h}"{cur if k == active else ""}>{l}</a>' for h, l, k in nav)
    return f"""<a class="skip" href="#main">Skip to content</a>
<header class="hdr">
  <div class="wrap hdr-in">
    <a class="brand" href="index.html" aria-label="{e(BRAND)}, home">{e(BRAND)}</a>
    <nav class="nav" aria-label="Main">
{links}
    </nav>
    <details class="menu">
      <summary>Menu</summary>
      <nav class="menu-panel" aria-label="Main">
{mlinks}
      </nav>
    </details>
  </div>
</header>
"""


def footer(short=False):
    """short: the pages made for one employer only link the work and who he is."""
    if short:
        return f"""
<footer class="ftr">
  <div class="wrap ftr-in">
    <div class="ftr-who">
      <p class="ftr-name">Jacob Gonzales</p>
      <p>Lake Worth, Florida</p>
      <p><a href="mailto:{e(EMAIL)}">{e(EMAIL)}</a></p>
    </div>
    <nav class="ftr-links" aria-label="Footer">
      <a href="work.html">Work</a>
      <a href="about.html">About</a>
    </nav>
  </div>
</footer>
"""
    return f"""
<footer class="ftr">
  <div class="wrap ftr-in">
    <div class="ftr-who">
      <p class="ftr-name">{e(BRAND)}</p>
      <p>{"" if OWN_NAME else "Jacob Gonzales, "}Lake Worth, Florida</p>
      <p><a href="mailto:{e(EMAIL)}">{e(EMAIL)}</a></p>
    </div>
    <nav class="ftr-links" aria-label="Footer">
      <a href="work.html">Work</a>
      <a href="clients.html">Clients</a>
      <a href="podcasts.html">Podcasts</a>
      <a href="photography.html">Photography</a>
      <a href="services.html">Services</a>
      <a href="about.html">About</a>
      <a href="contact.html">Contact</a>{f'{chr(10)}      <a href="{e(INSTA)}" target="_blank" rel="noopener">Instagram</a>' if INSTA else ""}
    </nav>
    <p class="ftr-small">&copy; <span data-year>2026</span> Jacob Gonzales</p>
  </div>
</footer>
"""


LIGHTBOX = """
<dialog class="lb" id="lb" aria-label="Viewer">
  <div class="lb-in">
    <button class="lb-x" id="lbX" type="button" aria-label="Close">Close</button>
    <div id="lbMedia"></div>
    <div class="lb-meta" id="lbMeta"></div>
  </div>
</dialog>
"""


def scripts(*names):
    return "\n".join(f'<script src="{n}?v={V}"></script>' for n in names) + "\n</body>\n</html>\n"


DATA = ["assets/site-config.js", "assets/manifest.js", "assets/photos-manifest.js", "assets/studio.js",
        "common.js", "shell.js"]


def page(path_name, content):
    (PUB / path_name).write_text(content, encoding="utf-8", newline="\n")
    print("wrote", path_name)


def clients_ranked():
    vol = {}
    for r in REELS:
        vol[r["client"]] = vol.get(r["client"], 0) + 1
    return sorted([c for c in vol if c not in NOT_CLIENTS], key=lambda c: (-vol[c], c)), vol


def name_list(names):
    names = list(names)
    return ", ".join(names[:-1]) + " and " + names[-1] if len(names) > 1 else "".join(names)


def watch_btn(r, cls, full=True, lazy=True):
    """A poster that plays the piece in the viewer when clicked."""
    return (f'<button type="button" class="{cls}" data-id="{e(r["id"])}" aria-label="Watch {e(r["title"])}, {e(r["client"])}">'
            f'<span class="media" data-ar="{r.get("w", 1920)}/{r.get("h", 1080)}">{img(r, full, lazy, alt="")}'
            f'<span class="play" aria-hidden="true"></span></span></button>')


def meta_line(r):
    bits = [r["client"]] + ([str(r["year"])] if r.get("year") else []) + ([r["dur"]] if r.get("dur") else [])
    return " · ".join(e(b) for b in bits)


# ---------------------------------------------------------------- HOME
def feature(r, size, first=False):
    return f"""      <article class="f f-{size}">
        {watch_btn(r, "f-media", full=size != "tall", lazy=not first)}
        <div class="f-cap">
          <p class="meta">{meta_line(r)}</p>
          <h3>{e(r['title'])}</h3>
          {f'<p>{e(r["blurb"])}</p>' if r.get("blurb") else ""}
        </div>
      </article>"""


def feature_rows(feats):
    # layout: a landscape piece runs full width when it stands alone, landscapes pair up,
    # verticals pair up beside their captions
    rows, i = [], 0
    while i < len(feats):
        r = feats[i]
        nxt = feats[i + 1] if i + 1 < len(feats) else None
        if tall(r) and nxt is not None and tall(nxt):
            rows.append([(r, "tall"), (nxt, "tall")]); i += 2
        elif not tall(r) and i in (0, len(feats) - 1):
            rows.append([(r, "wide")]); i += 1
        elif not tall(r) and nxt is not None and not tall(nxt):
            rows.append([(r, "half"), (nxt, "half")]); i += 2
        else:
            rows.append([(r, "tall" if tall(r) else "wide")]); i += 1
    return "\n".join(
        f'    <div class="f-row{" pair" if len(row) == 2 and all(tall(x) for x, _ in row) else ""}">\n' + "\n".join(feature(r, s, first=(n == 0 and k == 0)) for k, (r, s) in enumerate(row))
        + "\n    </div>" for n, row in enumerate(rows))


def build_home():
    feat_html = feature_rows([BY_ID[i] for i in D["FEATURED"]])

    designs = "\n".join(f'      <a href="design.html"><img src="{e(d["image"])}-dark.webp" alt="{e(d["title"])}{", practice design" if d.get("practice") else ""}" '
                        f'width="1440" height="810" loading="lazy" decoding="async" /></a>' for d in D["DESIGNS"] if d.get("home"))
    prices = "\n".join(f'      <li><a href="services.html#{e(x["id"])}"><span class="pl-name">{e(x["name"])}</span></a></li>' for x in D["SERVICES"])

    cases = "\n".join(f"""      <li>
        <a class="case-link" href="case-{c['slug']}.html">
          <span class="media" data-ar="16/9">{img(BY_ID[c['cover']], alt="")}</span>
          <span class="meta">{e(c['kicker'])}</span>
          <span class="case-title">{e(c['title'])}</span>
        </a>
      </li>""" for c in D["CASES"])
    cases = "\n".join(f"""      <li>
        <a class="case-link" href="case-{c['slug']}.html">
          <span class="media" data-ar="16/9"><img src="assets/design/{c['cover']}-small.webp" alt="" width="1000" height="563" loading="lazy" decoding="async" /></span>
          <span class="meta">{e(c['kicker'])}</span>
          <span class="case-title">{e(c['title'])}</span>
        </a>
      </li>""" for c in DESIGN_CASES if not c.get("practice")) + "\n" + cases

    ranked, vol = clients_ranked()
    skip = set(D["HOME_CLIENT_SKIP"])
    lead = [c for c in D["HOME_CLIENT_LEAD"] if c in ranked]      # the names people here know come first
    names = (lead + [c for c in ranked if c not in skip and c not in lead])[:12]

    ld = json.dumps({
        "@context": "https://schema.org", "@type": "ProfessionalService",
        "name": BRAND, "url": BASE + "/", "image": BASE + "/assets/share.jpg",
        "email": EMAIL,
        "areaServed": {"@type": "AdministrativeArea", "name": "Palm Beach County, Florida"},
        "address": {"@type": "PostalAddress", "addressLocality": "Lake Worth", "addressRegion": "FL",
                    "addressCountry": "US"},
        "sameAs": [INSTA] if INSTA else [],
        "founder": {"@type": "Person", "name": "Jacob Gonzales",
                    "jobTitle": "Video editor, graphic and motion designer"},
        "knowsAbout": [s["name"] for s in D["SERVICES"]],
    }, indent=2)
    extra = f'\n<script type="application/ld+json">\n{ld}\n</script>\n<script src="redirect.js?v={V}"></script>'
    body = f"""
<main id="main">

  <section class="hero wrap" aria-labelledby="markH">
    <h1 class="mark" id="markH">{brand.hero()}</h1>
    <div class="hero-facts">
      <p>{"" if OWN_NAME else "Jacob Gonzales. "}Video, design, websites and 3D.</p>
      <p class="dim">Lake Worth, Florida</p>
      <a class="btn" href="contact.html">Start a project</a>
    </div>
  </section>

  <section class="wrap" aria-label="Selected work">
    <div class="feat" id="feat">
{feat_html}
    </div>
    <p class="feat-more"><a class="btn btn-line" href="work.html">All {COUNT} pieces</a></p>
  </section>

  <section class="sec wrap" aria-labelledby="desH">
    <div class="sec-head">
      <h2 id="desH">Design and websites</h2>
      <a class="link" href="design.html">See the designs</a>
    </div>
    <div class="duo">
{designs}
    </div>
    <p class="meta">A new logo for Jiveh Aesthetics, and the store I run</p>
  </section>

  <section class="sec wrap" aria-labelledby="offerH">
    <div class="sec-head">
      <h2 id="offerH">Services</h2>
      <a class="link" href="services.html">What each one includes</a>
    </div>
    <ul class="price-list">
{prices}
    </ul>
  </section>

  <section class="sec wrap" aria-labelledby="caseH">
    <div class="sec-head">
      <h2 id="caseH">Case studies</h2>
    </div>
    <ul class="cases">
{cases}
    </ul>
  </section>

  <section class="sec wrap offer" aria-labelledby="cliH">
    <h2 id="cliH">Clients</h2>
    <div class="offer-body">
      <p class="clients-line">I&rsquo;ve edited and animated for {e(name_list(names))}, among others.</p>
      <p><a class="link" href="clients.html">Every client and what I made for them</a></p>
    </div>
  </section>

  <section class="sec wrap ask" aria-labelledby="askH">
    <h2 id="askH">Have something that needs editing?</h2>
    <p>Tell me what it is, where it will run and when you need it. You get a written quote before any work starts.</p>
    <p><a class="big-mail" href="mailto:{e(EMAIL)}">{e(EMAIL)}</a></p>
    <p><a class="link" href="contact.html">Or fill in a short form</a></p>
  </section>

</main>
"""
    page("index.html",
         head(f"{BRAND}: video, design, motion and 3D in Lake Worth, Florida",
              "I'm Jacob Gonzales, a video editor and motion designer in Lake Worth, Palm Beach County, FL. "
              "Event films, podcast clips, brand stories, logo animation and 3D animation.", "/", extra)
         + header() + body + footer() + LIGHTBOX + scripts(*DATA, "home.js"))


# ---------------------------------------------------------------- WORK
def build_work():
    body = f"""
<main id="main">
  <section class="wrap page-head">
    <h1>Work</h1>
    <p class="lede">Every finished piece I can show, {COUNT} in all. Pick a kind of work to narrow it down, or search by client.</p>
    <div class="work-bar">
      <div class="chips" id="filters" role="group" aria-label="Filter by kind of work"></div>
      <div class="work-tools">
        <label class="sr-only" for="workSearch">Search work by client or title</label>
        <input class="idx-search" id="workSearch" type="search" placeholder="Search by client or title" autocomplete="off" />
        <span class="idx-count" id="workCount" aria-live="polite"></span>
      </div>
    </div>
    <p class="work-client" id="clientNote" hidden></p>
  </section>

  <section class="wrap sec-tight" aria-label="Pieces">
    <div id="workGrid"></div>
    <div class="more-wrap" id="moreWrap" hidden>
      <button class="more-btn" id="moreBtn" type="button">Load more</button>
    </div>
    <p class="work-also">Also by group:
      <a class="link" href="clients.html">by client</a>
      <a class="link" href="podcasts.html">podcasts by show</a>
      <a class="link" href="photography.html">photography</a>
    </p>
  </section>
</main>
"""
    page("work.html",
         head(f"Work | {BRAND}",
              "Every finished piece by Jacob Gonzales: social reels, video editing, motion graphics, logo animation, "
              "3D, podcasts and nonprofit event films.", "/work")
         + header("work") + body + footer() + LIGHTBOX + scripts(*DATA, "work.js"))


# ---------------------------------------------------------------- SERVICES
def build_services():
    blocks = []
    for s in D["SERVICES"]:
        r = BY_ID.get(s.get("example") or "")
        count = sum(1 for x in REELS if x["id"] != "showreel" and s.get("filter") in x["tags"])
        more = (f'<a class="link" href="work.html?s={e(s["filter"])}">See {count} examples</a>' if count
                else f'<a class="link" href="{e(s["page"])}">{"See the sites" if s["id"] == "web" else "See the designs"}</a>' if s.get("page") else "")
        ex = ""
        if s.get("image"):
            ex = f"""
        <figure class="svc-ex">
          <a href="{e(s['page'])}"><img src="{e(s['image'])}-small.webp" alt="{e(s['caption'])}" width="1000" height="563" loading="lazy" decoding="async" /></a>
          <figcaption>{e(s['caption'])}</figcaption>
        </figure>"""
        if r:
            ex = f"""
        <figure class="svc-ex">
          {watch_btn(r, "svc-ex-card", full=False)}
          <figcaption>{e(r['client'])}, {e(r['title'])}</figcaption>
        </figure>"""
        blocks.append(f"""
    <section class="svc" id="{e(s['id'])}" aria-labelledby="svc-{e(s['id'])}">
      <div class="svc-text">
        <h2 id="svc-{e(s['id'])}">{e(s['name'])}</h2>
        <p>{e(s['line'])}</p>
        {f'<p class="svc-from">{e(s["from"])}</p>' if D["SHOW_PRICES"] and s.get("from") else ""}
        <p class="svc-links">{more}
          <a class="link" href="contact.html?service={e(s['id'])}">Ask about this</a></p>
      </div>{ex}
    </section>""")
    body = f"""
<main id="main">
  <section class="wrap page-head">
    <h1>Services</h1>
    <p class="lede">Five things, for businesses, nonprofits and agencies. You send the footage, logo or 3D file; I edit, animate or build it and send back final files sized for every place you post.{" Prices are starting points: every project gets a written quote first." if D["SHOW_PRICES"] else ""}</p>
  </section>

  <div class="wrap svc-list">{''.join(blocks)}
  </div>

  <section class="wrap sec narrow" aria-labelledby="howH">
    <h2 id="howH">How it works</h2>
    <p>Email me what you need, where it will run and when. I reply with a written quote and a date. Half the fee starts the work and the rest is due on delivery. You get a first cut, two rounds of changes, then the final files.</p>
    <h2 id="studios">For agencies and studios</h2>
    <p>I take overflow editing, motion and design on contract, by the hour or by the piece. I work in Premiere Pro, After Effects, DaVinci Resolve and Blender, inside your project files and naming, and under your name if you want it that way. Free most weekday afternoons and evenings, Eastern.</p>
    <p>Resume on request: <a class="link" href="mailto:{e(EMAIL)}">{e(EMAIL)}</a></p>
    <p><a class="btn" href="contact.html">Start a project</a></p>
  </section>
</main>
"""
    page("services.html",
         head(f"Services | {BRAND}",
              "Video editing and social reels, motion graphics, logo and graphic design, websites and 3D animation, "
              "with starting prices. Jacob Gonzales, Lake Worth FL.", "/services")
         + header("services") + body + footer() + LIGHTBOX + scripts(*DATA, "services.js"))


# ---------------------------------------------------------------- DESIGN
def design_figs(designs):
    return "\n".join(f"""
    <figure class="design">
      <a href="{e('case-' + d['case'] + '.html' if d.get('case') else d['image'] + '.webp')}"><picture><source media="(max-width: 759px)" srcset="{e(d['image'])}-dark.webp" /><img src="{e(d['image'])}.webp" alt="{e(d['title'])}" width="2400" height="1350"{'' if i == 0 else ' loading="lazy"'} decoding="async" /></picture></a>
      <figcaption><strong>{e(d['title'])}{" (practice)" if d.get("practice") else ""}</strong> {e(d['text'])}{f' <a class="link" href="{e(d["url"])}">{"Open the site" if d.get("practice") else "Visit the site"}</a>' if d.get("url") else ""}{f' <a class="link" href="case-{e(d["case"])}.html">Read the case study</a>' if d.get("case") else ""}</figcaption>
    </figure>""" for i, d in enumerate(designs))


def build_design():
    logos = design_figs([d for d in D["DESIGNS"] if not d.get("web") and not d.get("practice")])
    sites = design_figs([d for d in D["DESIGNS"] if d.get("web")])
    practice = design_figs([d for d in D["DESIGNS"] if d.get("practice") and not d.get("medical")])
    medical = design_figs([d for d in D["DESIGNS"] if d.get("medical")])
    body = f"""
<main id="main">
  <section class="wrap page-head">
    <h1>Design and websites</h1>
    <p class="lede">Logos, signs, print pieces, websites and vehicle wraps. Open any one to see how it was made.</p>
    <p class="actions"><a class="btn" href="contact.html?service=design">Ask about a design</a> <a class="link" href="services.html#design">Prices</a></p>
  </section>
  <div class="wrap design-list">{logos}
  </div>
  <section aria-labelledby="websites">
    <div class="wrap"><h2 id="websites">Websites</h2></div>
    <div class="wrap design-list">{sites}
    </div>
  </section>
  <section aria-labelledby="medical">
    <div class="wrap"><h2 id="medical">Medical &amp; Dental Visuals (Speculative Concepts)</h2></div>
    <div class="wrap design-list">{medical}
    </div>
  </section>
  <section aria-labelledby="practice">
    <div class="wrap"><h2 id="practice">Practice brands</h2><p class="lede">Made-up companies, designed all the way through: vehicle, working website and paper.</p></div>
    <div class="wrap design-list">{practice}
    </div>
  </section>
</main>
"""
    page("design.html",
         head(f"Design and websites | {BRAND}",
              "Logo, sign, print, website and vehicle wrap design by Jacob Gonzales in Lake Worth, Palm Beach County, FL.", "/design")
         + header() + body + footer() + LIGHTBOX + scripts(*DATA))


# ---------------------------------------------------------------- PICKS
def build_picks():
    """One unlisted page per job application: only the pieces that fit that company. Choices live in tools/picks.json."""
    picks = json.loads((ROOT / "tools" / "picks.json").read_text(encoding="utf-8"))
    for slug, x in picks.items():
        figs = design_figs([d for d in D["DESIGNS"] if d["image"].split("/")[-1] in x.get("designs", [])])
        figs = f'\n  <div class="wrap design-list">{figs}\n  </div>' if figs else ""
        body = f"""
<main id="main">
  <section class="wrap page-head">
    <h1>Picked for {e(x['name'])}</h1>
    <p class="who">Jacob Gonzales, {e(x.get('role', 'video editor and motion designer'))}. Lake Worth, Florida.</p>
    <p class="lede">{e(x['line'])}</p>
    <p class="actions"><a class="btn" href="mailto:{e(EMAIL)}">Email me</a> <span>{e(EMAIL)}</span> <a class="link" href="work.html">More work</a></p>
  </section>{figs}
  <section class="wrap feat" id="feat" aria-label="Pieces picked for {e(x['name'])}">
{feature_rows([BY_ID[i] for i in x['ids']])}
  </section>
</main>
"""
        page(f"for-{slug}.html",
             head(f"Picked for {x['name']} | {BRAND}", x["line"], f"/for-{slug}", robots='\n<meta name="robots" content="noindex" />')
             + header(only=("work", "about")) + body + footer(short=True) + LIGHTBOX + scripts(*DATA, "home.js"))


# ---------------------------------------------------------------- ABOUT
def build_about():
    f = SITE.get("facts") or {}
    rows = [("Based", f.get("based")), ("Works", f.get("worksAs")), ("Edit", f.get("edit")),
            ("3D", f.get("threeD")), ("Delivers", f.get("delivers"))]
    facts = "\n".join(f"        <div><dt>{k}</dt><dd>{e(v)}</dd></div>" for k, v in rows if v)
    ranked, _ = clients_ranked()
    body = f"""
<main id="main">
  <section class="wrap about">
    <div class="about-text">
      <h1>About</h1>
      <p class="lede">I&rsquo;m Jacob Gonzales. I edit video, animate and design{"" if OWN_NAME else ", and run " + BRAND}{" in Lake Worth, Palm Beach County" if OWN_NAME else " from Lake Worth in Palm Beach County"}, Florida.</p>
      <p>Most of my work is editing. I turn long podcast episodes into short vertical clips, cut event and fundraiser films for nonprofits, and put together brand stories, testimonials and campaign spots for companies. Alongside that I animate logos, show intros and lower thirds in After Effects, and build 3D animation in Blender. I also design logos, signs, print pieces and vehicle wraps.</p>
      <p>I work on my own, so the person you email is the person who edits your video. You send the footage by link, I send a first cut, and we go from there.</p>
      <p>I&rsquo;ve made work for NRG Podcast, the Literacy Coalition of Palm Beach County, Sojourners, Sparked, CEO Discovery and {len(ranked) - 5} other clients and shows. <a class="link" href="clients.html">See them all</a>.</p>
      <p class="actions"><a class="btn" href="contact.html">Start a project</a> <a class="link" href="work.html">See the work</a></p>
    </div>
    <dl class="facts">
{facts}
    </dl>
  </section>
</main>
"""
    page("about.html",
         head(f"About | {BRAND}",
              "Jacob Gonzales: video editor, graphic and motion designer in Lake Worth, Palm Beach County, FL. "
              "The person you email is the person who edits your video.", "/about")
         + header("about") + body + footer() + LIGHTBOX + scripts(*DATA))


# ---------------------------------------------------------------- CONTACT
def build_contact():
    opts = "\n".join(f'            <option value="{e(s["id"])}">{e(s["name"])}</option>' for s in D["SERVICES"])
    body = f"""
<main id="main">
  <section class="wrap contact">
    <div class="contact-text">
      <h1>Contact</h1>
      <p class="lede">Email me with what you need, where it will run and when you need it. You get a written quote before any work starts.</p>
      <p><a class="big-mail" href="mailto:{e(EMAIL)}">{e(EMAIL)}</a></p>
      <p><a class="link" id="telPlain" href="#" hidden></a></p>
      <p id="replyTime" hidden></p>
      <p class="dim">Lake Worth, Palm Beach County, Florida. Footage and files come by link, so you don&rsquo;t need to be nearby.</p>
    </div>
    <form class="brief" id="brief" aria-labelledby="briefH">
      <h2 id="briefH">Or fill this in</h2>
      <p class="dim">It comes straight to me. I reply by email.</p>
      <label for="bWhat">What do you need?</label>
      <select id="bWhat">
{opts}
            <option value="web">A website</option>
            <option value="other" selected>Not sure yet</option>
      </select>
      <label for="bWhen">When?</label>
      <select id="bWhen">
        <option>This month</option>
        <option>In the next 1&ndash;2 months</option>
        <option selected>Just planning</option>
      </select>
      <label for="bBudget">Budget</label>
      <select id="bBudget">
        <option>Under $500</option>
        <option>$500&ndash;1,000</option>
        <option>$1,000&ndash;2,000</option>
        <option>$2,000&ndash;5,000</option>
        <option>Over $5,000</option>
        <option selected>Not sure</option>
      </select>
      <label for="bName">Your name and business</label>
      <input id="bName" type="text" autocomplete="name" maxlength="120" required />
      <label for="bEmail">Your email</label>
      <input id="bEmail" type="email" autocomplete="email" maxlength="160" required />
      <label for="bMsg">What are you making?</label>
      <textarea id="bMsg" rows="4" maxlength="3000"></textarea>
      <div hidden><label for="bSite">Leave this empty</label><input id="bSite" type="text" tabindex="-1" autocomplete="off" /></div>
      <p><button class="btn" id="briefSend" type="submit">Send</button></p>
      <p id="briefNote" role="status"></p>
    </form>
  </section>
</main>
"""
    page("contact.html",
         head(f"Contact | {BRAND}",
              "Email Jacob Gonzales about video editing, social reels, logo and graphic design, motion graphics or 3D animation. "
              "Lake Worth, Palm Beach County, FL.", "/contact")
         + header("contact") + body + footer()
         + scripts("assets/site-config.js", "assets/studio.js", "common.js", "shell.js", "contact.js"))


# ---------------------------------------------------------------- CASES
# Words for each case page. State only what the manifest shows: titles, counts,
# runtimes, formats, roles. No outcomes, numbers or quotes that were not collected.
CASE_COPY = {
    "hona-awards": {
        "intro": "Films for HONA, the HatsOff Nonprofit Awards: a recap of the 2026 awards night and short films "
                 "for its nominees, winners and a sponsor.",
        "work": "Video editing, event film",
        "brief": "An awards night for nonprofits runs on short films: one for each nominee and winner, a moment for "
                 "the sponsors, and a recap people can share once the night is over. Each film had to stand on its "
                 "own and still sit with the others as one set.",
        "did": ["Edited the recap film of the 2026 night.",
                "Edited the nominee, winner and sponsor films, one per organization.",
                "Cut a vertical recap reel for social."],
        "groups": [("recap films", r"recap"), ("nominee films", r"nominee|initiative"),
                   ("winner films", r"winner"), ("sponsor films", r"sponsor")],
    },
    "sparked": {
        "intro": "A run of short campaign videos for Sparked, a longer brand story, and the motion graphics that open "
                 "and close them.",
        "work": "Video editing, logo animation, motion graphics",
        "brief": "Sparked needed several short campaign videos, each built around one message (how it works, school "
                 "leaders, parents, a thank-you), plus a longer brand story, with an animated logo and outro tying "
                 "the set together.",
        "did": ["Animated the Sparked logo reveal and the campaign outro.",
                "Edited the campaign spots, from about 30 seconds to just over a minute.",
                "Edited the brand story, just under three minutes."],
        "groups": [("campaign spots", r"campaign spot|for parents|reel 1"), ("brand story", r"brand story"),
                   ("logo and outro animations", r"logo|outro")],
    },
    "nrg-podcast": {
        "intro": "Short vertical clips cut from long episodes of The NRG Podcast, plus the show&rsquo;s animated intro.",
        "work": "Social reels, podcast editing, motion graphics",
        "brief": "Long, multi-camera conversations (one episode runs 1 hour 48 minutes) had to become short clips "
                 "that work on a phone: one story each, captions on, and the person talking always in frame.",
        "did": ["Picked the moments and cut each one into its own clip, most of them under a minute.",
                "Reframed the multi-camera footage to vertical, following whoever is speaking.",
                "Added animated captions and punch-in zooms timed to the speaker.",
                "Animated the podcast&rsquo;s intro."],
        "groups": [("vertical clips", r"reel|highlight|clip|swimming|radio|wherever"),
                   ("intro animation", r"intro"), ("episode excerpt", r"episode")],
    },
    "travel-hacker-teddy": {
        "intro": "A small motion kit for Travel Hacker Teddy: logo and brand intros, a 3D plane intro, and card "
                 "reveals for social reels.",
        "work": "Logo animation, 3D, motion graphics",
        "brief": "A set of short animations the brand can put in front of its videos and drop into its reels: "
                 "each a few seconds long, all in the same look.",
        "did": ["Animated the logo intro and the brand intro.",
                "Built the 3D plane intro.",
                "Made two card-reveal animations for vertical reels."],
        "groups": [("logo and brand intros", r"logo|brand intro"), ("3D intro", r"3d"),
                   ("card reveals", r"card")],
    },
}


def case_pieces(c):
    return [r for r in REELS if r["client"] in c["clients"]]


def build_cases():
    cases = D["CASES"]
    for i, c in enumerate(cases):
        pieces = case_pieces(c)
        copy = CASE_COPY[c["slug"]]
        secs = sum(dur_sec(r.get("dur")) for r in pieces)
        photos = [p for p in D["PHOTOS"] if p["client"] in c["clients"]]
        v = sum(1 for r in pieces if tall(r))
        fmt = name_list([x for x in [f"{len(pieces) - v} landscape" if len(pieces) - v else "",
                                     f"{v} vertical" if v else ""] if x])
        years = sorted({str(r["year"]) for r in pieces if r.get("year")})
        made, used = [], set()
        for label, rx in copy["groups"]:
            hits = [r for r in pieces if r["id"] not in used and re.search(rx, r["title"], re.I)]
            if hits:
                used.update(r["id"] for r in hits)
                lab = label if len(hits) > 1 else re.sub(r"s$", "", label.replace("films", "film")
                                                         .replace("spots", "spot").replace("clips", "clip")
                                                         .replace("reveals", "reveal").replace("intros", "intro")
                                                         .replace("animations", "animation"))
                made.append(f"<li><b>{len(hits)}</b> {e(lab)}</li>")
        rest = [r for r in pieces if r["id"] not in used]
        if rest:
            made.append(f"<li><b>{len(rest)}</b> other {'piece' if len(rest) == 1 else 'pieces'}</li>")
        if photos:
            made.append(f"<li><b>{len(photos)}</b> brand photos</li>")
        glance = [("Client", c["clients"][0]), ("Work", copy["work"]),
                  ("Delivered", f"{len(pieces)} videos" + (f", {len(photos)} photos" if photos else "")),
                  ("Formats", fmt), ("Running time", f"{runtime(secs)} in all")]
        if years:
            glance.append(("Year", name_list(years)))
        glance_html = "\n".join(f"          <div><dt>{k}</dt><dd>{e(val)}</dd></div>" for k, val in glance)
        photo_html = ""
        if photos:
            photo_html = (f'\n    <h2 class="case-h2">Photos</h2>\n    <div class="case-photos" id="casePhotos" '
                          f'data-clients="{e("|".join(c["clients"]))}"></div>')
        nxt = cases[(i + 1) % len(cases)]
        body = f"""
<main id="main">
  <article class="wrap case">
    <p class="back"><a class="link" href="work.html">&larr; All work</a></p>
    <header class="case-head">
      <p class="meta">Case study &middot; {e(c['kicker'])}</p>
      <h1>{e(c['title'])}</h1>
      <p class="lede">{copy['intro']}</p>
    </header>
    <div class="case-cover" id="caseCover" data-id="{e(c['cover'])}">{watch_btn(BY_ID[c['cover']], "case-cover-btn", full=True, lazy=False)}</div>
    <div class="case-body">
      <aside class="glance" aria-labelledby="glH">
        <h2 id="glH">At a glance</h2>
        <dl>
{glance_html}
        </dl>
      </aside>
      <div class="case-text">
        <h2>The brief</h2>
        <p>{copy['brief']}</p>
        <h2>What I did</h2>
        <ul class="did">
{chr(10).join(f'          <li>{x}</li>' for x in copy['did'])}
        </ul>
        <h2>What was delivered</h2>
        <ul class="made">
          {''.join(made)}
        </ul>
        <p class="dim">{len(pieces)} finished pieces, {e(runtime(secs))} of video in all ({e(fmt)}). All of them are below.</p>
      </div>
    </div>
    <h2 class="case-h2">Every piece</h2>
    <div id="caseGrid" data-clients="{e('|'.join(c['clients']))}"></div>{photo_html}
    <div class="case-next">
      <a class="btn" href="contact.html">Start a project like this</a>
      <a class="link" href="case-{nxt['slug']}.html">Next case study: {e(nxt['title'])} &rarr;</a>
    </div>
  </article>
</main>
"""
        page(f"case-{c['slug']}.html",
             head(f"{c['title']}: case study | {BRAND}",
                  f"{c['title']}: {c['kicker'].lower()}. {len(pieces)} finished pieces by Jacob Gonzales.",
                  f"/case-{c['slug']}")
             + header("work") + body + footer() + LIGHTBOX + scripts(*DATA, "case.js"))


def build_design_cases():
    """Case pages for design, product and web work. Words and pictures: tools/design_cases.py."""
    def pic(name, alt, cls="", lazy=True):
        from PIL import Image
        w, h = Image.open(PUB / "assets/design" / f"{name}.webp").size
        return (f'<img class="{cls}" src="assets/design/{name}.webp" srcset="assets/design/{name}-dark.webp 1440w, assets/design/{name}.webp {w}w" sizes="(max-width: 1480px) 100vw, 1384px" '
                f'alt="{e(alt)}" width="{w}" height="{h}"{" loading=" + chr(34) + "lazy" + chr(34) if lazy else ""} decoding="async" />')
    n = len(DESIGN_CASES)
    for i, c in enumerate(DESIGN_CASES):
        out = []
        for b in c["blocks"]:
            k = b[0]
            if k == "full":
                out.append(f'    <figure class="dc-full">{pic(b[1], b[2])}</figure>')
            elif k == "duo":
                out.append(f'    <div class="dc-duo">{pic(b[1], b[2])}{pic(b[3], b[4])}</div>')
            elif k == "text":
                out.append(f'    <div class="dc-text"><h2>{e(b[1])}</h2>' + "".join(f"<p>{e(x)}</p>" for x in b[2:]) + "</div>")
            elif k == "link":
                out.append(f'    <p class="dc-link"><a class="btn btn-line" href="{e(b[2])}">{e(b[1])}</a></p>')
            elif k == "film":
                sq = ' dc-sq' if b[2] <= b[3] else ''
                out.append(f'    <figure class="dc-full{sq}"><video controls playsinline loop muted preload="none" poster="assets/posters/{b[1]}.jpg" width="{b[2]}" height="{b[3]}" aria-label="{e(b[4])}"><source src="assets/video/{b[1]}.mp4" type="video/mp4" /></video><figcaption>{e(b[5])}</figcaption></figure>')
            elif k == "video":
                r = BY_ID[b[1]]
                out.append(f'    <figure class="dc-full"><video controls playsinline preload="none" poster="assets/posters/{b[1]}.jpg" width="{r["w"]}" height="{r["h"]}" aria-label="{e(b[2])}"><source src="assets/video/{b[1]}.mp4" type="video/mp4" /></video><figcaption>{e(b[3])}</figcaption></figure>')
        glance = "\n".join(f"          <div><dt>{e(a)}</dt><dd>{e(v)}</dd></div>" for a, v in c["glance"])
        nxt = DESIGN_CASES[(i + 1) % n]
        body = f"""
<main id="main">
  <article class="wrap case dc">
    <p class="back"><a class="link" href="design.html">&larr; Design and websites</a></p>
    <header class="case-head">
      <p class="meta">{e(c['kicker'])}</p>
      <h1>{e(c['title'])}</h1>
      <p class="lede">{e(c['intro'])}</p>
    </header>
    <figure class="dc-full">{pic(c['cover'], c['title'], lazy=False)}</figure>
    <aside class="glance dc-glance" aria-label="At a glance">
        <dl>
{glance}
        </dl>
    </aside>
{chr(10).join(out)}
    <div class="case-next">
      <a class="btn" href="contact.html?service=design">Start a project like this</a>
      <a class="link" href="case-{nxt['slug']}.html">Next: {e(nxt['title'])} &rarr;</a>
    </div>
  </article>
</main>
"""
        page(f"case-{c['slug']}.html",
             head(f"{c['title']} | {BRAND}", f"{c['title']}. {c['kicker']}. By Jacob Gonzales.", f"/case-{c['slug']}")
             + header() + body + footer() + LIGHTBOX + scripts(*DATA))


def build_retired():
    """Case pages that were removed still answer, and send the visitor to /work."""
    for slug in RETIRED_CASES:
        page(f"case-{slug}.html", f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="robots" content="noindex" />
<meta http-equiv="refresh" content="0; url=/work" />
<link rel="canonical" href="{BASE}/work" />
<title>Moved | {BRAND}</title>
</head>
<body>
<p>This page has moved. <a href="/work">See the work</a>.</p>
</body>
</html>
""")


# ---------------------------------------------------------------- GROUP PAGES (clients, podcasts, photos)
def group_page(name, active, title, h1, lede, desc, path, script_list):
    body = f"""
<main id="main">
  <section class="wrap page-head">
    <p class="back"><a class="link" href="work.html">&larr; All work</a></p>
    <h1>{h1}</h1>
    <p class="lede">{lede}</p>
    <p class="dim" id="count"></p>
    <nav class="chips jump" id="jump" aria-label="Jump to a group"></nav>
  </section>
  <section class="wrap sec-tight">
    <div id="groups"></div>
  </section>
</main>
"""
    page(name, head(title, desc, path) + header(active) + body + footer() + LIGHTBOX + scripts(*script_list))


def build_groups():
    group_page("clients.html", None, f"Clients | {BRAND}", "Clients",
               "Each client with the pieces I made for them.",
               f"Every client of {BRAND}, with the pieces made for each: formats, running time and kinds of work.",
               "/clients", ["assets/site-config.js", "assets/manifest.js", "common.js", "shell.js", "clients.js"])
    group_page("podcasts.html", None, f"Podcasts | {BRAND}", "Podcasts",
               "Clips and episodes I&rsquo;ve edited, grouped by show.",
               "Podcast clips and episode edits by Jacob Gonzales, grouped by show.",
               "/podcasts", ["assets/site-config.js", "assets/manifest.js", "common.js", "shell.js", "podcasts.js"])
    group_page("photography.html", None, f"Photography | {BRAND}", "Photography",
               "Headshots and portraits, grouped by session.",
               "Headshot and portrait photography by Jacob Gonzales, grouped by session.",
               "/photography", ["assets/photos-manifest.js", "common.js", "shell.js", "photos.js"])


def build_404():
    body = """
<main id="main">
  <section class="wrap page-head nf">
    <h1>That page isn&rsquo;t here.</h1>
    <p class="lede">It may have moved when the site was rebuilt. The work is all still here.</p>
    <p class="actions"><a class="btn" href="/">Home</a> <a class="link" href="/work">All work</a> <a class="link" href="/contact">Contact</a></p>
  </section>
</main>
"""
    s = head(f"Page not found | {BRAND}", "Page not found.", "/404",
             robots='\n<meta name="robots" content="noindex" />')
    # 404 is served at any path: make every link absolute
    hdr = header().replace('href="', 'href="/').replace('href="/#', 'href="#')
    ftr = footer().replace('href="', 'href="/').replace('href="/mailto:', 'href="mailto:').replace('href="/https', 'href="https')
    page("404.html", s + hdr + body + ftr + f'<script src="/common.js?v={V}"></script>\n<script src="/shell.js?v={V}"></script>\n</body>\n</html>\n')


def build_sitemap():
    urls = [("/", "1.0"), ("/work", "0.9"), ("/services", "0.8"), ("/design", "0.8")] + \
           [(f"/case-{c['slug']}", "0.8") for c in DESIGN_CASES + D["CASES"]] + \
           [("/about", "0.7"), ("/contact", "0.7"), ("/clients", "0.6"), ("/podcasts", "0.6"), ("/photography", "0.6")]
    xml = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    xml += [f"  <url><loc>{BASE}{u}</loc><priority>{p}</priority></url>" for u, p in urls]
    xml.append("</urlset>")
    (PUB / "sitemap.xml").write_text("\n".join(xml) + "\n", encoding="utf-8", newline="\n")
    print("wrote sitemap.xml")


if __name__ == "__main__":
    build_home()
    build_work()
    build_services()
    build_design()
    build_picks()
    build_about()
    build_contact()
    build_cases()
    build_design_cases()
    build_retired()
    build_groups()
    build_404()
    build_sitemap()
