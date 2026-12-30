"""Print each fact of a month beside the text of its All India Radio source, to read one against the other.

    python -I -X utf8 scripts/current-affairs/check_sources.py content/current-affairs/2026-09.json 700 [factId ...]

Read-only. A slug that finds no post prints NO POST: the link is wrong. Other sources print only their
HTTP status; open those by hand (403 usually means the site refuses scripts).
"""
import html, json, re, sys, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor

month, chars, only = json.load(open(sys.argv[1], encoding="utf-8")), int(sys.argv[2]), set(sys.argv[3:])
UA = {"User-Agent": "Mozilla/5.0"}

def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=10)

def text(s):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", s))).strip()

def link(f):
    return re.search(r'https?://[^"\\ ]+', json.dumps(f)).group(0)

def slug_of(url):
    return urllib.parse.unquote(url.rstrip("/").rsplit("/", 1)[1])

# All India Radio drops the connection after a few dozen requests, so its pages are asked for
# 20 at a time in one request each.
def air_posts(slugs):
    found = {}
    for i in range(0, len(slugs), 20):
        part = slugs[i:i + 20]
        q = urllib.parse.urlencode({"slug": ",".join(part), "per_page": 20, "_fields": "date,slug,title,content"})
        for p in json.load(get("https://www.newsonair.gov.in/wp-json/wp/v2/posts?" + q)):
            found[urllib.parse.unquote(p["slug"])] = p
    return found

def check_site(f):
    url = link(f)
    try:
        return f"## {f['id']} [{get(url).status}] {url}"
    except Exception as e:
        return f"## {f['id']} {e} {url}"

facts = [f for f in month["facts"] if not only or f["id"] in only]
air = [f for f in facts if "newsonair.gov.in" in link(f)]
try:
    posts = air_posts([slug_of(link(f)) for f in air]) if air else {}
except Exception as e:
    print(f"All India Radio is not answering ({e}): {len(air)} facts not checked. Try again later.")
    air_down, air = air, []
else:
    air_down = []
for f in air:
    p = posts.get(slug_of(link(f)))
    if not p:
        print(f"## {f['id']} NO POST {link(f)}")
    else:
        print(f"## {f['id']} ({f['date']}) post {p['date'][:10]}: {text(p['title']['rendered'])}\n{text(p['content']['rendered'])[:chars]}")
with ThreadPoolExecutor(3) as pool:
    for line in pool.map(check_site, [f for f in facts if f not in air and f not in air_down]):
        print(line)
