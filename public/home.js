/* ============================================================
   home.js — the home page. The featured pieces are written into
   the page by tools/build_pages.py (FEATURED in assets/studio.js);
   this only wires them: hover plays the silent preview, click
   opens the piece with sound.
   ============================================================ */
wirePieces($("#feat"), ".f-media[data-id]", pieceById);
