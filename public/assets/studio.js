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
  "literacy-kravis-luncheon",   // nonprofit event film
  "tht-plane-intro",            // 3D intro
  "sparked-logo",               // logo animation
  "nrg-manifold-highlight",     // vertical podcast clip
  "sojourners-gail",            // captioned testimonial
  "promisefund-event",          // gala film
];
/* /work shows these first, in this order. */
const HOME_PICKS = FEATURED;

/* Clients the short name line on the home page leaves out (they stay
   credited on /clients and /work). */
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
    id: "3d",
    name: "3D product animation",
    line: "Turntables, close-ups and hero shots of a product, built in Blender from your CAD or 3D file.",
    from: "From $750",
    filter: "3d",
    example: "tht-plane-intro",
  },
];
/* The small line under the offer. */
const WEB_LINE = "I also build simple, fast websites for small businesses.";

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
  const parts = [r.role, r.blurb].filter(Boolean);
  return parts.join(" · ");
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
    clients: ["HONA Awards", "HONA"],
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
