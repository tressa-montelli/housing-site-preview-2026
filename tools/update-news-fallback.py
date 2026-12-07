"""Refresh the no-JavaScript archive from the site's single news data file."""
import datetime
import html
import json
from pathlib import Path

root = Path(__file__).resolve().parent.parent
data = (root / "news-data.js").read_text(encoding="utf-8")
entries = json.loads(data.split("const newsEntries = ", 1)[1].strip().removesuffix(";"))
entries.sort(key=lambda e: e.get("date") or e.get("sortPeriod", ""), reverse=True)
labels = {"newsletters": "Newsletters", "press": "Press Releases", "media": "In the News"}
rows = []
for entry in entries:
    date = entry.get("date")
    label = entry.get("issue")
    if date:
        d = datetime.date.fromisoformat(date if len(date) == 10 else date + "-01")
        label = f"{d:%B} {d.day}, {d.year}" if len(date) == 10 else f"{d:%B %Y}"
    category = entry["publication"] if entry["category"] == "media" else labels[entry["category"]]
    meta = " · ".join(filter(None, (category, label)))
    link_label = "View PDF" if entry["url"].endswith(".pdf") else "Read article"
    title = html.escape(entry["title"])
    rows.append(
        f'          <li class="news-row"><p class="news-meta">{html.escape(meta)}</p>'
        f'<h3>{title}</h3><p>{html.escape(entry["description"])}</p>'
        f'<a class="text-link" aria-label="{link_label}: {html.escape(entry["title"], quote=True)}" '
        f'href="{html.escape(entry["url"], quote=True)}">{link_label}</a></li>'
    )
path = root / "news.html"
text = path.read_text(encoding="utf-8")
before, tail = text.split("      <noscript>", 1)
_, after = tail.split("</noscript>", 1)
fallback = '\n        <ul class="news-list">\n' + "\n".join(rows) + '\n        </ul>\n      '
path.write_text(before + "      <noscript>" + fallback + "</noscript>" + after, encoding="utf-8")
