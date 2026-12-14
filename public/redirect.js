/* Old one-page links (jacobgonzales.tv/#contact and so on) now point at
   their own pages. Runs in <head> of the home page before anything draws. */
(function () {
  var h = location.hash.slice(1);
  if (!h) return;
  var to = {
    work: "work.html", index: "work.html", dives: "work.html",
    product: "case-the-unordinary-depot.html",
    local: "services.html", commission: "services.html",
    clients: "clients.html",
    studio: "about.html",
    contact: "contact.html", says: "contact.html", terms: "contact.html", otc: "contact.html"
  }[h];
  if (!to && h.indexOf("c-") === 0) {
    var s = { podcast: "podcast", nonprofit: "events", interviews: "interviews",
              motion: "motion", social: "reels", corporate: "edit" }[h.slice(2)];
    to = "work.html" + (s ? "?s=" + s : "");
  }
  if (to) location.replace(to);
})();
