#!/usr/bin/env python3
"""
Prove that the weekly copy can be used. Changes nothing on any live site or domain.

  restore_test.py fetch SITE OUT     take SITE's file from the newest complete copy
  restore_test.py domain [DOMAIN]    read the saved zone files with BIND's own parser, then
                                     compare one domain's saved records with the answers the
                                     internet gives today
  restore_test.py compare SITE DIR   compare a site rebuilt in DIR with the live one

`fetch` and `domain` need the sign-ins. `compare` needs none, and runs in a job that has
none, because it follows a build that runs the site's own packages.
"""
import concurrent.futures
import difflib
import html
import ipaddress
import json
import os
import re
import subprocess
import sys
import tempfile
import urllib.parse
import urllib.request
import zipfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import clouds  # noqa: E402
import copy_to_onedrive as job  # noqa: E402
from clouds import Problem  # noqa: E402
from copy_to_onedrive import log  # noqa: E402

DOMAIN_RE = re.compile(r"^[a-z0-9-]+(\.[a-z0-9-]+)+$")
TYPE_NUMBERS = {"A": 1, "NS": 2, "CNAME": 5, "MX": 15, "TXT": 16, "AAAA": 28, "SRV": 33, "CAA": 257}


def newest_copy(drive):
    dates = sorted((i["name"] for i in drive.children("Sites") if job.DATE_RE.match(i["name"])), reverse=True)
    for date in dates:
        note = drive.read_json(f"Sites/{date}/copy.json") or {}
        if note.get("made_by") == job.MADE_BY and note.get("status") == "complete":
            return date, note
    raise Problem("there is no complete copy to restore from")


def fetch(site, out):
    _, github, _, drive = job.connect()
    if not DOMAIN_RE.match(site):
        raise Problem("the site must be a plain domain name")
    repo = f"FFC-EX-{site}"
    # The next job receives this file as a public artifact.
    if github.one(f"/repos/{job.ORG}/{repo}")["private"] is not False:
        raise Problem("the restore test only uses a public repository")
    date, note = newest_copy(drive)
    if repo not in note["repositories"]:
        raise Problem("that site is not in the newest copy")
    drive.get(f"Sites/{date}/{repo}.bundle", out)
    log(f"Took {site} from the copy of {date}: {os.path.getsize(out) / 1e6:.1f} MB, checksum matches.")


# ---------------------------------------------------------------------------
# Domain
# ---------------------------------------------------------------------------
def compile_zone(name, text):
    """What a standard DNS server makes of the file: [(name, type, value)], or None if it
    refuses. A real host adds its own SOA and NS records, so stand-ins are added here."""
    with tempfile.TemporaryDirectory() as d:
        source, out = os.path.join(d, "in"), os.path.join(d, "out")
        with open(source, "w") as f:
            f.write(text + f"{name}. 300 IN SOA ns.invalid. host.invalid. 1 3600 600 86400 300\n")
            f.write(f"{name}. 300 IN NS ns.invalid.\n")
        done = subprocess.run(
            ["named-checkzone", "-i", "none", "-k", "ignore", "-n", "ignore", "-m", "ignore",
             "-M", "ignore", "-S", "ignore", "-D", "-o", out, name, source],
            capture_output=True,
        )
        if done.returncode:
            return None
        rows = []
        with open(out) as f:
            for line in f:
                part = line.split(None, 4)
                if len(part) == 5 and part[3] != "SOA" and "ns.invalid." not in part[4]:
                    rows.append((part[0].lower(), part[3], tidy_value(part[3], part[4].strip())))
        return rows


def unquote(value):
    """The text a TXT record carries, however it is quoted and cut up."""
    if not value.startswith('"'):
        return value.encode()
    out = b""
    for part in re.findall(r'"((?:[^"\\]|\\.)*)"', value, re.S):
        for m in re.finditer(r"\\(\d{3})|\\(.)|([^\\])", part, re.S):
            out += bytes([int(m[1])]) if m[1] else (m[2] or m[3]).encode()
    return out


def tidy_value(kind, value):
    if kind == "TXT":
        return unquote(value)
    if kind == "AAAA":
        return str(ipaddress.ip_address(value))
    if kind == "CAA":
        return value.replace('"', "").lower()
    return value.lower().rstrip(".") if kind in ("CNAME", "NS", "MX", "SRV") else value


def ask(name, kind):
    """What the public internet answers, from Google's resolver."""
    query = urllib.parse.urlencode({"name": name, "type": kind})
    status, _, data = clouds.http("GET", f"https://dns.google/resolve?{query}")
    if status != 200:
        raise Problem("the public DNS lookup did not answer")
    answers = [a for a in json.loads(data).get("Answer", []) if a["type"] == TYPE_NUMBERS[kind]]
    return {tidy_value(kind, a["data"]) for a in answers}


def compare_domain(rows, records):
    """Saved records against live answers, set by set. Records Cloudflare stands in front of
    answer with Cloudflare's own address, so those cannot be compared this way."""
    hidden = {(r["name"].lower() + ".", r["type"]) for r in records if r.get("proxied")}
    hidden |= {(name, kind) for name, _ in hidden for kind in ("A", "AAAA", "CNAME")}
    sets = {}
    for name, kind, value in rows:
        sets.setdefault((name, kind), set()).add(value)
    same, different, skipped = 0, 0, 0
    for (name, kind), saved in sets.items():
        if (name, kind) in hidden or kind not in TYPE_NUMBERS or "*" in name:
            skipped += 1
        elif ask(name, kind) == saved:
            same += 1
        else:
            different += 1
    return same, different, skipped


def unchanged(accounts, saved):
    """Are the records on Cloudflare still the ones that were saved?"""
    key = ("name", "type", "content", "priority", "proxied")
    live = accounts[saved["account"]].every(f"/zones/{saved['zone']['id']}/dns_records", 1000)
    return sorted(str([r.get(k) for k in key]) for r in live) == sorted(
        str([r.get(k) for k in key]) for r in saved["records"]
    )


def domain(wanted=None):
    _, _, accounts, drive = job.connect()
    date, _ = newest_copy(drive)
    with tempfile.TemporaryDirectory() as d:
        path = os.path.join(d, "domains.zip")
        drive.get(f"Domains/domains-{date}.zip", path)
        z = zipfile.ZipFile(path)
        zones = sorted(n[:-5] for n in z.namelist() if n.endswith(".zone"))
        compiled, refused = {}, 0
        for zone in zones:
            rows = compile_zone(zone.split("/")[1], z.read(zone + ".zone").decode())
            if rows is None:
                refused += 1
            else:
                compiled[zone] = rows
        log(f"Zone files in the copy of {date}: {len(zones)}. A standard DNS server reads {len(compiled)} as they are.")
        if refused:
            log(f"{refused} need a small change at another host, such as a CNAME on the bare domain.")
        if len(compiled) < len(zones) * 0.8:
            raise Problem("too many zone files cannot be read")

        def saved(zone):
            return {**json.loads(z.read(zone + ".json")), "account": zone.split("/")[0]}

        if wanted:
            picks = [x for x in compiled if x.split("/")[1] == wanted]
        else:
            # Busiest first, among domains in use whose answers come straight from the records.
            picks = sorted(
                (x for x in compiled if (s := saved(x))["zone"]["status"] == "active"
                 and not any(r.get("proxied") for r in s["records"])),
                key=lambda x: -len(compiled[x]),
            )
        for zone in picks[:10]:
            record = saved(zone)
            if not unchanged(accounts, record):
                continue
            same, different, skipped = compare_domain(compiled[zone], record["records"])
            log(f"One domain restored from its file: {same} sets of records match the live answers, {different} differ, {skipped} could not be compared.")
            if same == 0 or different:
                raise Problem("the restored domain does not match the live one")
            return
        raise Problem("no domain could be compared")


# ---------------------------------------------------------------------------
# Website
# ---------------------------------------------------------------------------
def words(page):
    page = re.sub(r"(?is)<(script|style|noscript|template)\b.*?</\1>", " ", page)
    return html.unescape(re.sub(r"(?s)<[^>]+>", " ", page)).split()


def compare(site, folder):
    if not DOMAIN_RE.match(site):
        raise Problem("the site must be a plain domain name")
    pages = []
    for root, _, names in os.walk(folder):
        for n in names:
            path = os.path.relpath(os.path.join(root, n), folder)
            if n == "index.html":
                pages.append((path, "/" + path[: -len("index.html")]))
            elif n.endswith(".html") and n not in ("404.html", "_not-found.html"):
                pages.append((path, "/" + path))
    pages = [p for p in pages if "_not-found" not in p[1] and p[1] not in ("/404/",)]
    if not any(address == "/" for _, address in pages):
        raise Problem("the rebuilt site has no home page")

    def check(page):
        path, address = page
        status, _, data = clouds.http(
            "GET", f"https://{site}{urllib.parse.quote(address)}", {"User-Agent": "ffc-restore-test"}
        )
        if status != 200:
            return address, 0
        with open(os.path.join(folder, path), encoding="utf-8") as f:
            ours = words(f.read())
        return address, difflib.SequenceMatcher(None, ours, words(data.decode("utf-8", "replace")), False).ratio()

    with concurrent.futures.ThreadPoolExecutor(6) as pool:
        results = sorted(pool.map(check, pages))
    good = [a for a, ratio in results if ratio >= 0.95]
    for address, ratio in results:
        if ratio < 0.95:
            log(f"  {address}: {ratio:.0%} the same as the live page")
    log(f"Rebuilt {site} from its copy: {len(good)} of {len(results)} pages read the same as the live site.")
    if "/" not in good or len(good) < len(results) * 0.9:
        raise Problem("the rebuilt site does not match the live one")


if __name__ == "__main__":
    job.main({"fetch": fetch, "domain": domain, "compare": compare}, sys.argv[1:])
