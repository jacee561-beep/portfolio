/* ============================================================
   studio.js — what the visitor sees first (Dec 14, 2026 redesign).

   The pieces themselves live in manifest.js. A piece with `hide: true`
   there never reaches any page (common.js and tools/dump_data.js drop
   it), so nothing below may name a hidden piece.

   - FEATURED   the six pieces shown large on the home page, in order
   - SERVICES   the three things on offer (+ the one-line web note)
   - WORK_FILTERS / serviceTags()   the buttons on /work
   - WEB_WORK   websites (none listed right now)
   - CASES      the case-study pages (case-<slug>.html)
   ============================================================ */

/* Shown large on the home page. Each line is the piece's own manifest
   entry; the caption under it comes from the manifest too. */
const FEATURED = [
  "showreel",
  "tht-plane-intro",            // 3D intro
  "t1-cad-film",                // product film, 3D
  "m-462-alz-recap-alz-recap-v3-master-1080p",   // charity walk
  "nrg-manifold-highlight",     // vertical podcast clip
  "sojourners-gail",            // captioned testimonial
  "literacy-kravis-luncheon",   // nonprofit event film
];
/* /work shows these first, in this order. */
const HOME_PICKS = FEATURED;

/* What /work opens on: a short set across every kind of work. "All" is one tap away. */
const SELECTED = [
  "showreel", "tht-plane-intro", "m-195-mole-mole-bar-reel-v2-steady-sharp-9x16", "hona-recap", "nrg-manifold-highlight",
  "m-333-pbcmss-sbrit-reel-3-fear-of-the-unknown", "literacy-kravis-luncheon", "cryptorubik-orb", "sojourners-gail", "gift-gathering-recap",
  "m-462-alz-recap-alz-recap-v3-master-1080p", "rtdb-logo-intro", "m-113-bugsy-bugsy-dec-18-sealed-up-to-wazoo-still-getting-rats",
  "childrens-harbor-reel1", "m-368-cattle-car-vid-bear-witness-v3d-hope-1080p", "ceod-what-is-ceod", "insight-logo-animation",
  "m-187-mole-mole-reel-3-mole-to-the-table-9x16", "sparked-school-leaders", "cryptorubik-cube", "m-329-pbcmss-sbrit-reel-1-schools-can-help-final",
  "insight-brand-story", "promisefund-event", "phelps-reel-1",
];

/* Clients the short name line on the home page leaves out (they stay
   credited on /clients and /work). */
const HOME_CLIENT_LEAD = ["Literacy Coalition", "HONA Awards", "Sojourners", "Children's Services Council", "Clinics Can Help"];
const HOME_CLIENT_SKIP = new Set(["Self-Directed", "Private Client", "Dr. Jiveh"]);

/* Prices: the "from" numbers in RATE-CARD.md (local column). */
const SHOW_PRICES = true;

const SERVICES = [
  {
    id: "editing",
    name: "Video editing & social reels",
    line: "Event and fundraiser films, brand stories, testimonials and campaign spots cut from your footage, plus vertical clips with captions for Reels, TikTok and Shorts.",
    from: "Reels from $75, edits from $250",
    filter: "edit",
    example: "literacy-kravis-luncheon",
  },
  {
    id: "motion",
    name: "Motion graphics & logo animation",
    line: "Logo reveals, show intros and outros, lower thirds and title cards, built in After Effects from your own logo and fonts.",
    from: "From $250",
    filter: "motion",
    example: "sparked-logo",
  },
  {
    id: "design",
    name: "Logo & graphic design",
    line: "New logos, logo clean-ups, business cards, flyers, signs and vehicle wraps. You get print-ready files, plus sizes for web and social.",
    from: "New logo $450, clean-up $200, flyer $125",
    page: "design.html",
    image: "assets/design/jiveh-identity",
    caption: "Jiveh Aesthetics, new logo",
  },
  {
    id: "web",
    name: "Websites",
    line: "Online stores, portfolios and one-page sites that work on a phone first. Design, writing, photos and launch, in one place.",
    from: "One page from $900, up to five pages from $1,800",
    page: "design.html#websites",
    image: "assets/design/site-depot",
    caption: "The store I run, unordinarydepot.com",
  },
  {
    id: "3d",
    name: "3D animation",
    line: "3D intros, spins and product shots built in Blender, from an idea or from your CAD file.",
    from: "From $750",
    filter: "3d",
    example: "tht-plane-intro",
  },
];
/* Pieces on /design, in page order. Real client logos go here once the client says yes
   (Jiveh and the Academy: yes by email, Dec 21 2026). web: true = under "Websites". url = a live link.
   practice: true = a made-up company, and the page says so. home: true = also on the front page. */
const DESIGNS = [
  { case: "jiveh-aesthetics", image: "assets/design/jiveh-identity", title: "Jiveh Aesthetics, new logo", home: true,
    text: "A cosmetic dental practice taking a new name. They asked for clean and simple, like the label on a perfume bottle. The set covers the full logo, a wide version and a small J for stickers and lip balms, in black, white and bronze." },
  { case: "jiveh-aesthetics", image: "assets/design/jiveh-signs", title: "Jiveh Aesthetics, reception and storefront signs",
    text: "Previews of both signs, built in 3D so the team could choose before ordering. Their sign maker got vector files, a size chart and exact colors." },
  { case: "jiveh-aesthetics", image: "assets/design/academy-logo", title: "Palm Beach Dental Academy, logo redraw",
    text: "Their own tooth and palm icon, redrawn as clean shapes with a new typeface. A simpler icon takes over at small sizes, where the fine lines would fill in." },
  { case: "unordinary-depot", image: "assets/design/depot-identity", title: "The Unordinary Depot, shop identity",
    text: "My own shop: printed train horns, built and sold from Lake Worth. The logo is a depot nameboard, with a round herald, a small tile and a set of product icons." },
  { case: "unordinary-depot", image: "assets/design/depot-print", title: "The Unordinary Depot, tags and paperwork",
    text: "Safety tag, test sheet, thank-you card, business card and box label. They go out with real orders, so every serial, warning and checkbox has a job." },
  { web: true, home: true, case: "unordinary-depot", image: "assets/design/site-depot", title: "The Unordinary Depot, online store", url: "https://unordinarydepot.com",
    text: "My own shop, live since October 2026. About 50 pages with card checkout, order tracking, automatic emails, reviews and an admin side, all laid out for phones first." },
  { web: true, case: "unordinary-depot", image: "assets/design/site-horn-yard", title: "Horn Yard, 3D browser game", url: "https://yard.unordinarydepot.com",
    text: "Pick a train horn, pull the lever and hear it from the cab or a mile away. It runs in the browser on a phone or a computer, and every horn links to the store." },
  { practice: true, medical: true, case: "medical-dental", url: "/demo/palm-crest/", image: "assets/design/med-implant-still", title: "Medical and dental visuals",
    text: "Speculative concepts for made-up practices: 3D films of an implant, an aligner and a surgical driver, plus a clinic website, a printed set and social posts. No real patients." },
  { practice: true, case: "pan-y-palma", url: "/demo/pan-y-palma/", image: "assets/design/pan-site", title: "Pan y Palma, food truck",
    text: "A Cuban sandwich truck with a working website. It knows where the truck is today, takes the sandwich apart as you scroll, and adds up your order." },
  { practice: true, case: "corbrook", url: "/demo/corbrook/", image: "assets/design/corbrook-site", title: "Corbrook Air & Plumbing",
    text: "A van, a website and the paper that goes with a visit. Tap what is broken in the cutaway house and it tells you what to shut off and what it costs." },
];

/* The small line under the offer. */
const WEB_LINE = "";

/* /work filters. A piece can sit under several. "all" is added by work.js. */
const WORK_FILTERS = [
  { id: "reels", label: "Social reels" },
  { id: "edit", label: "Video editing" },
  { id: "motion", label: "Motion graphics" },
  { id: "brand", label: "Logo animation" },
  { id: "3d", label: "3D" },
  { id: "podcast", label: "Podcasts" },
  { id: "events", label: "Events & nonprofit" },
  { id: "interviews", label: "Interviews & testimonials" },
];

/* Which filters a piece belongs to, worked out from its manifest entry. */
function serviceTags(r) {
  const t = new Set();
  const portrait = r.w && r.h ? r.h > r.w : r.orientation !== "landscape";
  const text = `${r.title} ${r.blurb || ""} ${r.role || ""}`.toLowerCase();
  if (r.category === "motion") t.add("motion");
  const brandRe = /\blogo\b|sting|bumper|brand intro|card reveal|title system|show open|intro package|outro package|lower third|title card/;
  if (brandRe.test(r.title.toLowerCase()) || (r.category === "motion" && brandRe.test(text))) t.add("brand");
  if (/\b3d\b|blender|render|\bcad\b/.test(text)) t.add("3d");
  if (r.category !== "motion") t.add(portrait ? "reels" : "edit");
  if (r.category === "podcast") t.add("podcast");
  if (r.category === "nonprofit") t.add("events");
  if (r.category === "interviews" || /testimonial|interview/.test(text)) t.add("interviews");
  return t;
}

/* The line under each piece: what was done. The piece's own role and
   blurb from the manifest; nothing is made up here. */
function didLine(r) {
  return r.blurb || "";                 // a role on its own ("Edit") says nothing
}

/* Websites shown under /work. Empty: no site is listed right now. */
const WEB_WORK = [];

/* Case studies. Each has its own page, case-<slug>.html, written by
   tools/build_pages.py. `clients` pulls every shown piece for that client
   from the manifest. The words for each page are in CASE_COPY in the
   builder and only state what the manifest shows. */
const CASES = [
  {
    slug: "hona-awards",
    title: "HONA Awards",
    kicker: "Nonprofit awards night",
    clients: ["HONA Awards"],
    cover: "m-277-hona-2026-hona-2026-recap-final-v6c-4k",
  },
  {
    slug: "sparked",
    title: "Sparked",
    kicker: "Campaign spots, brand story and logo animation",
    clients: ["Sparked"],
    cover: "sparked-school-leaders",
  },
  {
    slug: "nrg-podcast",
    title: "The NRG Podcast",
    kicker: "Vertical clips from long episodes",
    clients: ["NRG Podcast"],
    cover: "nrg-intro",
  },
  {
    slug: "travel-hacker-teddy",
    title: "Travel Hacker Teddy",
    kicker: "Logo, 3D and social motion",
    clients: ["Travel Hacker Teddy"],
    cover: "tht-plane-intro",
  },
];
