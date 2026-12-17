"""Makes work/<slug>.html for every case study: a copy of project.html with that case study's
title, description and share image in the head, so shared links get their own preview.
Run from the site folder after changing js/projects.js or project.html:  python tools/make_share_pages.py
(The share images in assets/og/ are made separately; a case study without one uses the home snapshot.)"""
import json, os, re, subprocess, html
BASE = "https://nopharshalom.github.io/portfolio/"
src = open("project.html", encoding="utf-8").read()
js = subprocess.run(["node", "-e", "global.window={};require('./js/projects.js');"
    "console.log(JSON.stringify(window.PROJECTS.filter(p=>!p.placeholder)))"], capture_output=True, encoding="utf-8", check=True).stdout
os.makedirs("work", exist_ok=True)
for p in json.loads(js):
    slug = p["slug"]; url = f"{BASE}work/{slug}.html"
    title = f'{p["title"]} · Nophar Shalom'
    desc = (p.get("summary") or p.get("subtitle") or "").replace("**", "")
    img = f"{BASE}assets/og/{slug}.jpg" if os.path.exists(f"assets/og/{slug}.jpg") else f"{BASE}assets/og-image.jpg"
    s = src
    s = s.replace("<head>", '<head>\n  <base href="../">', 1)
    s = re.sub(r"<title>[^<]*</title>", f"<title>{html.escape(title)}</title>", s, 1)
    for prop, val in [("og:title", title), ("og:description", desc), ("og:url", url), ("og:image", img),
                      ("og:image:alt", p.get("fullTitle") or p["title"])]:
        s = re.sub(rf'(<meta property="{prop}" content=")[^"]*(">)', lambda m: m.group(1) + html.escape(val) + m.group(2), s, 1)
    for name, val in [("description", desc), ("twitter:title", title), ("twitter:description", desc), ("twitter:image", img)]:
        s = re.sub(rf'(<meta name="{name}" content=")[^"]*(">)', lambda m: m.group(1) + html.escape(val) + m.group(2), s, 1)
    s = s.replace('<meta property="og:type" content="website">', '<meta property="og:type" content="article">', 1)
    s = s.replace('href="#contact"', f'href="work/{slug}.html#contact"')
    s = s.replace("<script src=\"js/project.js", f"<script>window.PROJECT_SLUG = {json.dumps(slug)};</script>\n  <script src=\"js/project.js", 1)
    open(f"work/{slug}.html", "w", encoding="utf-8").write(s)
    print(slug)
