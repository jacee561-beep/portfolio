/* contact.js: the short form on /contact. It posts to /api/lead (src/worker.js).
   If that fails for any reason, the visitor gets the same text as an email. */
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

  const form = $("#brief"), send = $("#briefSend"), note = $("#briefNote");
  const mailto = () => {
    const label = what.options[what.selectedIndex].text;
    const body = [`What I need: ${label}`, `When: ${$("#bWhen").value}`, `Budget: ${$("#bBudget").value}`,
      `From: ${$("#bName").value}`, "", $("#bMsg").value].join("\n").slice(0, 1200);
    return `mailto:${SITE.email}?subject=${encodeURIComponent("New project: " + label)}&body=${encodeURIComponent(body)}`;
  };
  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    if (!form.reportValidity()) return;
    send.disabled = true; send.textContent = "Sending"; note.textContent = "";
    let ok = false;
    try {
      const res = await fetch("/api/lead", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service: what.value, timing: $("#bWhen").value, budget: $("#bBudget").value,
          name: $("#bName").value, email: $("#bEmail").value, message: $("#bMsg").value, company_site: $("#bSite").value }),
      });
      ok = res.ok;
    } catch { ok = false; }
    send.disabled = false; send.textContent = "Send";
    if (ok) {
      form.reset();
      note.textContent = "Got it. I'll reply by email with questions or a written quote.";
    } else {
      note.textContent = "That didn't send. ";
      const a = document.createElement("a");
      a.href = mailto(); a.textContent = "Email it to me instead"; a.className = "link";
      note.append(a);
    }
  });
})();
