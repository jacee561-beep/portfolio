/* ============================================================
   case.js — case-study pages (case-<slug>.html).
   The cover, every piece for the client, the stills and the photos.
   Which client a page covers is in data-clients, set from CASES in
   assets/studio.js by tools/build_pages.py.
   ============================================================ */
(function caseStudy() {
  /* the cover: one big frame, plays on hover, opens on click */
  const cover = $("#caseCover");
  const r0 = cover && pieceById(cover.dataset.id);
  if (r0) {
    cover.innerHTML = `<button type="button" class="case-cover-btn${isTall(r0) ? " tall" : ""}" data-id="${r0.id}">
      <span class="media" data-ar="${ar(r0)}">${posterImg(r0, 'fetchpriority="high"', "full")}<span class="play" aria-hidden="true"></span></span>
      <span class="sr-only">Watch: ${esc(r0.title)}</span>
    </button>`;
    paintAR(cover);
    wirePieces(cover, ".case-cover-btn", pieceById);
  }

  /* every piece for this client */
  const grid = $("#caseGrid");
  if (grid) {
    const names = grid.dataset.clients.split("|");
    const list = REELS.filter((r) => names.includes(r.client));
    grid.innerHTML = `<ul class="wgrid">${list.map(cardHTML).join("")}</ul>`;
    wirePieces(grid, ".wc-btn[data-id]", pieceById);
  }

  /* renders + product photos (Depot): open in the viewer */
  const stills = $("#stills");
  if (stills) stills.addEventListener("click", (e) => {
    const b = e.target.closest(".prod-still");
    if (b) openLB({ id: b.dataset.still, title: b.dataset.title, client: "The Unordinary Depot" });
  });

  /* brand photos for the client */
  const photos = $("#casePhotos");
  if (photos && typeof PHOTOS !== "undefined") {
    const names = photos.dataset.clients.split("|");
    const list = PHOTOS.filter((p) => names.includes(p.client));
    photos.innerHTML = list.map((p) => `
      <button type="button" class="prod-still" data-photo="${p.id}">
        <span class="media" data-ar="${p.w}/${p.h}"><img src="${photoSrc(p.id)}" alt="" width="${p.w}" height="${p.h}" loading="lazy" decoding="async" /></span>
        <span class="sr-only">Open photo: ${esc(p.title)}</span>
      </button>`).join("");
    paintAR(photos);
    photos.addEventListener("click", (e) => {
      const b = e.target.closest("[data-photo]");
      const p = b && list.find((x) => x.id === b.dataset.photo);
      if (p) openLB(p);
    });
  }
})();
