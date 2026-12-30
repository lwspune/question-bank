"""Search one month of All India Radio news (newsonair.gov.in), the second source for current affairs.

    python -I -X utf8 scripts/current-affairs/air_search.py 2026-10 400 2 "Ramsar sites" "GST Council" ...

month, characters of each post to show, posts per search, then the searches. Read-only. The window
runs 5 days into the next month because an event of the 31st is reported on the 1st.
"""
import html, json, re, sys, time, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor

ym, chars, per = sys.argv[1], int(sys.argv[2]), sys.argv[3]
year, month = map(int, ym.split("-"))
ny, nm = (year + 1, 1) if month == 12 else (year, month + 1)

def text(s):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", s))).strip()

def search(q):
    url = "https://www.newsonair.gov.in/wp-json/wp/v2/posts?" + urllib.parse.urlencode({
        "search": q, "per_page": per, "after": f"{ym}-01T00:00:00", "before": f"{ny}-{nm:02d}-06T00:00:00",
        "_fields": "date,link,title,content", "orderby": "relevance"})
    err = ""
    for _ in range(3):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            posts = json.load(urllib.request.urlopen(req, timeout=20))
            break
        except Exception as e:
            err = str(e); time.sleep(2)
    else:
        return f"## {q}\nERROR {err}\n"
    out = f"## {q}\n"
    for p in posts:
        slug = re.sub(r"^https?://[^/]+", "", p["link"])
        out += f"- {p['date'][5:10]} {text(p['title']['rendered'])} <air:{slug}>\n    {text(p['content']['rendered'])[:chars]}\n"
    return out

with ThreadPoolExecutor(5) as pool:
    for o in pool.map(search, sys.argv[4:]):
        print(o)
