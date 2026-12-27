#!/usr/bin/env python3
"""
Report how many people visited one old site, month by month, from the visitor
statistics cPanel (AWStats) saved inside the account's final backup.

  traffic_history.py DOMAIN < archive.tar.gz

Reads the .tar.gz as a stream, so nothing is written to disk. The log of this
repository is public, so it prints totals only: months, counts, the site's own
public page addresses, and the kind of place visitors came from. It never prints
a visitor's address, a search phrase, a full referring link, or an account name.
"""
import re
import sys
import tarfile
import urllib.parse
from collections import Counter

LIMIT = 64 << 20
PAGE = re.compile(r"^/(?:[a-z0-9-]{1,60}/){0,3}$")
HIDE = re.compile(r"^/(?:wp-|cgi-|cpsess|\.|author/|feed/|xmlrpc|admin|login)")
SEARCH = re.compile(r"(?:^|\.)(?:google|bing|yahoo|duckduckgo|ecosia|yandex|baidu|ask|aol|brave)\.", re.I)
SOCIAL = re.compile(r"(?:^|\.)(?:facebook|instagram|t\.co|twitter|x|linkedin|pinterest|reddit|youtube|nextdoor)(?:\.|$)", re.I)
# Plugins that keep their own visitor counts in the site's database.
COUNTERS = {
    "wp-statistics", "koko-analytics", "burst-statistics", "independent-analytics", "jetpack",
    "google-site-kit", "google-analytics-for-wordpress", "matomo", "slimstat", "statify",
}


def sections(text):
    """{section name: [line fields]} from an AWStats data file."""
    out, name = {}, None
    for line in text.splitlines():
        if line.startswith("BEGIN_"):
            name = line.split()[0][6:]
            out[name] = []
        elif line.startswith("END_"):
            name = None
        elif name and line.strip() and not line.startswith("#"):
            out[name].append(line.split())
    return out


def num(fields, i):
    try:
        return int(fields[i])
    except (IndexError, ValueError):
        return 0


def kind_of(link, domain):
    host = (urllib.parse.urlsplit(link if "//" in link else "//" + link).hostname or "").lower()
    if not host or host == domain or host.endswith("." + domain):
        return None
    if SEARCH.search(host):
        return "search engines"
    return "social media" if SOCIAL.search(host) else "other sites"


def month_facts(text, domain):
    s = sections(text)
    general = {f[0]: f for f in s.get("GENERAL", [])}
    hours = s.get("TIME", [])
    pages, came = Counter(), Counter()
    for f in s.get("SIDER", []):
        path = f[0].split("?")[0].lower()
        path = "/" if path in ("/index.php", "/index.html") else path
        if PAGE.match(path) and not HIDE.match(path):
            pages[path] += num(f, 1)
    for f in s.get("SEREFERRALS", []):
        came["search engines"] += num(f, 1)
    for f in s.get("PAGEREFS", []):
        kind = kind_of(f[0], domain)
        if kind:
            came[kind] += num(f, 1)
    for f in s.get("ORIGIN", []):
        if f[0] == "From0":
            came["typed in or bookmarked"] += num(f, 1)
    return {
        "visits": num(general.get("TotalVisits", []), 1),
        "visitors": num(general.get("TotalUnique", []), 1),
        "pages": sum(num(f, 1) for f in hours),
        "robots": sum(num(f, 4) for f in hours),
        "top": pages,
        "came": came,
    }


def read(stream, domain):
    """Walk the archive once: {(year, month): [facts]}, raw log count, plugins."""
    stats = re.compile(r"^homedir/tmp/awstats/(?:ssl/)?awstats(\d\d)(\d{4})\." + re.escape(domain) + r"\.txt$")
    plugin = re.compile(r"/wp-content/plugins/([a-z0-9-]+)/")
    months, raw, plugins = {}, 0, set()
    with tarfile.open(fileobj=stream, mode="r|gz") as tar:
        for m in tar:
            name = m.name[2:] if m.name.startswith("./") else m.name
            rel = name.split("/", 1)[1] if "/" in name else ""
            if not m.isfile():
                continue
            if rel.startswith("homedir/logs/") and rel.endswith(".gz"):
                raw += 1
            p = plugin.search(rel)
            if p and p[1] in COUNTERS:
                plugins.add(p[1])
            hit = stats.match(rel)
            if hit and m.size < LIMIT:
                text = tar.extractfile(m).read().decode("utf-8", "replace")
                months.setdefault((hit[2], hit[1]), []).append(month_facts(text, domain))
    return months, raw, plugins


def report(domain, months, raw, plugins):
    out = [f"## Visitors to {domain}, from the old host's own statistics", ""]
    if not months:
        out.append("The backup holds no saved visitor statistics for this site.")
    else:
        out += [
            "Pages leaves out robots the host recognised, but not robots posing as browsers.",
            "Unique visitors is per month, so months cannot be added up.",
            "",
            "| Month | Visits | Unique visitors | Pages viewed | Pages loaded by robots and errors |",
            "| --- | ---: | ---: | ---: | ---: |",
        ]
        years = {}
        for (y, mo), parts in sorted(months.items()):
            row = [sum(p[k] for p in parts) for k in ("visits", "visitors", "pages", "robots")]
            out.append(f"| {y}-{mo} | " + " | ".join(f"{n:,}" for n in row) + " |")
            year = years.setdefault(y, {"n": 0, "visits": 0, "pages": 0, "top": Counter(), "came": Counter()})
            year["n"] += 1
            year["visits"] += row[0]
            year["pages"] += row[2]
            for p in parts:
                year["top"].update(p["top"])
                year["came"].update(p["came"])
        for y, t in sorted(years.items()):
            out += ["", f"### {y} ({t['n']} months): {t['visits']:,} visits, {t['pages']:,} pages", ""]
            out.append("Most viewed: " + (", ".join(f"{p} {n:,}" for p, n in t["top"].most_common(10)) or "not recorded"))
            out.append("")
            out.append("Came from: " + (", ".join(f"{k} {n:,}" for k, n in t["came"].most_common()) or "not recorded"))
    out += ["", f"Raw visitor logs also in the backup: {raw} files (not opened)."]
    out.append("Plugins that keep their own counts: " + (", ".join(sorted(plugins)) or "none") + ".")
    return "\n".join(out)


def main(argv):
    if len(argv) != 1 or not re.match(r"^[a-z0-9][a-z0-9.-]*\.[a-z]{2,}$", argv[0]):
        print("::error::usage: traffic_history.py DOMAIN < archive.tar.gz", file=sys.stderr)
        raise SystemExit(1)
    print(report(argv[0], *read(sys.stdin.buffer, argv[0])))


if __name__ == "__main__":
    main(sys.argv[1:])
