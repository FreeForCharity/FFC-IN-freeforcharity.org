#!/usr/bin/env python3
"""
Keep one site's own folder from a Hostinger account backup.

  fetch_backup.py stream HOST FILE | hostinger_slim.py DOMAIN OUT.tar.gz

A Hostinger archive holds the whole account and can be larger than the runner's
disk, so it is read as a stream and only domains/<DOMAIN>/public_html is written
out. Old backups, caches and database files inside that folder are left behind.
A file GitHub would refuse (over 95 MB, such as a sermon recording) is replaced
by a short note of its size, so the capture can list it.

The log of this repository is public, so only counts and sizes are printed.
"""
import io
import re
import sys
import tarfile

MAX_FILE = 95 * 1024 * 1024
TOO_LARGE = b"FFC-TOO-LARGE "
SKIP = re.compile(
    r"^wp-content/(?:cache|upgrade|upgrade-temp-backup|updraft|ai1wm-backups|backups?[^/]*"
    r"|backup-db|wpvividbackups|et-cache|debug\.log)(?:/|$)|\.(?:zip|tar|t?gz|sql|wpress|bak)$",
    re.I,
)


def norm(name):
    return name[2:] if name.startswith("./") else name


def wanted(member, domain):
    """The path inside the site's folder, or None to leave the file behind."""
    name = norm(member.name)
    hit = re.search(r"(?:^|/)domains/" + re.escape(domain) + r"/public_html/(.+)$", name)
    if not hit or name.startswith("/") or ".." in name.split("/"):
        return None
    rel = hit[1].rstrip("/")
    if not (member.isfile() or member.isdir()) or SKIP.search(rel):
        return None
    return rel


def main(argv):
    if len(argv) != 2 or not re.match(r"^[a-z0-9.-]+\.[a-z]{2,}$", argv[0]):
        raise SystemExit("usage: hostinger_slim.py DOMAIN OUT.tar.gz < ARCHIVE")
    domain, out = argv
    kept = size = large = 0
    with tarfile.open(fileobj=sys.stdin.buffer, mode="r|gz") as src, \
            tarfile.open(out, "w:gz", compresslevel=1) as dst:
        for m in src:
            rel = wanted(m, domain)
            if rel is None:
                continue
            m.name = f"domains/{domain}/public_html/{rel}"
            m.pax_headers = {}
            if m.isdir():
                dst.addfile(m)
                continue
            if m.size > MAX_FILE:
                note = TOO_LARGE + str(m.size).encode()
                m.size, large = len(note), large + 1
                dst.addfile(m, io.BytesIO(note))
            else:
                dst.addfile(m, src.extractfile(m))
            kept += 1
            size += m.size
    if not kept:
        raise SystemExit(f"::error::{domain} is not in this backup")
    print(f"Kept {kept} files ({size >> 20} MB). {large} larger than 95 MB were only noted.")


if __name__ == "__main__":
    main(sys.argv[1:])
