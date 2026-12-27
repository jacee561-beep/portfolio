"""The studio's name and mark, drawn from the Archivo font (SIL Open Font License) as plain outlines.

To rename the studio: change NAME and LINES here, then run `python tools/brand.py` and `python tools/build_pages.py`.
In LINES, "@" is the O that becomes the moving orb and "o" is an O drawn as a plain disc. One "@" only.
"""
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

NAME = "Jacob Gonzales"
LINES = ["JACoB", "G@NZALES"]

ROOT = Path(__file__).resolve().parent.parent
WIDTH = 1000.0
TRACK, LEAD = -14, 0.115      # letter spacing in font units, gap between lines as a share of the cap height


def wordmark(lines=None):
    """Returns (svg paths, height, orb) with the widest line exactly WIDTH wide. orb = (cx, cy, r)."""
    lines = lines or LINES
    font = instantiateVariableFont(TTFont(ROOT / "tools/fonts/Archivo.ttf"), {"wght": 900, "wdth": 125})
    glyphs, cmap = font.getGlyphSet(), font.getBestCmap()
    cap = font["OS/2"].sCapHeight
    disc = cap * 1.045                                 # round shapes need to overshoot to look as tall as flat ones

    def bounds(ch):
        pen = BoundsPen(glyphs)
        glyphs[cmap[ord(ch)]].draw(pen)
        return pen.bounds

    rows, widest = [], 0
    for line in lines:
        x, row, prev = 0.0, [], None
        for ch in line:
            if ch in "@o":
                if prev:
                    x += 34
                row.append((ch, x)); x += disc
                prev = "disc"
                continue
            x0, _, x1, _ = bounds(ch)
            if prev is None:
                x = -x0                                # the first letter starts exactly on the left edge
            elif prev == "disc":
                x += 34 - x0
            row.append((ch, x)); x += glyphs[cmap[ord(ch)]].width + TRACK
            right, prev = x - TRACK - glyphs[cmap[ord(ch)]].width + x1, "letter"
        end = x if prev == "disc" else right
        widest = max(widest, end)
        rows.append(row)

    k = WIDTH / widest
    out, orb, over = [], None, (disc - cap) / 2 * k
    for n, row in enumerate(rows):
        base = over + cap * k + n * cap * k * (1 + LEAD)
        for ch, x in row:
            if ch in "@o":
                cx, cy, r = (x + disc / 2) * k, base - cap * k / 2, disc / 2 * k
                if ch == "@":
                    orb = (cx, cy, r)
                else:
                    out.append(f'<circle cx="{cx:.2f}" cy="{cy:.2f}" r="{r:.2f}"/>')
                continue
            pen = SVGPathPen(glyphs, ntos=lambda v: f"{v:.1f}".rstrip("0").rstrip("."))
            glyphs[cmap[ord(ch)]].draw(TransformPen(pen, (k, 0, 0, -k, x * k, base)))
            out.append(f'<path d="{pen.getCommands()}"/>')
    height = 2 * over + cap * k * len(rows) + cap * k * LEAD * (len(rows) - 1)
    assert orb, "LINES needs one @"
    return "".join(out), round(height, 2), orb


def hero(label=NAME):
    """The front page mark: outlines with the orb video laid exactly over its O."""
    paths, h, _ = wordmark()
    return (f'<svg viewBox="0 0 {WIDTH:.0f} {h}" role="img" aria-label="{label}">{paths}</svg>'
            f'<span class="orb"><video src="assets/brand/orb.mp4" poster="assets/brand/orb.webp" autoplay muted loop playsinline aria-hidden="true" tabindex="-1"></video></span>')


def css():
    _, h, (cx, cy, r) = wordmark()
    return ("/* written by tools/brand.py: where the orb sits in the front page mark */\n"
            f".orb {{ left: {(cx - r) / WIDTH * 100:.3f}%; top: {(cy - r) / h * 100:.3f}%; width: {2 * r / WIDTH * 100:.3f}%; height: {2 * r / h * 100:.3f}%; }}\n")


def flat():
    """One colour, no video: for the header, invoices, stamps and small sizes."""
    paths, h, (cx, cy, r) = wordmark()
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {WIDTH:.0f} {h}" fill="currentColor" role="img" aria-label="{NAME}">{paths}<circle cx="{cx:.2f}" cy="{cy:.2f}" r="{r:.2f}"/></svg>'


if __name__ == "__main__":
    out = ROOT / "public/assets/brand"
    out.mkdir(parents=True, exist_ok=True)
    (out / "mark.svg").write_text(flat().replace("currentColor", "#0a0a0b"), encoding="utf-8")
    (out / "mark-light.svg").write_text(flat().replace("currentColor", "#f4f4f2"), encoding="utf-8")
    (ROOT / "public/brand.css").write_text(css(), encoding="utf-8", newline="\n")
    print("wrote", NAME, "mark")
