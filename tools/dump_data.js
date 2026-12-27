// Prints the site's data files as one JSON object, for tools/build_pages.py.
// Usage: node tools/dump_data.js   (run from the repo root)
const fs = require("fs");
const path = require("path");
const pub = path.join(__dirname, "..", "public");
const read = (f) => fs.readFileSync(path.join(pub, f), "utf8");
const src = [
  read("assets/site-config.js"),
  read("assets/manifest.js"),
  read("assets/photos-manifest.js"),
  read("assets/studio.js"),
].join("\n;\n");
const out = new Function(src + `
;return {
  SITE, CATEGORIES, PHOTOS, HOME_PICKS, HOME_CLIENT_LEAD, FEATURED, SERVICES, DESIGNS, WEB_LINE, WORK_FILTERS, WEB_WORK, CASES, SHOW_PRICES,
  HOME_CLIENT_SKIP: [...HOME_CLIENT_SKIP],
  REELS: REELS.filter((r) => !r.hide).map((r) => Object.assign({}, r, { tags: [...serviceTags(r)], did: didLine(r) })),
};`)();
process.stdout.write(JSON.stringify(out));
