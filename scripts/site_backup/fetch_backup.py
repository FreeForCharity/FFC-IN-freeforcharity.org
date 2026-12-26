#!/usr/bin/env python3
"""
Read one old-host site backup from the FFC backup drive. READ ONLY: this file
only ever issues GET requests to Microsoft Graph.

  fetch_backup.py list HOST              list the archives under 1-Backups/<HOST>
  fetch_backup.py get HOST FILE OUT      download one archive to OUT
  fetch_backup.py stream HOST FILE       write one archive to stdout

Stdlib only. Needs GRAPH_TOKEN and DRIVE_BASE in the environment (the same
app-only identity as cpanel-softaculous-backup-sync.yml).
"""
import json
import os
import re
import shutil
import sys
import urllib.parse
import urllib.request

GRAPH = "https://graph.microsoft.com/v1.0"
ROOT = "/1-Backups"
# Folders this tool may read. Everything else on the drive is out of reach.
# Hostinger keeps one folder per hosting account, each with one site archive and
# its databases as separate .sql.gz files.
HOSTS = (
    "HostPapa",
    "InterServer DirectAdmin/2026-12-06",
    "Krystal",
    "Hostinger/u278359787",
)
FILE_RE = re.compile(r"^[A-Za-z0-9._-]+\.tar\.gz$")
DB_RE = re.compile(r"^[A-Za-z0-9_-]+\.\d{14}\.sql\.gz$")


def die(msg):
    print(f"::error::{msg}", file=sys.stderr)
    raise SystemExit(1)


def drive():
    base = "/" + os.environ.get("DRIVE_BASE", "").strip().strip("/")
    if not re.match(r"^/(drives|users)/", base):
        die("DRIVE_BASE must be /drives/<id> or /users/<upn>/drive")
    return base


def check(host, name=None):
    if host not in HOSTS:
        die("That host folder is not on the allow list")
    if name is None or FILE_RE.match(name):
        return
    if not (host.startswith("Hostinger/") and DB_RE.match(name)):
        die("That is not a .tar.gz archive name")


def item_url(host, name=""):
    path = f"{ROOT}/{host}" + (f"/{name}" if name else "")
    return f"{GRAPH}{drive()}/root:{urllib.parse.quote(path)}:"


def graph_get(url):
    req = urllib.request.Request(
        url, headers={"Authorization": f"Bearer {os.environ['GRAPH_TOKEN']}"}
    )
    return urllib.request.urlopen(req, timeout=120)


def listing(host):
    check(host)
    url = item_url(host) + "/children?$select=name,size,file&$top=200"
    out = []
    while url:
        with graph_get(url) as r:
            page = json.load(r)
        out += [(i["name"], i["size"]) for i in page["value"] if FILE_RE.match(i["name"])]
        url = page.get("@odata.nextLink")
    return sorted(out)


def open_archive(host, name):
    """Open the archive body. The pre-signed download address is never printed,
    and the bearer token is not sent to it."""
    check(host, name)
    with graph_get(item_url(host, name)) as r:
        meta = json.load(r)
    url = meta.get("@microsoft.graph.downloadUrl")
    if not url:
        die("Graph gave no download address for that archive")
    return urllib.request.urlopen(url, timeout=120), meta["size"]


def main(argv):
    if len(argv) == 2 and argv[0] == "list":
        for name, size in listing(argv[1]):
            print(f"{size}\t{name}")
    elif len(argv) == 4 and argv[0] == "get":
        body, size = open_archive(argv[1], argv[2])
        with body, open(argv[3], "wb") as f:
            shutil.copyfileobj(body, f, 1 << 20)
        got = os.path.getsize(argv[3])
        if got != size:
            die(f"Download is {got} bytes, OneDrive says {size}")
        print(f"Downloaded {argv[2]}: {got} bytes")
    elif len(argv) == 3 and argv[0] == "stream":
        body, _ = open_archive(argv[1], argv[2])
        with body:
            shutil.copyfileobj(body, sys.stdout.buffer, 1 << 20)
    else:
        die("usage: list HOST | get HOST FILE OUT | stream HOST FILE")


if __name__ == "__main__":
    main(sys.argv[1:])
