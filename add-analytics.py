"""
Adds the analytics loader to every .html page in your site folder, once.
Run from your project root:   python add-analytics.py
Safe to run again: pages that already have it are skipped.
"""
import pathlib
import re

TAG = '<script src="/assets/js/analytics.js"></script>'
HEAD = re.compile(r"<head[^>]*>", re.IGNORECASE)

added, skipped, no_head = [], [], []

for page in sorted(pathlib.Path(".").rglob("*.html")):
    if "node_modules" in page.parts or ".git" in page.parts:
        continue
    html = page.read_text(encoding="utf-8")
    if "analytics.js" in html:
        skipped.append(page)
        continue
    match = HEAD.search(html)
    if not match:
        no_head.append(page)
        continue
    html = html[: match.end()] + "\n  " + TAG + html[match.end():]
    page.write_text(html, encoding="utf-8")
    added.append(page)

print(f"Added to {len(added)} page(s):")
for p in added:
    print("  +", p)
if skipped:
    print(f"Already had it ({len(skipped)}):", ", ".join(map(str, skipped)))
if no_head:
    print(f"No <head> tag found, check manually ({len(no_head)}):", ", ".join(map(str, no_head)))