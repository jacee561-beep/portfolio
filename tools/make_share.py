"""Draws the link preview picture and the app icons from the studio mark. Run after tools/brand.py.

Writes public/assets/share.jpg (1200 x 630), public/apple-touch-icon.png and public/icon-512.png.
Bump the ?r= numbers in build_pages.py when these change: /assets/* is cached for a year.
"""
import base64
import io
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

from brand import NAME, ROOT, WIDTH, wordmark

PUB = ROOT / "public"
uri = lambda p, t: f"data:{t};base64," + base64.b64encode(p.read_bytes()).decode()


def main():
    paths, h, (cx, cy, r) = wordmark()
    orb, font = uri(PUB / "assets/brand/orb.webp", "image/webp"), uri(ROOT / "tools/fonts/Archivo.ttf", "font/ttf")
    share = f"""<style>@font-face{{font-family:A;src:url({font});font-weight:100 900;font-stretch:62% 125%}}
      body{{margin:0;width:1200px;height:630px;background:#0a0a0b;color:#f4f4f2;font-family:A;position:relative}}
      svg{{position:absolute;left:64px;top:64px;width:1072px}} p{{position:absolute;left:64px;right:64px;bottom:52px;margin:0;display:flex;justify-content:space-between;font-size:34px;font-weight:600;font-stretch:110%}} span{{color:#a5a5a2}}</style>
      <svg viewBox="0 0 {WIDTH:.0f} {h}" fill="#f4f4f2">{paths}<image href="{orb}" x="{cx - r}" y="{cy - r}" width="{2 * r}" height="{2 * r}"/></svg>
      <p>Video, design, motion and 3D <span>jacobgonzales.tv</span></p>"""
    icon = f'<style>body{{margin:0;background:#0a0a0b}}img{{position:absolute;left:56px;top:56px;width:400px}}</style><img src="{orb}">'
    with sync_playwright() as p:
        b = p.chromium.launch()
        shot = lambda html, w, hh: (lambda pg: (pg.set_content(html), pg.wait_for_timeout(400), Image.open(io.BytesIO(pg.screenshot())).convert("RGB"))[2])(b.new_page(viewport={"width": w, "height": hh}))
        shot(share, 1200, 630).save(PUB / "assets/share.jpg", quality=90)
        im = shot(icon, 512, 512)
        im.save(PUB / "icon-512.png", optimize=True)
        im.resize((180, 180), Image.LANCZOS).save(PUB / "apple-touch-icon.png", optimize=True)
        b.close()
    print("share picture and icons drawn for", NAME)


if __name__ == "__main__":
    main()
