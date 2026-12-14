"""Writes the site's pages from public/assets/{site-config,manifest,photos-manifest,studio}.js.

Run from the repo root after changing studio.js, services, case studies or prices:

    python tools/build_pages.py

It (re)writes: index.html, work.html, services.html, about.html, contact.html,
case-<slug>.html, sitemap.xml, and swaps the shared header/footer into
clients.html, podcasts.html, photography.html and 404.html.
The site still has no build step: the written HTML files are committed and
served as they are. This script only saves hand-copying the header/footer.
"""
import html
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "public"
V = "40"  # cache version for css/js; bump on any css/js edit
BASE = "https://jacobgonzales.tv"

D = json.loads(subprocess.run(["node", str(ROOT / "tools" / "dump_data.js")],
                              capture_output=True, text=True, encoding="utf-8", check=True).stdout)
SITE = D["SITE"]
REELS = D["REELS"]
BY_ID = {r["id"]: r for r in REELS}
e = lambda s: html.escape(str(s if s is not None else ""), quote=True)

NOT_CLIENTS = {"Self-Directed", "Khanna House Studios", "Private Client", "The Unordinary Depot"}


def dur_sec(d):
    t = 0
    for x in str(d or "0").split(":"):
        t = t * 60 + (int(x) if x.isdigit() else 0)
    return t


def runtime(secs):
    m = round(secs / 60)
    return f"{m} min" if m >= 1 else f"{secs} s"


# ---------------------------------------------------------------- shell
MARK = ('<svg class="mark" viewBox="0 0 600 330" width="34" height="19" aria-hidden="true" focusable="false">'
        '<path fill="currentColor" transform="matrix(2.33333 0 -0.338333 2.33333 48 25)" '
        'd="M32 2L103 2L103 70C103 103 84 120 51 120C20 120 0 102 0 72L35 72C35 84 41 90 52 90C62 90 68 84 68 71L68 32L16 32L32 2Z"/>'
        '<path fill="currentColor" transform="matrix(2.33333 0 -0.338333 2.33333 48 25)" '
        'd="M228 43L192 43C188 35 181 30 170 30C151 30 143 43 143 61C143 80 153 91 171 91C183 91 193 85 195 77L162 77L174 54L230 54L230 63C230 99 206 120 170 120C132 120 108 97 108 61C108 25 132 0 170 0C202 0 223 16 228 43Z"/>'
        '</svg>')

NAV = [("work.html", "Work", "work"), ("services.html", "Services", "services"),
       ("about.html", "About", "about"), ("clients.html", "Clients", "clients")]

FAVICON = ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 70 100'%3E%3Crect x='0' width='10' height='100' fill='%23c8c8c8'/%3E%3Crect x='10' width='10' height='100' fill='%23d6d000'/%3E%3Crect x='20' width='10' height='100' fill='%2300c8d6'/%3E%3Crect x='30' width='10' height='100' fill='%232fcf3a'/%3E%3Crect x='40' width='10' height='100' fill='%23d22fd2'/%3E%3Crect x='50' width='10' height='100' fill='%23e0262f'/%3E%3Crect x='60' width='10' height='100' fill='%232a3fe0'/%3E%3C/svg%3E")


def head(title, desc, path, extra=""):
    canon = BASE + path
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}" />
<meta property="og:title" content="{e(title)}" />
<meta property="og:description" content="{e(desc)}" />
<meta property="og:type" content="website" />
<meta property="og:url" content="{canon}" />
<meta property="og:image" content="{BASE}/assets/share.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="theme-color" content="#0B0B0C" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=JetBrains+Mono:wght@400;500&display=swap" />
<link rel="stylesheet" href="styles.css?v={V}" />
<link rel="apple-touch-icon" href="apple-touch-icon.png" />
<link rel="icon" href="{FAVICON}" />
<link rel="canonical" href="{canon}" />{extra}
</head>
<body>
"""


def header(active=None):
    on = ' class="on" aria-current="page"'
    cur = ' aria-current="page"'
    links = "\n".join(
        f'      <a href="{href}"{on if key == active else ""}>{label}</a>'
        for href, label, key in NAV)
    mlinks = "\n".join(
        f'        <a href="{href}"{cur if key == active else ""}>{label}</a>'
        for href, label, key in NAV + [("contact.html", "Contact", "contact")])
    return f"""<a class="skip" href="#main">Skip to content</a>
<div class="bg" aria-hidden="true"><i class="wash"></i><i class="grain"></i></div>

<header class="hdr">
  <div class="wrap hdr-in">
    <a class="brand" href="index.html" aria-label="Jacob Gonzales Studio, home">{MARK}<b>JACOB GONZALES</b><span class="brand-sub">Studio</span></a>
    <nav class="nav" aria-label="Main">
{links}
      <a class="nav-cta" href="contact.html"><span>Start</span><span class="long">&nbsp;a project</span></a>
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


def footer():
    email = SITE.get("email") or ""
    insta = SITE.get("instagram") or ""
    return f"""
<footer class="ftr">
  <div class="wrap">
    <div class="ftr-end" aria-hidden="true">
      <div class="pluge"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <p>End of reel</p>
    </div>
    <div class="ftr-in">
      <div>
        <p><b>Jacob Gonzales Studio</b></p>
        <p class="mono">Video · Motion · 3D · Brand · Web</p>
        <p class="mono">Palm Beach County, FL · <span data-year>2026</span></p>
      </div>
      <nav class="ftr-links" aria-label="Footer">
        <a href="work.html">Work</a>
        <a href="services.html">Services</a>
        <a href="about.html">About</a>
        <a href="clients.html">Clients</a>
        <a href="podcasts.html">Podcasts</a>
        <a href="photography.html">Photography</a>
        <a href="contact.html">Contact</a>
      </nav>
      <div class="ftr-links">
        <a href="mailto:{e(email)}">{e(email)}</a>
        {f'<a href="{e(insta)}" target="_blank" rel="noopener">Instagram</a>' if insta else ""}
      </div>
    </div>
  </div>
</footer>
"""


LIGHTBOX = """
<dialog class="lb" id="lb" aria-label="Work viewer">
  <div class="lb-in">
    <button class="lb-x" id="lbX" type="button" aria-label="Close">×</button>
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


# ---------------------------------------------------------------- bits
def price(s):
    return f'<p class="svc-from">{e(s["from"])}</p>' if D["SHOW_PRICES"] and s.get("from") else ""


def poster_img(r, cls=""):
    w, h = r.get("w") or 1920, r.get("h") or 1080
    rid = r["id"]
    if rid.startswith("m-"):
        from urllib.parse import quote
        src = f"https://media.jacobgonzales.tv/p/{quote(rid[2:])}.jpg"
    else:
        src = f"assets/thumbs/{rid}.webp?r=2"
    return (f'<img src="{src}" data-poster="{e(rid)}" alt="{e(r["title"])}" width="{w}" height="{h}" '
            f'loading="lazy" decoding="async"{f" class={chr(34)}{cls}{chr(34)}" if cls else ""} />')


def case_pieces(c):
    return [r for r in REELS if r["client"] in c["clients"]]


def case_card(c):
    r = BY_ID[c["cover"]]
    n = len(case_pieces(c))
    img = (f'<img src="{e(c["card"])}" alt="{e(c["title"])}" width="640" height="640" loading="lazy" decoding="async" />'
           if c.get("card") else poster_img(r))
    return f"""      <a class="case-card" href="case-{c['slug']}.html">
        <span class="media" data-ar="16/9">{img}</span>
        <span class="case-k">{e(c['kicker'])}</span>
        <span class="case-t">{e(c['title'])}</span>
        <span class="case-n">{n} pieces · {e(' · '.join(c['tags']))}</span>
      </a>"""


def clients_ranked():
    vol = {}
    for r in REELS:
        vol[r["client"]] = vol.get(r["client"], 0) + 1
    return sorted([c for c in vol if c not in NOT_CLIENTS], key=lambda c: (-vol[c], c)), vol


# ---------------------------------------------------------------- HOME
def build_home():
    ranked, vol = clients_ranked()
    skip = set(D["HOME_CLIENT_SKIP"])
    strip = [c for c in ranked if c not in skip][:18]
    svc = "\n".join(f"""        <li>
          <a href="services.html#{s['id']}">
            <span class="svc-n">{i + 1:02d}</span>
            <span class="svc-name">{e(s['name'])}</span>
            <span class="svc-line">{e(s['line'])}</span>
            {f'<span class="svc-from">{e(s["from"])}</span>' if D["SHOW_PRICES"] else ""}
          </a>
        </li>""" for i, s in enumerate(D["SERVICES"]))
    cases = "\n".join(case_card(c) for c in D["CASES"])
    ld = json.dumps({
        "@context": "https://schema.org", "@type": "ProfessionalService",
        "name": "Jacob Gonzales Studio", "url": BASE + "/", "image": BASE + "/assets/share.jpg",
        "email": SITE.get("email"),
        "areaServed": {"@type": "AdministrativeArea", "name": "Palm Beach County, Florida"},
        "address": {"@type": "PostalAddress", "addressRegion": "FL", "addressCountry": "US"},
        "sameAs": [SITE["instagram"]] if SITE.get("instagram") else [],
        "founder": {"@type": "Person", "name": "Jacob Gonzales",
                    "jobTitle": "Video Editor, Motion Designer, 3D Artist"},
        "knowsAbout": [s["name"] for s in D["SERVICES"]],
    }, indent=2)
    extra = f'\n<script type="application/ld+json">\n{ld}\n</script>\n<script src="redirect.js?v={V}"></script>'
    n = len(REELS)
    body = f"""
<main id="main">

  <section class="hero" aria-labelledby="heroH">
    <div class="wrap hero-in">
      <div class="hero-copy">
        <p class="status" id="status"><i></i><span>Available for projects</span></p>
        <h1 class="hero-h" id="heroH">Jacob<br />Gonzales <span class="hero-studio">Studio</span></h1>
        <p class="hero-role">Video editing, motion graphics, 3D product animation, brand and web, for businesses and agencies.</p>
        <p class="hero-lede">
          One person does the work, from the first call to the final file. {n} finished pieces
          for podcasts, nonprofits, brands and my own product line. Based in Palm Beach County, FL.
        </p>
        <div class="hero-act">
          <a class="btn" href="contact.html">Start a project <span aria-hidden="true">→</span></a>
          <a class="btn btn-ghost" href="work.html">See the work</a>
        </div>
      </div>

      <div class="monitor" id="monitor" aria-label="Reel: pick a clip to watch">
        <div class="mon-top">
          <span class="mon-pgm">Reel</span>
          <span class="mon-name" id="monName"></span>
          <span class="mon-tc" id="monTc">00:00:00:00</span>
        </div>
        <button type="button" class="mon-screen" id="monScreen">
          <span class="media" id="monMedia"></span>
          <span class="safe" aria-hidden="true"></span>
          <span class="mon-hint" aria-hidden="true">Point to play · click to watch</span>
        </button>
        <div class="mon-bin" id="monBin" role="group" aria-label="Load a clip into the monitor"></div>
      </div>
    </div>
  </section>

  <section class="sec" id="selected" aria-labelledby="selH">
    <div class="wrap">
      <div class="ledger"><span>01</span><span>Selected work</span></div>
      <div class="sec-head">
        <h2 class="sec-h" id="selH">Selected work.</h2>
        <p class="sec-note">Nine pieces, one of each kind of job. Click any piece to watch it.</p>
      </div>
      <ul class="wgrid picks" id="picks"></ul>
      <p class="sec-more"><a class="btn-text" href="work.html">See all {n} pieces, filtered by service →</a></p>
    </div>
  </section>

  <section class="sec" id="services" aria-labelledby="svcH">
    <div class="wrap">
      <div class="ledger"><span>02</span><span>Services</span></div>
      <div class="sec-head">
        <h2 class="sec-h" id="svcH">What I make.</h2>
        <p class="sec-note">Send the footage, the logo or the CAD file. You get finished files sized for every place you post them.</p>
      </div>
      <ul class="svc-strip">
{svc}
      </ul>
      <p class="sec-more"><a class="btn-text" href="services.html">What each service includes →</a></p>
    </div>
  </section>

  <section class="sec" id="cases" aria-labelledby="caseH">
    <div class="wrap">
      <div class="ledger"><span>03</span><span>Case studies</span></div>
      <div class="sec-head">
        <h2 class="sec-h" id="caseH">Case studies.</h2>
        <p class="sec-note">Four projects from brief to delivery: what the job was and what was made.</p>
      </div>
      <div class="case-grid">
{cases}
      </div>
    </div>
  </section>

  <section class="sec" id="clients-strip" aria-labelledby="cliH">
    <div class="wrap">
      <div class="ledger"><span>04</span><span>Clients</span></div>
      <div class="sec-head">
        <h2 class="sec-h" id="cliH">Made for.</h2>
        <p class="sec-note">Some of the {len(ranked)} clients and shows in the archive.</p>
      </div>
      <ul class="cli-strip">
{chr(10).join(f'        <li><a href="work.html?client={e(c)}">{e(c)}</a></li>' for c in strip)}
      </ul>
      <p class="sec-more"><a class="btn-text" href="clients.html">Every client and what I made for them →</a></p>
    </div>
  </section>

  <section class="sec cta-band" id="start" aria-labelledby="ctaH">
    <div class="wrap">
      <h2 class="sec-h" id="ctaH">Have a project?</h2>
      <p class="sec-note">Tell me what you need and when. You get a written quote before any work starts.</p>
      <div class="hero-act">
        <a class="btn" href="contact.html">Start a project <span aria-hidden="true">→</span></a>
        <a class="btn btn-ghost" href="mailto:{e(SITE.get('email'))}">{e(SITE.get('email'))}</a>
      </div>
    </div>
  </section>

</main>
"""
    page("index.html",
         head("Jacob Gonzales Studio — Video Editing, Motion, 3D, Brand & Web · Palm Beach County",
              "Jacob Gonzales Studio: video editing, social reels, motion graphics and logo animation, 3D product animation, "
              "logo design and websites for businesses and agencies. Palm Beach County, FL.", "/", extra)
         + header() + body + footer() + LIGHTBOX + scripts(*DATA, "home.js"))


# ---------------------------------------------------------------- WORK
def build_work():
    body = f"""
<main id="main">
  <section class="sub-hero">
    <div class="wrap">
      <p class="eyebrow">Work</p>
      <h1>All the work.</h1>
      <p>Every finished piece, {len(REELS)} videos plus websites. Pick a service to narrow it down. Each piece says what was made.</p>
      <div class="work-bar">
        <div class="chips" id="filters" role="group" aria-label="Filter by service"></div>
        <div class="work-tools">
          <label class="sr-only" for="workSearch">Search work by client or title</label>
          <input class="idx-search" id="workSearch" type="search" placeholder="Search client or title" autocomplete="off" />
          <span class="idx-count" id="workCount" aria-live="polite"></span>
        </div>
      </div>
      <p class="work-client" id="clientNote" hidden></p>
    </div>
  </section>

  <section class="sec sub-sec" aria-label="Pieces">
    <div class="wrap">
      <div class="work-grid" id="workGrid"></div>
      <div class="more-wrap" id="moreWrap" hidden>
        <button class="more-btn" id="moreBtn" type="button">Load more</button>
      </div>
      <p class="sec-more work-also">Also by group:
        <a class="btn-text" href="clients.html">by client</a>
        <a class="btn-text" href="podcasts.html">podcasts by show</a>
        <a class="btn-text" href="photography.html">photography</a>
      </p>
    </div>
  </section>
</main>
"""
    page("work.html",
         head("Work — Jacob Gonzales Studio",
              "Every finished piece by Jacob Gonzales Studio: social reels, video editing, motion graphics, logo animation, "
              "3D product animation, podcasts, events and websites.", "/work")
         + header("work") + body + footer() + LIGHTBOX + scripts(*DATA, "work.js"))


# ---------------------------------------------------------------- SERVICES
def build_services():
    blocks = []
    for i, s in enumerate(D["SERVICES"]):
        ex = s.get("example")
        exr = BY_ID.get(ex) if ex else None
        ex_html = ""
        if exr:
            ex_html = f"""
          <button type="button" class="svc-ex-card{" tall" if (exr.get("h") or 0) > (exr.get("w") or 0) else ""}" data-id="{e(exr['id'])}" aria-label="Watch an example: {e(exr['title'])}, {e(exr['client'])}">
            <span class="media" data-ar="{exr.get('w', 1920)}/{exr.get('h', 1080)}">{poster_img(exr)}<span class="play" aria-hidden="true"></span></span>
            <span class="svc-ex-cap">Example · {e(exr['client'])} — {e(exr['title'])}</span>
          </button>"""
        elif s["filter"] == "web":
            w = D["WEB_WORK"][0]
            ex_html = f"""
          <a class="svc-ex-card" href="{e(w['url'])}" target="_blank" rel="noopener">
            <span class="media" data-ar="16/10"><img src="{e(w['img'])}" alt="{e(w['title'])}, home page" width="960" height="600" loading="lazy" decoding="async" /></span>
            <span class="svc-ex-cap">Example · {e(w['title'])} (opens the live site)</span>
          </a>"""
        count = sum(1 for r in REELS if s["filter"] in r["tags"]) + (len(D["WEB_WORK"]) if s["filter"] == "web" else 0)
        see = (f'<a class="btn-text" href="work.html?s={e(s["filter"])}">See {count} examples →</a>' if count
               else "")
        note = ""
        if s["id"] == "brand":
            note = ('<p class="svc-note">The archive shows logo animation and title work under '
                    '<a href="work.html?s=brand">Brand &amp; logo</a>. Logo design examples are shared on request.</p>')
        blocks.append(f"""
      <article class="svc-block" id="{e(s['id'])}" aria-labelledby="svc-{e(s['id'])}">
        <div class="svc-main">
          <p class="svc-n">{i + 1:02d}</p>
          <h2 id="svc-{e(s['id'])}">{e(s['name'])}</h2>
          <p class="svc-line">{e(s['line'])}</p>
          {price(s)}
          <ul class="svc-inc">
{chr(10).join(f'            <li>{e(x)}</li>' for x in s['includes'])}
          </ul>
          {note}
          <p class="svc-links">{see} <a class="btn-text" href="contact.html?service={e(s['id'])}">Ask about this →</a></p>
        </div>
        <div class="svc-side">{ex_html}
        </div>
      </article>""")
    body = f"""
<main id="main">
  <section class="sub-hero">
    <div class="wrap">
      <p class="eyebrow">Services</p>
      <h1>What I make.</h1>
      <p>Six services for businesses and agencies. You send the footage, logo or CAD file; I edit, animate or build it and deliver
         final files sized for every platform you use.{" Prices are starting points: every project gets a written quote before work starts." if D["SHOW_PRICES"] else ""}</p>
      <nav class="chips jump" aria-label="Jump to a service">
{chr(10).join(f'        <a class="chip" href="#{e(s["id"])}">{e(s["name"])}</a>' for s in D["SERVICES"])}
      </nav>
    </div>
  </section>

  <section class="sec sub-sec" aria-label="Services">
    <div class="wrap svc-list">{''.join(blocks)}
    </div>
  </section>

  <section class="sec" aria-labelledby="howH">
    <div class="wrap">
      <h2 class="sec-h" id="howH">How a project runs.</h2>
      <ol class="how how4">
        <li><span class="how-n">01</span><b>Brief and quote</b><p>Tell me what you need, where it will run and when. You get a written quote and a delivery date.</p></li>
        <li><span class="how-n">02</span><b>Send the files</b><p>Footage, photos, logo or CAD file by link. Half the fee starts the work; the rest is due on delivery.</p></li>
        <li><span class="how-n">03</span><b>First cut</b><p>I edit, animate or build it and send you a first version to review.</p></li>
        <li><span class="how-n">04</span><b>Two rounds of changes</b><p>Two rounds of changes are included. Then the final files, sized for every platform.</p></li>
      </ol>
      <div class="svc-agency">
        <h3>For agencies</h3>
        <p>Overflow editing, motion and 3D work, delivered to your brief and your deadlines, under your brand.</p>
      </div>
      <p class="how-cta"><a class="btn" href="contact.html">Start a project <span aria-hidden="true">→</span></a></p>
    </div>
  </section>
</main>
"""
    page("services.html",
         head("Services — Jacob Gonzales Studio",
              "Social reels, video editing, motion graphics and logo animation, 3D product animation, logo design and websites. "
              "What each service includes" + (", with starting prices." if D["SHOW_PRICES"] else "."), "/services")
         + header("services") + body + footer() + LIGHTBOX + scripts(*DATA, "services.js"))


# ---------------------------------------------------------------- ABOUT
def build_about():
    f = SITE.get("facts") or {}
    rows = [("Based", f.get("based")), ("Works as", f.get("worksAs")), ("Cameras", f.get("cameras")),
            ("Edit", f.get("edit")), ("3D", f.get("threeD")), ("Delivers", f.get("delivers"))]
    facts = "\n".join(f"            <div><dt>{k}</dt><dd>{e(v)}</dd></div>" for k, v in rows if v)
    ranked, _ = clients_ranked()
    body = f"""
<main id="main">
  <section class="sub-hero">
    <div class="wrap">
      <p class="eyebrow">About</p>
      <h1>Jacob Gonzales.</h1>
    </div>
  </section>

  <section class="sec sub-sec" aria-label="About Jacob Gonzales">
    <div class="wrap">
      <div class="g">
        <div class="studio-photo">
          <figure class="frame-cam">
            <div class="media" data-ar="4/5">
              <img src="assets/jacob-headshot-RETOUCHED-real.jpg" alt="Portrait of Jacob Gonzales" decoding="async" />
              <span class="safe" aria-hidden="true"></span>
            </div>
            <figcaption><span>CAM A</span><span>Jacob Gonzales</span><span>Take 1</span></figcaption>
          </figure>
        </div>
        <div class="studio-copy">
          <p>
            I shoot, edit, animate and deliver. Short-form reels and product videos for local
            businesses, multi-camera podcast production, nonprofit and corporate film, event
            and interview coverage, motion graphics and logo animation, 3D product renders from
            CAD files, and portrait and event photography.
          </p>
          <p>
            <strong>You talk to the person who does the work.</strong> There is no account
            manager in between, no handoff between a shooter and an editor who never met, and
            no version of the brief that gets lost on the way. The person on your call is the
            person cutting the film.
          </p>
          <p>
            Ongoing work spans podcast production for NRG Podcast, Coffee with Kelly and
            Uncoordinated; nonprofit and event coverage for Sojourners, Children's Harbor,
            Clinics Can Help and the Literacy Coalition; corporate film for CEO Discovery;
            plus gala interviews, motion graphics and branded social.
          </p>
          <p>
            I also run my own product line, The Unordinary Depot: 3D-printed train horns made in
            Lake Worth. Its renders, product photos, reels and website are made in-house, from the same
            CAD files the horns are printed from. <a class="btn-text" href="case-the-unordinary-depot.html">See the case study →</a>
          </p>
          <dl class="facts">
{facts}
          </dl>
          <p class="sec-more">
            <a class="btn-text" href="work.html">See the work</a>
            <a class="btn-text" href="clients.html">{len(ranked)} clients</a>
            <a class="btn-text" href="photography.html">Photography</a>
          </p>
          <div class="hero-act"><a class="btn" href="contact.html">Start a project <span aria-hidden="true">→</span></a></div>
        </div>
      </div>
    </div>
  </section>
</main>
"""
    page("about.html",
         head("About — Jacob Gonzales Studio",
              "Jacob Gonzales: video editor, motion designer and 3D artist in Palm Beach County, FL. "
              "You talk to the person who does the work.", "/about")
         + header("about") + body + footer() + LIGHTBOX + scripts(*DATA))


# ---------------------------------------------------------------- CONTACT
def build_contact():
    opts = "\n".join(f'                    <option value="{e(s["id"])}">{e(s["name"])}</option>' for s in D["SERVICES"])
    email = SITE.get("email") or ""
    body = f"""
<main id="main">
  <section class="sub-hero">
    <div class="wrap">
      <p class="eyebrow">Contact</p>
      <h1>Start a project.</h1>
      <p>Email me with what you need, where it will run and when. Or fill in the slate below: it writes the email for you.</p>
    </div>
  </section>

  <section class="sec sub-sec contact" aria-label="Contact">
    <div class="wrap">
      <div class="contact-panel">
        <div class="g">
          <div class="contact-l">
            <h2>Email</h2>
            <a class="mailto" href="mailto:{e(email)}">{e(email)}</a>
            <a class="mailto tel" id="telPlain" href="#" hidden></a>
            <p>Palm Beach County, FL. Remote projects welcome: send the footage, files or CAD by link.</p>
            <p id="replyTime" hidden></p>
            {f'<p><a class="btn-text" href="{e(SITE["instagram"])}" target="_blank" rel="noopener">Instagram</a></p>' if SITE.get("instagram") else ""}
          </div>
          <div class="contact-r">
            <form class="brief slate-form" id="brief" aria-label="Project brief">
              <div class="clapper" aria-hidden="true"><i></i></div>
              <div class="slate-head">
                <span><b>Prod.</b>New project</span>
                <span><b>Date</b><em id="slateDate"></em></span>
                <span><b>Take</b>1</span>
              </div>
              <div class="brief-row">
                <div>
                  <label for="bWhat">Service</label>
                  <select id="bWhat">
{opts}
                    <option value="other" selected>Not sure yet</option>
                  </select>
                </div>
                <div>
                  <label for="bWhen">Timing</label>
                  <select id="bWhen">
                    <option>This month</option>
                    <option>Next 1–2 months</option>
                    <option selected>Just planning</option>
                  </select>
                </div>
                <div>
                  <label for="bBudget">Budget</label>
                  <select id="bBudget">
                    <option>Under $500</option>
                    <option>$500–1k</option>
                    <option>$1–2k</option>
                    <option>$2–5k</option>
                    <option>$5–10k</option>
                    <option>$10k+</option>
                    <option selected>Not sure</option>
                  </select>
                </div>
              </div>
              <div class="brief-field">
                <label for="bName">Your name &amp; business</label>
                <input id="bName" type="text" autocomplete="organization" />
              </div>
              <div>
                <label for="bMsg">Notes</label>
                <textarea id="bMsg" rows="3"></textarea>
              </div>
              <a class="btn" id="briefSend" href="mailto:{e(email)}">Open this brief in your email <span aria-hidden="true">→</span></a>
              <p class="brief-note">Nothing is sent from this page. The button opens your own email app with the brief filled in.</p>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</main>
"""
    page("contact.html",
         head("Contact — Jacob Gonzales Studio",
              "Start a project with Jacob Gonzales Studio: video editing, reels, motion, 3D, brand and web. Palm Beach County, FL.",
              "/contact")
         + header("contact") + body + footer() + scripts("assets/site-config.js", "assets/studio.js", "common.js", "shell.js", "contact.js"))


# ---------------------------------------------------------------- CASES
CASE_COPY = {
    "hona-awards": {
        "job": ("An awards ceremony runs on video from start to finish: an opening, a film for every category "
                "before the winner is called, time for the sponsors, and something to share once the night is over. "
                "This is that package for the HatsOff Nonprofit Awards (HONA): every piece built to sit together as one show."),
        "groups": [("Show open and ceremony", r"show open|ceremony"), ("Nominee films", r"nominee"),
                   ("Winner films", r"winner"), ("Sponsor films", r"sponsor"), ("Recaps", r"recap|reel 1")],
    },
    "super-fit-champs": {
        "job": ("A children's fitness brand wanted short, bright animated segments, each built around one message "
                "a kid can repeat: Energy Up, Fun Up; Move to the Beat; Feel the Power. Alongside them sits the finished "
                "21-minute brand film, shown here as an excerpt."),
        "groups": [("Animated segments", r"^(?!.*(film|coach))"), ("Character piece", r"coach"), ("Brand film", r"film")],
    },
    "travel-hacker-teddy": {
        "job": ("A travel brand needed a small motion kit it could use everywhere: a logo intro, a 3D plane intro, "
                "a brand intro and card-reveal animations for its social reels, plus brand headshots."),
        "groups": [("Logo and brand intros", r"logo|brand intro"), ("3D", r"3d"), ("Social motion", r"card")],
    },
    "the-unordinary-depot": {
        "job": ("The Unordinary Depot is my own product line: 3D-printed train horns, built in Lake Worth, FL. "
                "Everything the brand shows is made in-house: renders from the same CAD files the horns are printed from, "
                "product photos, launch reels cut to real recordings of the horns, the online store and a 3D web "
                "experience where visitors play the horns."),
        "groups": [("Product reels", r"reel")],
    },
}


def build_cases():
    cases = D["CASES"]
    for i, c in enumerate(cases):
        pieces = case_pieces(c)
        secs = sum(dur_sec(r.get("dur")) for r in pieces)
        copy = CASE_COPY[c["slug"]]
        made = []
        used = set()
        for label, rx in copy["groups"]:
            hits = [r for r in pieces if r["id"] not in used and re.search(rx, r["title"], re.I)]
            if hits:
                used.update(r["id"] for r in hits)
                made.append(f"<li><b>{len(hits)}</b> {e(label.lower() if len(hits) > 1 else label.lower())}</li>")
        rest = [r for r in pieces if r["id"] not in used]
        if rest:
            made.append(f"<li><b>{len(rest)}</b> more {'piece' if len(rest) == 1 else 'pieces'}</li>")
        photos = [p for p in D["PHOTOS"] if p["client"] in c["clients"]]
        stills = []
        if c["slug"] == "the-unordinary-depot":
            stills = [("depot-t5-render", "T5 five-chime horn", "3D render from CAD"),
                      ("depot-t3-render", "T3 three-chime horn", "3D render from CAD"),
                      ("depot-bell-render", "Bell 1", "3D render from CAD"),
                      ("depot-t1-photo", "T1 single-chime horn", "Product photo"),
                      ("depot-t1-mouth", "T1, bell mouth", "Product photo"),
                      ("depot-t1-ports", "T1, base and ports", "Product photo")]
            made.append(f"<li><b>{sum(1 for s in stills if 'render' in s[2])}</b> 3D renders from CAD</li>")
            made.append(f"<li><b>{sum(1 for s in stills if 'photo' in s[2].lower())}</b> product photos</li>")
            made.append(f"<li><b>{len(D['WEB_WORK'])}</b> websites: the store and Horn Yard</li>")
        if photos:
            made.append(f"<li><b>{len(photos)}</b> brand photographs</li>")
        portrait = sum(1 for r in pieces if (r.get("h") or 0) > (r.get("w") or 0))
        fmt = ", ".join(x for x in [f"{len(pieces) - portrait} landscape" if len(pieces) - portrait else "",
                                    f"{portrait} vertical" if portrait else ""] if x)
        still_html = ""
        if stills:
            still_html = "\n".join(f"""          <button type="button" class="prod-still" data-still="{sid}" data-title="{e(t)}">
            <span class="media" data-ar="1/1"><img src="assets/thumbs/{sid}.webp" alt="" loading="lazy" decoding="async" /></span>
            <span class="still-cap"><span>{e(t)}</span><span>{e(k)}</span></span>
          </button>""" for sid, t, k in stills)
            still_html = f'\n      <h2 class="case-h2">Renders and photos</h2>\n      <div class="case-stills" id="stills">\n{still_html}\n      </div>'
        web_html = ""
        if c["slug"] == "the-unordinary-depot":
            web_html = '\n      <h2 class="case-h2">Web</h2>\n      <div class="web-grid">\n' + "\n".join(f"""        <a class="web-card" href="{e(w['url'])}" target="_blank" rel="noopener">
          <span class="media" data-ar="16/10"><img src="{e(w['img'])}" alt="{e(w['title'])}, screenshot" width="960" height="600" loading="lazy" decoding="async" /></span>
          <span class="web-t">{e(w['title'])}</span>
          <span class="web-d">{e(w['did'])}</span>
          <span class="web-u">{e(w['url'].replace('https://', ''))} ↗</span>
        </a>""" for w in D["WEB_WORK"]) + "\n      </div>"
        photo_html = ""
        if photos:
            photo_html = f'\n      <h2 class="case-h2">Photography</h2>\n      <div class="case-photos" id="casePhotos" data-clients="{e("|".join(c["clients"]))}"></div>'
        nxt = cases[(i + 1) % len(cases)]
        body = f"""
<main id="main">
  <section class="sub-hero case-hero">
    <div class="wrap">
      <a class="back" href="work.html"><span aria-hidden="true">←</span> All work</a>
      <p class="eyebrow">Case study · {e(c['kicker'])}</p>
      <h1>{e(c['title'])}</h1>
      <dl class="case-meta">
        <div><dt>Client</dt><dd>{e(c['clients'][0])}</dd></div>
        <div><dt>Work</dt><dd>{e(', '.join(c['tags']))}</dd></div>
        <div><dt>Delivered</dt><dd>{len(pieces)} videos{f", {len(photos)} photos" if photos else ""}</dd></div>
        <div><dt>Runtime</dt><dd>{runtime(secs)} of finished video</dd></div>
      </dl>
    </div>
  </section>

  <section class="sec sub-sec" aria-label="Case study">
    <div class="wrap">
      <div class="case-cover" id="caseCover" data-id="{e(c['cover'])}"></div>
      <div class="case-cols">
        <div>
          <h2 class="case-h2">The job</h2>
          <p class="case-p">{e(copy['job'])}</p>
        </div>
        <div>
          <h2 class="case-h2">What was made</h2>
          <ul class="case-made">
            {''.join(made)}
          </ul>
          <p class="case-p dim">Formats: {e(fmt)}.</p>
        </div>
      </div>{still_html}{web_html}
      <h2 class="case-h2">Every piece</h2>
      <div class="work-grid" id="caseGrid" data-clients="{e('|'.join(c['clients']))}"></div>{photo_html}
      <div class="case-next">
        <a class="btn" href="contact.html">Start a project like this <span aria-hidden="true">→</span></a>
        <a class="btn btn-ghost" href="case-{nxt['slug']}.html">Next case: {e(nxt['title'])} <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </section>
</main>
"""
        page(f"case-{c['slug']}.html",
             head(f"{c['title']} — case study — Jacob Gonzales Studio",
                  f"{c['title']}: {c['kicker']}. {len(pieces)} finished videos by Jacob Gonzales Studio.",
                  f"/case-{c['slug']}")
             + header("work") + body + footer() + LIGHTBOX + scripts(*DATA, "case.js"))


# ---------------------------------------------------------------- shared shell on hand-written pages
def reshell(name, active):
    p = PUB / name
    s = p.read_text(encoding="utf-8")
    s = s.replace("\r\n", "\n")
    s = re.sub(r'<div class="bg" aria-hidden="true">.*?</header>\n', header(active).replace("\\", "\\\\"),
               s, count=1, flags=re.S)
    s = re.sub(r"\n<footer class=\"ftr\">.*?</footer>\n", footer().replace("\\", "\\\\"), s, count=1, flags=re.S)
    s = s.replace('<div class="progress" aria-hidden="true"><i></i></div>\n', "")
    s = s.replace('href="index.html#work"><span aria-hidden="true">←</span> Back to portfolio',
                  'href="work.html"><span aria-hidden="true">←</span> All work')
    s = re.sub(r"\?v=\d+", f"?v={V}", s)
    if "<main>" in s:
        s = s.replace("<main>", '<main id="main">', 1)
    if "shell.js" not in s:
        s = s.replace('<script src="common.js', f'<script src="shell.js?v={V}"></script>\n<script src="common.js', 1)
        # shell.js must run after common.js: move it
        s = s.replace(f'<script src="shell.js?v={V}"></script>\n', "", 1)
        s = re.sub(r'(<script src="common\.js\?v=\d+"></script>\n)', r'\1' + f'<script src="shell.js?v={V}"></script>\n', s, count=1)
    p.write_text(s, encoding="utf-8", newline="\n")
    print("reshelled", name)


def build_404():
    s = (PUB / "404.html").read_text(encoding="utf-8").replace("\r\n", "\n")
    s = re.sub(r"\?v=\d+", f"?v={V}", s)
    s = s.replace('<a class="btn btn-ghost" href="/#contact">Start a project</a>',
                  '<a class="btn btn-ghost" href="/work">See all the work</a>\n      <a class="btn btn-ghost" href="/contact">Start a project</a>')
    (PUB / "404.html").write_text(s, encoding="utf-8", newline="\n")
    print("wrote 404.html")


def build_sitemap():
    urls = [("/", "1.0"), ("/work", "0.9"), ("/services", "0.9")] + \
           [(f"/case-{c['slug']}", "0.8") for c in D["CASES"]] + \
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
    build_about()
    build_contact()
    build_cases()
    for n, a in [("clients.html", "clients"), ("podcasts.html", None), ("photography.html", None)]:
        reshell(n, a)
    build_404()
    build_sitemap()
