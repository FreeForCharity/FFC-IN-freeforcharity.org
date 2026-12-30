#!/usr/bin/env python3
"""
Turn a capture from restore_capture.py into a folder of static files.

  capture_to_site.py CAPTURE_DIR SITE_DIR

Links to the site's own domain become root-relative. SITE_DIR has the shape of
a clone made by clone-site-static.mjs in FFC-Cloudflare-Automation, so
integrate-clone-into-nextjs.mjs there can put it into an FFC-EX repo.
"""
import json
import os
import re
import shutil
import sys
import urllib.parse


def target(path, ctype):
    path = urllib.parse.unquote(path)
    # A plugin can link to its own files as "src/../dist/x.css".
    path = os.path.normpath(path) + ("/" if path.endswith("/") and path != "/" else "")
    if ".." in path.split("/") or not path.startswith("/"):
        raise SystemExit(f"Unsafe path in capture: {path}")
    if "html" in ctype and not re.search(r"\.html?$", path, re.I):
        path = path.rstrip("/") + "/index.html"
    return path.lstrip("/")


def main(argv):
    src, dst = argv
    cap = json.load(open(os.path.join(src, "capture.json")))
    domain = re.escape(cap["info"]["domain"])
    own = re.compile(
        r"(?:https?:)?((?:\\?/){2})(?:www\.)?" + domain + r"(?::\d+)?(?=[\\/\"'?#&)\s<]|$)", re.I
    )
    made, moved = 0, []
    for p in cap["pages"]:
        if p.get("to"):
            moved.append((p["path"], p["to"]))
        if not p.get("file") or p.get("unlinked"):
            continue
        out = os.path.join(dst, target(p["path"], p["type"]))
        if os.path.isdir(out):
            continue
        os.makedirs(os.path.dirname(out), exist_ok=True)
        srcf = os.path.join(src, "files", p["file"])
        if re.search(r"html|css|javascript|json|xml", p["type"]):
            text = open(srcf, encoding="utf-8", errors="surrogateescape").read()
            # A bare link to the domain has no path left, so it becomes "/".
            text = own.sub(lambda m: "" if text[m.end() : m.end() + 1] in ("/", "\\") else "/", text)
            open(out, "w", encoding="utf-8", errors="surrogateescape").write(text)
        else:
            shutil.copy(srcf, out)
        made += 1
    if os.path.isfile(os.path.join(src, "files", "404")):
        text = open(os.path.join(src, "files", "404"), encoding="utf-8", errors="surrogateescape").read()
        text = own.sub(lambda m: "" if text[m.end() : m.end() + 1] in ("/", "\\") else "/", text)
        open(os.path.join(dst, "404.html"), "w", encoding="utf-8", errors="surrogateescape").write(text)
    print(f"{made} files written")
    for a, b in moved:
        print(f"redirect {a} -> {b}")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    main(sys.argv[1:])
