/* ============================================================
   work.js — /work: every piece, filtered by service.
   URL keeps the view so it can be linked: work.html?s=motion&q=hona
   ?client=<exact client name> shows one client's work.
   Filters and the tag rules live in assets/studio.js.
   ============================================================ */
(function work() {
  const grid = $("#workGrid"), bar = $("#filters"), search = $("#workSearch");
  const countEl = $("#workCount"), moreWrap = $("#moreWrap"), moreBtn = $("#moreBtn");
  const note = $("#clientNote");
  const PAGE = 24;

  const TAGS = new Map(REELS.map((r) => [r.id, serviceTags(r)]));
  const pickRank = new Map(HOME_PICKS.map((id, i) => [id, i]));
  const params = new URLSearchParams(location.search);
  const valid = new Set(WORK_FILTERS.map((f) => f.id));
  const state = {
    s: valid.has(params.get("s")) || params.get("s") === "all" ? params.get("s") : (params.get("q") || params.get("client") ? "all" : "picks"),
    q: params.get("q") || "",
    client: params.get("client") || "",
    shown: PAGE,
  };
  search.value = state.q;

  /* One client's 35 reels in a row read as a dump. Deal them out client
     by client instead, best pieces first. */
  function interleave(list) {
    const groups = new Map();
    list.forEach((r) => {
      if (!groups.has(r.client)) groups.set(r.client, []);
      groups.get(r.client).push(r);
    });
    const queues = [...groups.values()];
    const out = [];
    for (let i = 0; out.length < list.length; i++) {
      queues.forEach((q) => { if (q[i]) out.push(q[i]); });
    }
    return out;
  }

  const picks = SELECTED.map((id) => REELS.find((r) => r.id === id)).filter(Boolean);
  const count = (id) => id === "picks" ? picks.length - 1 : id === "all"
    ? REELS.filter((r) => r.id !== "showreel").length + WEB_WORK.length
    : REELS.filter((r) => r.id !== "showreel" && TAGS.get(r.id).has(id)).length + (id === "web" ? WEB_WORK.length : 0);

  bar.innerHTML = [{ id: "picks", label: "Selected" }, { id: "all", label: "All work" }, ...WORK_FILTERS]
    .map((f) => `<button type="button" class="chip" data-s="${f.id}" aria-pressed="false">${esc(f.label)} <span class="chip-n">${count(f.id)}</span></button>`)
    .join("");

  function matches() {
    const q = state.q.trim().toLowerCase();
    const hit = (r) => !q || `${r.client} ${r.title} ${r.blurb || ""}`.toLowerCase().includes(q);
    if (state.s === "picks") return { reels: picks.filter(hit), web: [] };
    let reels = REELS.filter((r) =>
      (state.s === "all" || TAGS.get(r.id).has(state.s)) &&
      (!state.client || r.client === state.client) && hit(r));
    const lead = reels.filter((r) => pickRank.has(r.id)).sort((a, b) => pickRank.get(a.id) - pickRank.get(b.id));
    reels = lead.concat(interleave(reels.filter((r) => !pickRank.has(r.id))));
    const web = (state.s === "all" || state.s === "web") && !state.client
      ? WEB_WORK.filter((w) => !q || `${w.client} ${w.title}`.toLowerCase().includes(q)) : [];
    return { reels, web };
  }

  function syncURL() {
    const p = new URLSearchParams();
    if (state.s !== "picks") p.set("s", state.s);
    if (state.q) p.set("q", state.q);
    if (state.client) p.set("client", state.client);
    history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : ""));
  }

  function render(focusFrom) {
    const { reels, web } = matches();
    const total = reels.length + web.length;
    const made = reels.filter((r) => r.id !== "showreel").length + web.length;   // the showreel is a sum of the others, not a piece
    // websites lead the Web filter; in All they come after the picks
    const items = state.s === "web"
      ? web.map((w) => ["w", w]).concat(reels.map((r) => ["r", r]))
      : reels.slice(0, HOME_PICKS.length).map((r) => ["r", r])
          .concat(web.map((w) => ["w", w]), reels.slice(HOME_PICKS.length).map((r) => ["r", r]));
    const page = items.slice(0, state.shown);
    grid.innerHTML = page.length
      ? gridHTML(page.map(([k, x]) => (k === "w" ? webCardHTML(x) : cardHTML(x))))
      : `<p class="empty">Nothing matches. <button type="button" class="btn-text" id="clearAll">Show all work</button></p>`;
    packGrid(grid);
    countEl.textContent = `${made} ${made === 1 ? "piece" : "pieces"}`;
    moreWrap.hidden = total <= state.shown;
    moreBtn.textContent = `Load more (${total - Math.min(total, state.shown)} left)`;
    $$(".chip", bar).forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.s === state.s)));
    $$(".chip", bar).forEach((c) => c.classList.toggle("on", c.dataset.s === state.s));
    note.hidden = !state.client;
    if (state.client) {
      note.innerHTML = `Showing work for <b>${esc(state.client)}</b>. <button type="button" class="btn-text" id="clearClient">Show every client</button>`;
    }
    if (focusFrom != null) {
      const btn = $(`[data-pack="${focusFrom}"] .wc-btn`, grid);
      if (btn) btn.focus();
    }
    syncURL();
  }

  bar.addEventListener("click", (e) => {
    const c = e.target.closest(".chip");
    if (!c) return;
    state.s = c.dataset.s;
    state.shown = PAGE;
    render();
  });
  let t = 0;
  search.addEventListener("input", () => {
    clearTimeout(t);
    t = setTimeout(() => { state.q = search.value; if (state.q && state.s === "picks") state.s = "all"; state.shown = PAGE; render(); }, 150);
  });
  moreBtn.addEventListener("click", () => {
    const from = state.shown;
    state.shown += PAGE;
    render(from);
  });
  document.addEventListener("click", (e) => {
    if (e.target.id === "clearClient") { state.client = ""; state.shown = PAGE; render(); }
    if (e.target.id === "clearAll") { Object.assign(state, { s: "all", q: "", client: "", shown: PAGE }); search.value = ""; render(); }
  });
  wirePieces(grid, ".wc-btn[data-id]", pieceById);
  render();
})();
