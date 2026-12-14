/* ============================================================
   studio.js — how the site is organised (Dec 14, 2026 restructure).

   Jacob: this file decides WHAT the visitor sees first. The pieces
   themselves still live in manifest.js; nothing here deletes or hides
   anything. Every piece stays reachable on /work ("All work").

   - HOME_PICKS   the 9 pieces on the home page, in order
   - SERVICES     the six things you sell, with the "from" price
   - SHOW_PRICES  false = hide every price on the site
   - WORK_FILTERS the buttons on /work, and which pieces each one shows
   - WEB_WORK     websites (not videos), shown under the Web filter
   - CASES        the case-study pages (case-<slug>.html)
   ============================================================ */

/* The nine on the home page. Chosen for range (title design, 3D, product,
   logo, character animation, vertical reels, testimonial, event film,
   spec VFX) and for what the poster looks like at card size. */
const HOME_PICKS = [
  "hona-open",                          // awards-show title sequence
  "tht-plane-intro",                    // 3D animated intro
  "depot-reel-t1",                      // own product: launch reel with 3D renders
  "sparked-logo",                       // logo animation
  "super-fit-champs-energy-up-fun-up",  // character animation for a brand
  "nrg-manifold-highlight",             // vertical podcast reel, tracked captions
  "sojourners-gail",                    // captioned testimonial
  "literacy-kravis-luncheon",           // event recap film
  "cryptorubik-orb",                    // spec 3D / VFX
];

/* Clients the home-page name strip leaves out (they stay credited on
   /clients and /work exactly as before). */
const HOME_CLIENT_SKIP = new Set([
  "Self-Directed", "Private Client", "The Unordinary Depot", "Khanna House Studios",
  "Julie Khanna", "Dr. Jiveh",
]);

/* Prices: the "from" numbers in RATE-CARD.md (local column). */
const SHOW_PRICES = true;

const SERVICES = [
  {
    id: "reels",
    name: "Social reels",
    line: "Vertical cuts from your clips, built to stop the scroll.",
    includes: [
      "Hook-first edit, 15 to 45 seconds",
      "Animated captions in your brand style",
      "Licensed music and a cover frame",
      "Sized for Reels, TikTok and YouTube Shorts",
    ],
    from: "from $75 a reel",
    filter: "reels",
    example: "nrg-manifold-highlight",
  },
  {
    id: "editing",
    name: "Video editing",
    line: "Brand films, testimonials, event films and long-form cut-downs from your footage.",
    includes: [
      "Story edit from your raw footage",
      "Colour and audio clean-up",
      "Titles, lower thirds and captions",
      "Cut-downs for every platform you post on",
    ],
    from: "from $250",
    filter: "edit",
    example: "literacy-kravis-luncheon",
  },
  {
    id: "motion",
    name: "Motion graphics & logo animation",
    line: "Logo reveals, show intros, title systems and animated graphics.",
    includes: [
      "Logo reveal from your vector logo",
      "Intros, outros and lower thirds",
      "Title systems for a series or event",
      "Versions for 16:9, 9:16 and 1:1",
    ],
    from: "from $250",
    filter: "motion",
    example: "sparked-logo",
  },
  {
    id: "3d",
    name: "3D product animation",
    line: "Studio renders, turntables and product shots from your CAD file.",
    includes: [
      "Built from your STEP, STL or OBJ file",
      "Studio lighting and real materials",
      "Turntables, exploded views and hero shots",
      "Stills and loops for your store and ads",
    ],
    from: "from $750",
    filter: "3d",
    example: "tht-plane-intro",
  },
  {
    id: "brand",
    name: "Logo & brand design",
    line: "A new logo or a clean redraw of the one you have, with every file you need.",
    includes: [
      "Three concepts, two rounds of changes",
      "Main, stacked and icon versions",
      "Editable vector files (SVG, PDF, EPS) and PNGs",
      "A one-page colour and font sheet",
    ],
    from: "from $450 (refresh from $200)",
    filter: "brand",
    example: null,
  },
  {
    id: "web",
    name: "Websites",
    line: "Fast, mobile-first sites for small businesses, from one page to a full store.",
    includes: [
      "Design and build, mobile first",
      "Contact and booking links that work",
      "Hosting and domain set-up",
      "Built to load fast on a phone",
    ],
    from: "from $900 (5-page site from $1,800)",
    filter: "web",
    example: null,
  },
];

/* /work filters. A piece can sit under several. "all" is added by work.js. */
const WORK_FILTERS = [
  { id: "reels", label: "Social reels" },
  { id: "edit", label: "Video editing" },
  { id: "motion", label: "Motion graphics" },
  { id: "brand", label: "Brand & logo" },
  { id: "3d", label: "3D & product" },
  { id: "podcast", label: "Podcasts" },
  { id: "events", label: "Events & nonprofit" },
  { id: "interviews", label: "Interviews & testimonials" },
  { id: "web", label: "Web" },
];

/* Which filters a piece belongs to, worked out from its manifest entry. */
function serviceTags(r) {
  const t = new Set();
  const portrait = r.w && r.h ? r.h > r.w : r.orientation !== "landscape";
  const text = `${r.title} ${r.blurb || ""} ${r.role || ""}`.toLowerCase();
  if (r.category === "motion") t.add("motion");
  const brandRe = /\blogo\b|sting|bumper|brand intro|card reveal|title system|show open|intro package|outro package|lower third|title card/;
  if (brandRe.test(r.title.toLowerCase()) || (r.category === "motion" && brandRe.test(text))) t.add("brand");
  if (/\b3d\b|blender|render|\bcad\b/.test(text) || r.client === "The Unordinary Depot") t.add("3d");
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

/* Websites. Screenshots were taken from the live sites on Dec 14, 2026. */
const WEB_WORK = [
  {
    id: "web-unordinarydepot",
    title: "The Unordinary Depot — online store",
    client: "The Unordinary Depot",
    did: "Design and build: product pages, online checkout, order tracking.",
    url: "https://unordinarydepot.com",
    img: "assets/web/unordinarydepot.webp",
  },
  {
    id: "web-horn-yard",
    title: "Horn Yard — 3D web experience",
    client: "The Unordinary Depot",
    did: "Design and build: a 3D train yard in the browser where visitors play the horns.",
    url: "https://yard.unordinarydepot.com",
    img: "assets/web/horn-yard.webp",
  },
];

/* Case studies. Each has its own page, case-<slug>.html, written out by
   tools/build_pages.py. `clients` pulls every matching piece from the
   manifest onto that page. */
const CASES = [
  {
    slug: "hona-awards",
    title: "HONA Awards",
    kicker: "Awards-night package",
    clients: ["HONA Awards", "HONA"],
    cover: "hona-open",
    tags: ["Motion graphics", "Video editing", "Events"],
  },
  {
    slug: "super-fit-champs",
    title: "Super Fit Champs",
    kicker: "Animated series for a kids' fitness brand",
    clients: ["Super Fit Champs"],
    cover: "super-fit-champs-energy-up-fun-up",
    tags: ["Motion graphics", "Video editing"],
  },
  {
    slug: "travel-hacker-teddy",
    title: "Travel Hacker Teddy",
    kicker: "Logo, intro and social motion kit",
    clients: ["Travel Hacker Teddy"],
    cover: "tht-plane-intro",
    tags: ["Logo animation", "3D motion", "Photography"],
  },
  {
    slug: "the-unordinary-depot",
    title: "The Unordinary Depot",
    kicker: "Product, 3D and web for my own product line",
    clients: ["The Unordinary Depot"],
    cover: "depot-reel-t1",
    card: "assets/thumbs/depot-t5-render.webp",   // the reel is vertical; the card shows a render
    tags: ["3D product", "Product reels", "Web"],
  },
];
