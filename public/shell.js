/* ============================================================
   shell.js — shared by every page, loaded right after common.js.
   The phone menu, aspect ratios, and the work card used on /work
   and the case studies.
   ============================================================ */

/* ---------- phone menu: <details class="menu"> in the header ---------- */
(function menu() {
  const m = $("details.menu");
  if (!m) return;
  const close = () => { m.open = false; };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && m.open) { close(); $("summary", m).focus(); }
  });
  document.addEventListener("click", (e) => { if (m.open && !m.contains(e.target)) close(); });
  // a phone turned sideways past the breakpoint should not leave it hanging open
  matchMedia("(min-width: 760px)").addEventListener("change", close);
})();

paintAR();

/* The orb is a video, so "reduce motion" has to stop it here: CSS can't. */
(function calmOrb() {
  const v = $(".orb video"), q = matchMedia("(prefers-reduced-motion: reduce)");
  if (!v) return;
  const set = () => { if (q.matches) { v.removeAttribute("autoplay"); v.pause(); } else v.play().catch(() => {}); };
  set();
  q.addEventListener("change", set);
})();

/* ---------- the work card ----------
   A whole card is one button: poster, client, title and the line saying
   what was made. Every card keeps its piece's own shape; pack() in common.js
   deals them into columns, so verticals stay big and nothing is cropped. */
const gridHTML = (cards) => `<div class="tiles" role="list">${cards.map((c, i) => c.replace("<div", `<div data-pack="${i}"`)).join("")}</div>`;
const packGrid = (host) => { const t = $(".tiles", host); if (t) { paintAR(t); pack(t, (w) => (w >= 1100 ? 4 : w >= 760 ? 3 : 2), 0.42); } };
const isTall = (r) => (r.w && r.h ? r.h > r.w : r.orientation !== "landscape");
function cardHTML(r) {
  const tall = isTall(r);
  const w = r.w || 1920, h = r.h || 1080;
  const src = thumbSrc(r.id);
  const did = typeof didLine === "function" ? didLine(r) : r.blurb;
  const meta = [r.client, r.dur].filter(Boolean).map(esc).join(" · ");
  return `<div class="wc${tall ? " tall" : ""}" role="listitem" data-ar="${w}/${h}">
    <button type="button" class="wc-btn" data-id="${esc(r.id)}">
      <span class="media" data-ar="${w}/${h}"><img class="shot" src="${src}" data-poster="${esc(r.id)}" alt="" width="${w}" height="${h}" loading="lazy" decoding="async" /><span class="play" aria-hidden="true"></span></span>
      <span class="wc-client">${meta}</span>
      <span class="wc-t"><span class="sr-only">Watch: </span>${esc(r.title)}</span>
      ${did ? `<span class="wc-did">${esc(did)}</span>` : ""}
    </button>
  </div>`;
}
function webCardHTML(w) {
  return `<div class="wc web" role="listitem" data-ar="16/10">
    <a class="wc-btn" href="${esc(w.url)}" target="_blank" rel="noopener">
      <span class="media"><img class="shot" src="${esc(w.img)}" alt="" width="960" height="600" loading="lazy" decoding="async" /></span>
      <span class="wc-client">${esc(w.client)}</span>
      <span class="wc-t">${esc(w.title)}<span class="sr-only"> (opens the live site in a new tab)</span></span>
      <span class="wc-did">${esc(w.did)} <span class="wc-url" aria-hidden="true">${esc(w.url.replace("https://", ""))} ↗</span></span>
    </a>
  </div>`;
}
const pieceById = (() => {
  const m = new Map(typeof REELS !== "undefined" ? REELS.map((r) => [r.id, r]) : []);
  return (id) => m.get(id);
})();
