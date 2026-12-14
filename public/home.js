/* ============================================================
   home.js — the home page: status pill, reel monitor, nine picks.
   What goes on it is set in assets/studio.js (HOME_PICKS).
   ============================================================ */

/* ---------- status pill ---------- */
(function status() {
  const box = $("#status");
  if (!box) return;
  const open = SITE.available !== false;
  box.classList.toggle("off", !open);
  $("span", box).textContent = open
    ? (SITE.availableFrom ? `Available from ${SITE.availableFrom}` : "Available for projects")
    : (SITE.availableFrom ? `Booking from ${SITE.availableFrom}` : "Fully booked");
})();

/* ---------- the reel monitor ----------
   A bin of clips under a viewer. Pick one and it loads; point at the
   viewer and it plays the silent preview; click to watch with sound.
   When a cut showreel exists, set SITE.reel.id and it loads first. */
const MONITOR_BIN = ["jacob-gonzales-sting", "hona-open", "tht-plane-intro", "cryptorubik-orb", "depot-reel-t1"];
(function monitor() {
  const ids = [SITE.reel && SITE.reel.id, ...MONITOR_BIN].filter(Boolean);
  const picks = [...new Set(ids)].map(pieceById).filter(Boolean).slice(0, 5);
  const screen = $("#monScreen"), media = $("#monMedia"), name = $("#monName"), tcEl = $("#monTc");
  const bin = $("#monBin");
  if (!screen || !picks.length) return;

  bin.innerHTML = picks.map((r, i) => `
    <button type="button" data-id="${r.id}" data-cat="${r.category}" data-n="${String(i + 1).padStart(2, "0")}"
            aria-label="Load ${esc(r.title)}, ${esc(r.client)}">
      <span class="media">${posterImg(r, 'loading="lazy"', "thumb")}</span>
    </button>`).join("");

  function load(r, first) {
    releasePreview();
    screen.dataset.id = r.id;
    screen.setAttribute("aria-label", `${$(".mon-hint").textContent}: ${r.title}, ${r.client}`);
    media.innerHTML = posterImg(r, first ? 'fetchpriority="high"' : "", "full");
    name.textContent = `${r.client} — ${r.title}`;
    tcEl.textContent = "00:00:00:00";
    $$("button", bin).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.id === r.id)));
    $$("button", bin).forEach((b) => b.classList.toggle("on", b.dataset.id === r.id));
    setTint(r);
  }
  if (!finePointer) $(".mon-hint").textContent = "Tap to watch";
  load(picks[0], true);
  bin.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) load(pieceById(b.dataset.id));
  });
  bin.addEventListener("pointerover", (e) => {
    const b = e.target.closest("button");
    if (b && e.pointerType === "mouse") load(pieceById(b.dataset.id));
  });
  screen.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") armPreview(screen, screen.dataset.id); });
  screen.addEventListener("pointerleave", releasePreview);
  screen.addEventListener("click", () => { const r = pieceById(screen.dataset.id); if (r) openLB(r); });
  preview.addEventListener("timeupdate", () => {
    if (armed === screen) tcEl.textContent = timecode(preview.currentTime);
  });
})();

/* ---------- the nine ---------- */
(function picks() {
  const box = $("#picks");
  if (!box) return;
  box.innerHTML = HOME_PICKS.map(pieceById).filter(Boolean).map(cardHTML).join("");
  wirePieces(box, ".wc-btn[data-id]", pieceById);
})();

/* ---------- case-study covers: hover preview ---------- */
$$(".case-card").forEach((a) => {
  const img = $("img[data-poster]", a);
  if (!img) return;
  a.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") armPreview(a, img.dataset.poster); });
  a.addEventListener("pointerleave", releasePreview);
});
