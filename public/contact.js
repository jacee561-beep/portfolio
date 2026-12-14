/* ============================================================
   contact.js — the brief on /contact.
   Nothing is posted anywhere: the form only writes a mailto: link that
   opens the visitor's own email app (the site CSP blocks form posts).
   ============================================================ */
(function contact() {
  if (SITE.replyTime) { $("#replyTime").hidden = false; $("#replyTime").textContent = SITE.replyTime; }

  /* Phone / text line: shown only once SITE.phone is filled in. */
  const tel = $("#telPlain");
  const digits = String(SITE.phone || "").replace(/[^\d+]/g, "");
  if (tel && digits.length >= 10) {
    tel.href = `tel:${digits.startsWith("+") ? digits : "+1" + digits.replace(/^1(?=\d{10}$)/, "")}`;
    tel.textContent = SITE.phone;
    tel.hidden = false;
  }

  /* ?service=<id> from a Services page link picks that service */
  const pick = new URLSearchParams(location.search).get("service");
  const what = $("#bWhat");
  if (pick && [...what.options].some((o) => o.value === pick)) what.value = pick;

  const send = $("#briefSend");
  const compose = () => {
    const label = what.options[what.selectedIndex].text;
    const lines = [
      `Service: ${label}`, `Timing: ${$("#bWhen").value}`, `Budget: ${$("#bBudget").value}`,
      `From: ${$("#bName").value || "(name)"}`, "",
      $("#bMsg").value || "",
    ];
    const body = encodeURIComponent(lines.join("\n").slice(0, 1200));
    send.href = `mailto:${SITE.email}?subject=${encodeURIComponent("New project — " + label)}&body=${body}`;
  };
  $$("#brief select, #brief input, #brief textarea").forEach((el) => {
    el.addEventListener("input", compose);
    el.addEventListener("change", compose);
  });
  // Enter in a field must not submit the form (the CSP blocks form posts anyway)
  $("#brief").addEventListener("submit", (e) => { e.preventDefault(); compose(); send.click(); });
  compose();

  const d = new Date();
  $("#slateDate").textContent = `${pad2(d.getMonth() + 1)}.${pad2(d.getDate())}.${String(d.getFullYear()).slice(2)}`;
})();
