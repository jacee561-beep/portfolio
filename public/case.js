/* ============================================================
   case.js — case-study pages (case-<slug>.html).
   The cover is written by tools/build_pages.py; this wires it, fills
   in every shown piece for the client and the client's photos.
   Which client a page covers is in data-clients (CASES in studio.js).
   ============================================================ */
(function caseStudy() {
  wirePieces($("#caseCover"), ".case-cover-btn", pieceById);

  const grid = $("#caseGrid");
  if (grid) {
    const names = grid.dataset.clients.split("|");
    const list = REELS.filter((r) => names.includes(r.client));
    grid.innerHTML = `<ul class="wgrid">${list.map(cardHTML).join("")}</ul>`;
    wirePieces(grid, ".wc-btn[data-id]", pieceById);
  }

  const photos = $("#casePhotos");
  if (photos && typeof PHOTOS !== "undefined") {
    const names = photos.dataset.clients.split("|");
    const list = PHOTOS.filter((p) => names.includes(p.client));
    photos.innerHTML = list.map((p) => `
      <button type="button" class="photo-btn" data-photo="${p.id}">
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
