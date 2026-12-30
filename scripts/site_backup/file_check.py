#!/usr/bin/env python3
"""
Compare a restored site's program files with the published originals.

Reads files only and never runs one. WordPress and most plugins publish a list
of checksums; a file that differs from the list, or that no list names, is
counted, and so are program files in places that should hold only pictures.
The log of this repository is public, so it prints counts and file paths, never
a file's contents, a setting or an account.
"""
import hashlib
import json
import os
import re
import urllib.request

PHP = re.compile(r"\.(?:php\d?|phtml|phar|pht|inc|suspected)$", re.I)
# Ways to run text as a program that ordinary plugins have no reason to combine.
ODD = {
    "runs hidden text": re.compile(
        rb"(?:eval|assert|create_function|preg_replace)\s*\(\s*(?:@|\\?)*(?:base64_decode|gzinflate|gzuncompress|str_rot13|strrev|rawurldecode|hex2bin|convert_uudecode|\$_(?:POST|GET|REQUEST|COOKIE|SERVER))", re.I),
    "runs what a visitor sends": re.compile(
        rb"(?:system|exec|shell_exec|passthru|popen|proc_open|include|require)(?:_once)?\s*\(?\s*@?\$_(?:POST|GET|REQUEST|COOKIE)", re.I),
    "calls a name a visitor sends": re.compile(rb"\$_(?:POST|GET|REQUEST|COOKIE)\s*\[[^\]]{1,40}\]\s*\(", re.I),
    "long escaped text": re.compile(rb"(?:\\x[0-9a-f]{2}){60,}", re.I),
}
LISTING = 25


def get_json(url):
    try:
        with urllib.request.urlopen(url, timeout=60) as r:
            return json.load(r)
    except (OSError, ValueError):
        return None


def md5(path):
    h = hashlib.md5()  # the published lists are MD5
    with open(path, "rb") as f:
        for part in iter(lambda: f.read(1 << 20), b""):
            h.update(part)
    return h.hexdigest()


def walk(top):
    for d, _, names in os.walk(top):
        for n in names:
            p = os.path.join(d, n)
            if os.path.isfile(p) and not os.path.islink(p):
                yield p


def header(path, key):
    try:
        text = open(path, encoding="utf-8", errors="replace").read(8192)
    except OSError:
        return ""
    m = re.search(r"^[ \t/*#@]*" + key + r":(.*)$", text, re.M | re.I)
    return m[1].strip() if m else ""


def show(title, paths, log):
    log(f"  {title}: {len(paths)}")
    for p in sorted(paths)[:LISTING]:
        log(f"    {p}")


def core(root, log):
    v = ""
    vf = os.path.join(root, "wp-includes", "version.php")
    if os.path.isfile(vf):
        m = re.search(r"\$wp_version\s*=\s*'([^']+)'", open(vf, errors="replace").read())
        v = m[1] if m else ""
    data = get_json(f"https://api.wordpress.org/core/checksums/1.0/?version={v}&locale=en_US") if re.match(r"^[\w.-]+$", v) else None
    sums = (data or {}).get("checksums") or {}
    if not sums:
        log(f"  WordPress {v}: no published list to compare with")
        return
    changed, extra = [], []
    for rel, want in sums.items():
        p = os.path.join(root, rel)
        if not rel.startswith("wp-content/") and os.path.isfile(p) and md5(p) != want:
            changed.append(rel)
    for p in walk(root):
        rel = os.path.relpath(p, root)
        if rel.startswith("wp-content" + os.sep) or rel in sums or rel == "wp-config.php":
            continue
        if PHP.search(rel) or rel.startswith(("wp-admin/", "wp-includes/")):
            extra.append(rel)
    log(f"  WordPress {v}: {len(sums)} files on the published list")
    show("WordPress files that differ", changed, log)
    show("program files WordPress doesn't ship", extra, log)


def plugins(root, log):
    top = os.path.join(root, "wp-content", "plugins")
    for slug in sorted(os.listdir(top)) if os.path.isdir(top) else []:
        base = os.path.join(top, slug)
        if not os.path.isdir(base):
            if PHP.search(slug) and slug not in ("index.php", "hello.php"):
                log(f"  loose program file in plugins: {slug}")
            continue
        version = ""
        for n in sorted(os.listdir(base)):
            p = os.path.join(base, n)
            if n.endswith(".php") and os.path.isfile(p) and header(p, "Plugin Name"):
                version = header(p, "Version")
                break
        ok = re.match(r"^[\w.-]+$", slug) and re.match(r"^[\w.-]+$", version or "")
        data = get_json(f"https://downloads.wordpress.org/plugin-checksums/{slug}/{version}.json") if ok else None
        files = (data or {}).get("files")
        if not files:
            log(f"  plugin {slug} {version}: no published list to compare with")
            continue
        changed, extra = [], []
        for p in walk(base):
            rel = os.path.relpath(p, base)
            want = files.get(rel)
            if want is None:
                if PHP.search(rel):
                    extra.append(f"{slug}/{rel}")
            else:
                sums = want.get("md5")
                if md5(p) not in (sums if isinstance(sums, list) else [sums]):
                    changed.append(f"{slug}/{rel}")
        log(f"  plugin {slug} {version}: {len(changed)} differ, {len(extra)} extra program files")
        for p in sorted(p for p in changed if PHP.search(p))[:8] + sorted(extra)[:8]:
            log(f"    {p}")


def check(root, log):
    log("File check (read only):")
    core(root, log)
    plugins(root, log)
    for sub in ("themes", "mu-plugins"):
        top = os.path.join(root, "wp-content", sub)
        log(f"  {sub}: {', '.join(sorted(os.listdir(top))) if os.path.isdir(top) else 'none'}")
    up = os.path.join(root, "wp-content", "uploads")
    show("program files among the uploads", [os.path.relpath(p, up) for p in walk(up)
                                             if PHP.search(p) and os.path.getsize(p) > 60], log)
    loose = os.path.join(root, "wp-content")
    show("loose program files in wp-content", [n for n in os.listdir(loose) if PHP.search(n) and n != "index.php"]
         if os.path.isdir(loose) else [], log)
    hits = {k: [] for k in ODD}
    servers = []
    for p in walk(root):
        rel = os.path.relpath(p, root)
        if os.path.basename(p) in (".htaccess", ".user.ini", "php.ini"):
            text = open(p, errors="replace").read()
            if re.search(r"auto_(?:prepend|append)_file|HTTP_(?:USER_AGENT|REFERER).*(?:google|bing|yahoo)|RewriteRule .*https?://", text, re.I):
                servers.append(rel)
            continue
        if os.path.getsize(p) > 3_000_000:
            continue
        ext = os.path.splitext(p)[1].lower()
        if not PHP.search(p) and ext not in (".ico", ".jpg", ".jpeg", ".png", ".gif", ".txt", ".html", ""):
            continue
        data = open(p, "rb").read()
        if not PHP.search(p) and b"<?php" not in data:
            continue
        if not PHP.search(p):
            hits.setdefault("program text inside another kind of file", []).append(rel)
        for k, rx in ODD.items():
            if rx.search(data):
                hits[k].append(rel)
    show("server settings that load or send elsewhere", servers, log)
    for k, v in hits.items():
        show(k, v, log)
