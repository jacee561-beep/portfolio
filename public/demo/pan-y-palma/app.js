"use strict";
const $ = (id) => document.getElementById(id);
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const money = (n) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

/* ---- where the truck is today ---- */
const WEEK = [
  ["Sun", "Closed", null], ["Mon", "Closed", null], ["Tue", "The beach lot", [11, 15]], ["Wed", "The office park", [11, 14]],
  ["Thu", "The brewery lot", [17, 21]], ["Fri", "Downtown", [17, 22]], ["Sat", "The green market", [9, 14]],
];
const FULL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const hr = (h) => `${h % 12 || 12} ${h < 12 ? "AM" : "PM"}`;
const now = new Date(), d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
let next = d; while (!WEEK[next][2] || (next === d && h >= WEEK[d][2][1])) { next = (next + 1) % 7; if (next === d) break; }
const [, place, hrs] = WEEK[next], open = next === d && h >= hrs[0] && h < hrs[1];
$("todayState").textContent = open ? "Open right now" : next === d ? "Later today" : `Next stop, ${FULL[next]}`;
$("dot").classList.toggle("on", open);
$("todayPlace").textContent = place; $("todayTime").textContent = `${hr(hrs[0])} to ${hr(hrs[1])}`;
$("days").append(...[1, 2, 3, 4, 5, 6, 0].map((i) => {
  const li = document.createElement("li"), [n, p, t] = WEEK[i];
  li.className = (i === d ? "now " : "") + (t ? "" : "off");
  if (i === d) li.setAttribute("aria-current", "date");
  for (const [c, x] of [["d", n], ["pl", p], ["h", t ? `${hr(t[0])} to ${hr(t[1])}` : ""]]) { const s = document.createElement("span"); s.className = c; s.textContent = x; li.append(s); }
  return li;
}));

/* ---- menu and ticket ---- */
const MENU = [
  ["Cubano", "Pork, ham, Swiss, pickles, mustard. Pressed.", 13], ["Medianoche", "The Cubano on soft, sweet egg bread.", 12],
  ["Pan con lechón", "Roast pork, raw onion, mojo.", 13], ["Croquetas, four", "Ham, crisp outside, creamy inside.", 7],
  ["Pastelito", "Guava and cream cheese in flaky pastry.", 3.5], ["Cafecito", "One small, sweet, strong shot.", 2.5],
  ["Cortadito", "The same shot, cut with steamed milk.", 3.5], ["Colada", "Six shots and small cups, to share.", 4],
];
const cart = new Map();
const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x !== undefined) n.textContent = x; return n; };
MENU.forEach(([n, about, p], i) => {
  const r = el("div", "item"), b = el("button", "add", "+");
  b.type = "button"; b.setAttribute("aria-label", `Add ${n}`); b.addEventListener("click", () => change(i, 1));
  r.append(el("h3", "", n), el("span", "p", p.toFixed(2)), b, el("p", "", about)); $("items").append(r);
});
function change(i, by) {
  const q = (cart.get(i) || 0) + by; q > 0 ? cart.set(i, q) : cart.delete(i); $("msg").textContent = ""; draw();
}
function draw() {
  const ul = $("lines"); ul.replaceChildren(); let sub = 0, n = 0;
  for (const [i, q] of cart) {
    const [name, , p] = MENU[i]; sub += p * q; n += q;
    const li = el("li"), qty = el("span", "qty"), less = el("button", "", "−"), more = el("button", "", "+");
    less.type = more.type = "button"; less.setAttribute("aria-label", `One less ${name}`); more.setAttribute("aria-label", `One more ${name}`);
    less.addEventListener("click", () => change(i, -1)); more.addEventListener("click", () => change(i, 1));
    qty.append(less, el("span", "", q), more); li.append(qty, el("span", "", name), el("span", "", money(p * q))); ul.append(li);
  }
  if (!n) ul.append(el("li", "empty", "Nothing yet. Tap a plus."));
  $("totals").hidden = !n; $("place").disabled = !n; $("navCount").hidden = !n; $("navCount").textContent = `(${n})`;
  const tax = Math.round(sub * 7) / 100; $("sub").textContent = money(sub); $("tax").textContent = money(tax); $("tot").textContent = money(sub + tax);
}
$("place").addEventListener("click", () => { $("msg").textContent = "This is a practice site, so nothing was ordered. On a real one, the window gets it now."; });

/* ---- catering estimate ---- */
const est = () => {
  const n = +$("ppl").value, per = +new FormData($("quote")).get("p"), total = Math.max(450, per * Math.min(n, 150) + per * .9 * Math.max(0, n - 150)), rate = total / n;   // 10% off each person past 150
  $("pplOut").textContent = n; $("est").textContent = money(Math.round(total)).replace(".00", "");
  $("per").textContent = total === 450 ? "our $450 minimum" : `about ${money(rate).replace(".00", "")} a person`;
};
$("quote").addEventListener("input", est); $("quote").addEventListener("submit", (e) => e.preventDefault()); est();

/* ---- truck: the drive-in is in style.css. After that it rolls with the page; wheels turn by the distance covered ---- */
const truck = $("truck"), w1 = $("w1"), w2 = $("w2");
function roll(px) {
  truck.style.transform = `translate3d(${px}px,0,0)`;
  const deg = px / (truck.offsetWidth / 289 * 16.5) * 57.2958;      // rolling without slipping
  w1.style.transform = w2.style.transform = `rotate(${deg}deg)`;
}
/* ---- sandwich ---- */
const parts = [0, 1, 2, 3, 4, 5, 6].map((i) => document.querySelector(`[data-l="${i}"]`));
const OPEN = [40, 190, 262, 330, 432, 540, 640], SHUT = [262, 340, 350, 362, 374, 402, 418], PRESS = [306, 366, 370, 376, 384, 402, 414];
const items = [...$("layerList").children], wrap = document.querySelector(".stackwrap");
const ease = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
function sandwich(p) {
  const up = ease(p / .22), down = ease((p - .66) / .16), press = ease((p - .82) / .1);
  parts.forEach((g, i) => {
    const y = mix(mix(mix(SHUT[i], OPEN[i], up), SHUT[i], down), PRESS[i], press);
    g.setAttribute("transform", `translate(0 ${y.toFixed(1)}) ${i === 0 ? `scale(1 ${(1 - .3 * press).toFixed(3)})` : ""}`);
  });
  $("grill").setAttribute("opacity", press * .85); $("steam").setAttribute("opacity", ease((p - .9) / .08) * .7);
  const at = p < .18 ? -1 : p > .74 ? 6 : Math.min(5, Math.floor((p - .18) / .48 * 6));
  items.forEach((li, i) => li.classList.toggle("on", still || i === at));
}
function frame() {
  const road = truck.parentElement, gone = Math.max(0, innerHeight * .42 - road.getBoundingClientRect().top);   // leaves once you scroll past it
  roll(still ? 0 : -gone * (truck.offsetWidth / innerHeight) * .95);
  if (still) sandwich(.4);
  else { const r = wrap.getBoundingClientRect(); sandwich(Math.max(0, Math.min(1, -r.top / (r.height - innerHeight)))); }
}
let due = false; const ask = () => { if (!due) { due = true; requestAnimationFrame((t) => { due = false; frame(t); }); } };
addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); requestAnimationFrame(frame);
