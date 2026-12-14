/* ============================================================
   shell.js — shared by every page, loaded right after common.js.
   The phone menu, aspect ratios, and the work card used on the home
   page, /work, /services and the case studies.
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

/* ---------- the work card ----------
   A whole card is one button: poster, client, title and the line saying
   what was made. Vertical pieces sit pillarboxed in the 16:9 frame over a
   soft copy of their own poster, so the grid never crops a vertical. */
const isTall = (r) => (r.w && r.h ? r.h > r.w : r.orientation !== "landscape");
function cardHTML(r) {
  const tall = isTall(r);
  const w = r.w || 1920, h = r.h || 1080;
  const src = thumbSrc(r.id);
  const did = typeof didLine === "function" ? didLine(r) : r.blurb;
  return `<li class="wc${tall ? " tall" : ""}">
    <button type="button" class="wc-btn" data-id="${esc(r.id)}">
      <span class="media">${tall ? `<img class="fill" src="${src}" alt="" loading="lazy" decoding="async" />` : ""}<img class="shot" src="${src}" data-poster="${esc(r.id)}" alt="" width="${w}" height="${h}" loading="lazy" decoding="async" /><span class="play" aria-hidden="true"></span>${r.dur ? `<span class="wc-tc">${esc(r.dur)}</span>` : ""}</span>
      <span class="wc-client">${esc(r.client)}</span>
      <span class="wc-t"><span class="sr-only">Watch: </span>${esc(r.title)}</span>
      ${did ? `<span class="wc-did">${esc(did)}</span>` : ""}
    </button>
  </li>`;
}
function webCardHTML(w) {
  return `<li class="wc web">
    <a class="wc-btn" href="${esc(w.url)}" target="_blank" rel="noopener">
      <span class="media"><img class="shot" src="${esc(w.img)}" alt="" width="960" height="600" loading="lazy" decoding="async" /><span class="wc-tc">Website</span></span>
      <span class="wc-client">${esc(w.client)}</span>
      <span class="wc-t">${esc(w.title)}<span class="sr-only"> (opens the live site in a new tab)</span></span>
      <span class="wc-did">${esc(w.did)} <span class="wc-url" aria-hidden="true">${esc(w.url.replace("https://", ""))} ↗</span></span>
    </a>
  </li>`;
}
const pieceById = (() => {
  const m = new Map(typeof REELS !== "undefined" ? REELS.map((r) => [r.id, r]) : []);
  return (id) => m.get(id);
})();
