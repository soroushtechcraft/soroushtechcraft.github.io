#!/usr/bin/env python3
"""Dependency-free validation for the SoroushTechCraft static site."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
import re, sys
import xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[1]
errors=[]
class Parser(HTMLParser):
 def __init__(self,path):
  super().__init__(); self.path=path; self.links=[]; self.ids=set(); self.lang=None; self.title=False; self.canonical=False
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=="html":
   self.lang=a.get("lang")
   if self.lang not in {"en","fa"}: errors.append(f"{self.path}: invalid html lang")
  if tag=="title": self.title=True
  if a.get("id"): self.ids.add(a["id"])
  key="href" if tag in {"a","link"} else "src"
  if tag in {"a","link","script","img"} and a.get(key): self.links.append(a[key])
  if tag=="link" and a.get("rel")=="canonical" and a.get("href"): self.canonical=True
pages=sorted(ROOT.rglob("*.html"))
for file in pages:
 p=Parser(file.relative_to(ROOT).as_posix())
 try: p.feed(file.read_text(encoding="utf-8")); p.close()
 except Exception as e: errors.append(f"{p.path}: parser error {e}"); continue
 if not p.title: errors.append(f"{p.path}: missing title")
 if not p.canonical: errors.append(f"{p.path}: missing canonical")
 for link in p.links:
  if link.startswith(("https://","http://","mailto:","tel:","data:")): continue
  if link.startswith("#"):
   if link[1:] and link[1:] not in p.ids: errors.append(f"{p.path}: missing anchor {link}")
   continue
  target=link.split("#",1)[0].split("?",1)[0]
  if not target: continue
  dest=(ROOT/target.lstrip("/")) if target.startswith("/") else (file.parent/target)
  if dest.is_dir(): dest=dest/"index.html"
  if not dest.exists(): errors.append(f"{p.path}: broken local link {link}")
sm=ROOT/"sitemap.xml"
if not sm.exists(): errors.append("missing sitemap.xml")
else:
 try:
  xml_root=ET.parse(sm).getroot()
  ns={"sm":"http://www.sitemaps.org/schemas/sitemap/0.9"}
  if xml_root.tag!="{http://www.sitemaps.org/schemas/sitemap/0.9}urlset":
   errors.append("sitemap.xml: invalid urlset root or namespace")
  sitemap_urls=[node.text.strip() for node in xml_root.findall("sm:url/sm:loc",ns) if node.text]
  for u in sitemap_urls:
   dest=ROOT/(urlparse(u).path or "/").lstrip("/")
   if dest.is_dir(): dest=dest/"index.html"
   if not dest.exists(): errors.append(f"sitemap URL has no page: {u}")
 except ET.ParseError as e:
  errors.append(f"sitemap.xml: invalid XML ({e})")
if errors: print("\n".join("ERROR: "+e for e in errors)); sys.exit(1)
print(f"OK: checked {len(pages)} HTML pages and sitemap links.")
