// The site is static files in public/. This Worker only adds one thing:
// POST /api/lead saves the contact form to D1, so a lead is never lost to a
// visitor without an email app. Nothing here reads leads back out: Jacob's PC
// pulls them with wrangler (outputs/business/creative-services/tools/lead_watch.py).
const SERVICES = new Set(["editing", "motion", "design", "3d", "web", "other"]);
const DAILY_LIMIT = 200; // whole site, stops a bot from filling the table

const clean = (v, max) => String(v ?? "").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, " ").trim().slice(0, max);
const reply = (status, body) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

async function saveLead(request, env) {
  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin) return reply(403, { ok: false });
  if (Number(request.headers.get("Content-Length") || 0) > 8000) return reply(413, { ok: false });

  let form;
  try { form = await request.json(); } catch { return reply(400, { ok: false }); }
  if (!form || typeof form !== "object") return reply(400, { ok: false });
  if (clean(form.company_site, 200)) return reply(200, { ok: true }); // hidden field: only bots fill it

  const lead = {
    service: SERVICES.has(form.service) ? form.service : "other",
    timing: clean(form.timing, 60), budget: clean(form.budget, 60),
    name: clean(form.name, 120), email: clean(form.email, 160), message: clean(form.message, 3000),
  };
  if (!lead.name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) return reply(422, { ok: false, error: "name_email" });

  const today = await env.LEADS.prepare(
    "SELECT COUNT(*) AS n FROM leads WHERE created_at > datetime('now','-1 day')").first("n");
  if (today >= DAILY_LIMIT) return reply(429, { ok: false });

  await env.LEADS.prepare(
    "INSERT INTO leads (service, timing, budget, name, email, message) VALUES (?, ?, ?, ?, ?, ?)")
    .bind(lead.service, lead.timing, lead.budget, lead.name, lead.email, lead.message).run();
  return reply(200, { ok: true });
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== "/api/lead") return env.ASSETS.fetch(request);
    if (request.method !== "POST") return reply(405, { ok: false });
    try { return await saveLead(request, env); } catch (err) {
      console.error("lead not saved", err);
      return reply(500, { ok: false });
    }
  },
};
