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
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=25)

def text(s):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", s))).strip()

def check(f):
    url = re.search(r'https?://[^"\\ ]+', json.dumps(f)).group(0)
    try:
        if "newsonair.gov.in" not in url:
            return f"## {f['id']} [{get(url).status}] {url}"
        slug = urllib.parse.unquote(url.rstrip("/").rsplit("/", 1)[1])
        q = urllib.parse.urlencode({"slug": slug, "_fields": "date,title,content"})
        posts = json.load(get("https://www.newsonair.gov.in/wp-json/wp/v2/posts?" + q))
        if not posts:
            return f"## {f['id']} NO POST {url}"
        return f"## {f['id']} ({f['date']}) post {posts[0]['date'][:10]}: {text(posts[0]['title']['rendered'])}\n{text(posts[0]['content']['rendered'])[:chars]}"
    except Exception as e:
        return f"## {f['id']} {e} {url}"

with ThreadPoolExecutor(6) as pool:
    for line in pool.map(check, [f for f in month["facts"] if not only or f["id"] in only]):
        print(line)
