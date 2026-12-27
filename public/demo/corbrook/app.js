"use strict";
const $ = (id) => document.getElementById(id), NS = "http://www.w3.org/2000/svg";
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const el = (t, x, c) => { const n = document.createElement(t); if (x !== undefined) n.textContent = x; if (c) n.className = c; return n; };
const svg = (t, a) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); return n; };

const JOBS = [
  { x: 82, y: 470, name: "Blowing warm air", where: "Outdoor unit", price: "$189 to $420", from: 189, time: "1 to 2 hours", fan: false, air: false, temp: "84",
    steps: ["Set the thermostat to Cool and two degrees lower.", "Check the breaker marked AC. Reset it once, not twice.", "Clear leaves and grass two feet around the outdoor unit."] },
  { x: 427, y: 376, name: "Thermostat is blank", where: "Living room wall", price: "$129 to $310", from: 129, time: "About 1 hour", fan: false, air: false, temp: "",
    steps: ["Pull the face off and change the batteries.", "Look in the drip pan by the air handler. If it's full, a safety switch has cut the power.", "Clear the drain line with a wet vacuum outside."] },
  { x: 614, y: 430, name: "Slow kitchen drain", where: "Kitchen sink", price: "$149 to $260", from: 149, time: "About 1 hour", fan: true, air: true, temp: "74",
    steps: ["Did anyone pour in drain cleaner? Stop here and call. It can burn whoever opens the pipe.", "If not, put a bucket under the U-shaped trap, unscrew it by hand and clean it out.", "Screw it back on tight, then run hot water and check for drips."] },
  { x: 806, y: 448, name: "Toilet keeps running", where: "Bathroom", price: "$119 to $210", from: 119, time: "45 minutes", fan: true, air: true, temp: "74",
    steps: ["Lift the tank lid and press the rubber flapper down.", "If the noise stops, a new flapper is about $10 at the hardware store.", "If water runs into the tall tube, lower the float."] },
  { x: 969, y: 396, name: "Water heater is leaking", where: "Garage", price: "$220 to $1,950", from: 220, time: "1 to 4 hours", fan: true, air: true, temp: "74", leak: true,
    steps: ["Turn off its breaker, or set the gas dial to Off.", "Close the cold water valve on top of the tank.", "Move anything you care about off the floor, then call."] },
  { x: 1110, y: 612, name: "Pipe burst", where: "Main shutoff, by the street", price: "$290 and up", from: 290, time: "Call, same day", call: true, fan: true, air: true, temp: "74", shut: true,
    steps: ["Turn the main valve a quarter turn, until it sits across the pipe.", "Open the lowest faucet in the house to drain the line.", "Stay out of water that is near an outlet."] },
];
let picked = null;
JOBS.forEach((j, i) => {
  const g = svg("g", { class: "spot", tabindex: 0, role: "button", "aria-label": `${j.name}, ${j.where}` });
  g.append(svg("circle", { class: "ring", cx: j.x, cy: j.y, r: 30 }), svg("circle", { class: "core", cx: j.x, cy: j.y, r: 20 }));
  const t = svg("text", { x: j.x, y: j.y + 7, "text-anchor": "middle" }); t.textContent = i + 1; g.append(t);
  g.addEventListener("click", () => pick(i)); g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(i); } });
  $("spots").append(g);
  const b = el("button", `${i + 1}. ${j.name}`); b.type = "button"; b.addEventListener("click", () => pick(i)); $("chips").append(b);
});
function pick(i) {
  picked = i; const j = JOBS[i], box = document.querySelector(".house-scroll");
  if (box.scrollWidth > box.clientWidth) box.scrollTo({ left: j.x / 1240 * box.scrollWidth - box.clientWidth / 2, behavior: still ? "auto" : "smooth" });
  [...$("spots").children].forEach((n, k) => { n.classList.toggle("on", k === i); n.setAttribute("aria-pressed", k === i); });
  [...$("chips").children].forEach((n, k) => n.setAttribute("aria-pressed", k === i));
  $("pWhere").textContent = j.where; $("pName").textContent = j.name; $("pDo").replaceChildren(...j.steps.map((s) => el("li", s)));
  $("pBook").textContent = j.call ? "Call (561) 555-0142" : "Book this"; $("pBook").setAttribute("href", j.call ? "#call" : "#book");
  $("pPrice").textContent = j.price; $("pTime").textContent = j.time;
  $("fan").classList.toggle("off", !j.fan); $("air").classList.toggle("off", !j.air); $("temp").textContent = j.temp;
  $("water").classList.toggle("off", !!j.shut); $("valve").classList.toggle("shut", !!j.shut); $("puddle").setAttribute("opacity", j.leak ? 1 : 0);
}
$("pBook").addEventListener("click", () => { if (JOBS[picked].call) return; job = { name: JOBS[picked].name, from: JOBS[picked].from }; show(); });

/* prices */
[["Air conditioner tune-up", "Coils, drain line, refrigerant check", "$129"], ["Drain cleared", "One line, up to 75 feet", "$149"], ["Toilet rebuilt", "New valve, flapper and supply line", "$165"],
 ["Capacitor replaced", "The usual reason for warm air", "$189"], ["Water heater, 50 gallon", "Installed, old one hauled away", "$1,950"], ["New 3-ton system", "Permit, install and first year of tune-ups", "$8,400"]]
  .forEach((r) => { const tr = el("tr"); r.forEach((x) => tr.append(el("td", x))); $("rows").append(tr); });

/* booking: the next five weekdays */
let job = { name: "Air conditioner tune-up", from: 129 }, day = 0, slot = null;
const DAYS = []; for (let d = new Date(), k = 1; DAYS.length < 5; k++) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + k); const off = ["12-25", "1-1", "7-4"].includes(`${x.getMonth() + 1}-${x.getDate()}`); if (x.getDay() % 6 && !off) DAYS.push(x); }
const SLOTS = ["8 to 10 AM", "10 AM to noon", "1 to 3 PM", "3 to 5 PM"], TAKEN = [[0, 1], [2], [0, 3], [], [1, 2]];
DAYS.forEach((d, i) => {
  const b = el("button", d.toLocaleDateString("en-US", { weekday: "short" })); b.type = "button"; b.append(el("b", d.getDate()));
  b.setAttribute("aria-label", d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })); b.addEventListener("click", () => { day = i; slot = null; show(); }); $("days").append(b);
});
SLOTS.forEach((s, i) => { const b = el("button", s); b.type = "button"; b.addEventListener("click", () => { slot = i; show(); }); $("slots").append(b); });
function show() {
  $("jobName").textContent = job.name; $("msg").textContent = "";
  [...$("days").children].forEach((b, i) => b.setAttribute("aria-pressed", i === day));
  [...$("slots").children].forEach((b, i) => { b.disabled = TAKEN[day].includes(i); b.setAttribute("aria-pressed", i === slot); });
  $("go").disabled = slot === null;
  $("when").textContent = slot === null ? "Choose a time." : `${DAYS[day].toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}, ${SLOTS[slot]}`;
  $("cost").textContent = `${job.name}, from $${job.from}. You approve the price before work starts.`;
}
$("go").addEventListener("click", () => { $("msg").textContent = "This is a practice site, so nothing was booked. On a real one, the text message goes out now."; });
pick(0); show();
