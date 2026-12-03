import json
import re
import urllib.parse
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PAGES = {
    "flugbuch/index.html": "https://schmetterlingsfutter.de/flugbuch/",
    "flugbuch/fuerteventura/index.html": "https://schmetterlingsfutter.de/flugbuch/fuerteventura/",
}
VOID = {"area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"}

class CheckParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.stack, self.scripts, self.links, self.images = [], [], [], []
        self.current_script = None
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "script" and attrs.get("type") == "application/ld+json":
            self.scripts.append([])
            self.current_script = len(self.scripts) - 1
        if tag == "a" and "href" in attrs:
            self.links.append(attrs["href"])
        if tag == "link" and attrs.get("href"):
            self.links.append(attrs["href"])
        if tag == "img":
            self.images.append(attrs)
        if tag not in VOID:
            self.stack.append(tag)
    def handle_endtag(self, tag):
        if tag in VOID:
            return
        if tag == "script":
            self.current_script = None
        if not self.stack or self.stack[-1] != tag:
            raise ValueError(f"unbalanced tag </{tag}>")
        self.stack.pop()
    def handle_data(self, data):
        if self.current_script is not None:
            self.scripts[self.current_script].append(data)
    def close(self):
        super().close()
        if self.stack:
            raise ValueError(f"unclosed tags: {self.stack}")

def fail(message):
    raise AssertionError(message)

for relative, canonical in PAGES.items():
    page = ROOT / relative
    if not page.is_file():
        fail(f"missing page: {relative}")
    parser = CheckParser()
    html = page.read_text(encoding="utf-8")
    parser.feed(html)
    parser.close()
    if not re.search(r"<title>[^<]+</title>", html, re.I):
        fail(f"{relative}: title missing")
    if not re.search(r'<meta\s+name="description"\s+content="[^"]+"', html, re.I):
        fail(f"{relative}: meta description missing")
    if f'<link rel="canonical" href="{canonical}">' not in html:
        fail(f"{relative}: canonical mismatch")
    if f'<meta property="og:url" content="{canonical}">' not in html:
        fail(f"{relative}: og:url mismatch")
    if "datePublished" not in html or "2026-12-03" not in html:
        fail(f"{relative}: Article date missing")
    if not parser.scripts:
        fail(f"{relative}: ld+json missing")
    for script in parser.scripts:
        json.loads("".join(script))
    for href in parser.links:
        if href.startswith("/"):
            path = urllib.parse.urlsplit(href).path or "/"
            target = ROOT / (path.lstrip("/") or "index.html")
            if target.is_dir():
                target /= "index.html"
            if not target.is_file():
                fail(f"{relative}: broken internal link {href}")

page = ROOT / "flugbuch/fuerteventura/index.html"
parser = CheckParser()
parser.feed(page.read_text(encoding="utf-8"))
parser.close()
for image in parser.images:
    source = image.get("src", "")
    if source.startswith(("http://", "https://", "data:")):
        continue
    target = ROOT / urllib.parse.urlsplit(source).path.lstrip("/")
    if not target.is_file():
        fail(f"image missing: {source}")
    if target.stat().st_size >= 220 * 1024:
        fail(f"image too large: {source}")
    if not image.get("alt", "").strip():
        fail(f"image alt missing: {source}")
    if not image.get("width") or not image.get("height"):
        fail(f"image dimensions missing: {source}")

html = page.read_text(encoding="utf-8")
if len(re.findall(r'href="https://dalofuerte\.de/', html)) != 2:
    fail("expected exactly 2 DaloFuerte links")
if re.search(r'href="https?://(?:www\.)?(?:amazon\.|awin1\.|adcell\.)', html, re.I):
    fail("affiliate link found")
if "Liebespfade-Edition jetzt" in html or "rettet" in html:
    fail("forbidden wording found")
sitemap = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
if "https://schmetterlingsfutter.de/flugbuch/" not in sitemap or "https://schmetterlingsfutter.de/flugbuch/fuerteventura/" not in sitemap:
    fail("sitemap entries missing")
llms = (ROOT / "llms.txt").read_text(encoding="utf-8")
if "/flugbuch/fuerteventura/" not in llms or "/flugbuch/" not in llms:
    fail("llms entries missing")
print("OK: Flugbuch-Seiten, Metadaten, Bilder, Links, Sitemap und llms.txt geprüft")
