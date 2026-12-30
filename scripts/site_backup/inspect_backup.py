#!/usr/bin/env python3
"""
Say which sites a cPanel, DirectAdmin or Hostinger account backup holds.

Reads a .tar.gz on stdin (or a path) as a stream, so nothing is written to disk.
Prints domain names, their folder, and what kind of site each one is. It never
prints account names, mail addresses, database names, or file contents, because
the log of this repository is public.
"""
import re
import sys
import tarfile

SMALL = 262144


def norm(name):
    return name[2:] if name.startswith("./") else name


def yaml_value(text, key):
    m = re.search(rf"^{key}:\s*['\"]?([^'\"\n]+)", text, re.M)
    return m.group(1).strip() if m else ""


def yaml_block(text, key):
    """Children of a top-level key in cPanel's simple userdata/main file."""
    m = re.search(rf"^{key}:[ \t]*\n((?:[ \t]+.*\n?|- .*\n?)*)", text, re.M)
    return [ln.strip() for ln in m.group(1).splitlines() if ln.strip()] if m else []


def scan(stream):
    """Walk the archive once. Returns (userdata texts, per-folder facts)."""
    texts, wp, files, homepages = {}, {}, {}, set()
    with tarfile.open(fileobj=stream, mode="r|gz") as tar:
        for m in tar:
            name = norm(m.name)
            rel = name.split("/", 1)[1] if "/" in name else ""
            if m.isfile() and rel.startswith("userdata/") and m.size < SMALL:
                texts[rel[9:]] = tar.extractfile(m).read().decode("utf-8", "replace")
                continue
            if not m.isfile():
                continue
            # cPanel: <backup>/homedir/<path>. DirectAdmin: domains/<d>/public_html/<path>.
            if rel.startswith("homedir/"):
                path = rel[8:]
            elif name.startswith("domains/"):
                path = name
            # Hostinger: the same layout, but below the account's home folder.
            elif re.match(r"^(?:[^/]+/){1,3}domains/[^/]+/public_html/", name):
                path = name[name.index("domains/"):]
            else:
                continue
            top = path.rsplit("/", 1)[0] if "/" in path else ""
            files[top] = files.get(top, 0) + 1
            base = path.rsplit("/", 1)[-1]
            if base in ("index.php", "index.html", "index.htm"):
                homepages.add(top)
            if path.endswith("wp-includes/version.php") and m.size < SMALL:
                body = tar.extractfile(m).read().decode("utf-8", "replace")
                v = re.search(r"\$wp_version\s*=\s*'([0-9.]+)", body)
                wp[path[: -len("/wp-includes/version.php")]] = v.group(1) if v else "?"
    return texts, wp, files, homepages


def domains(texts, files):
    """[(domain, kind, folder, php)] with the folder relative to the home folder."""
    out = []

    def add(domain, kind, owner=None):
        """`owner` is the subdomain that holds an addon domain's settings."""
        t = texts.get(owner or domain) or texts.get((owner or domain) + "_SSL") or ""
        root = yaml_value(t, "documentroot")
        folder = re.sub(r"^/home\d*/[^/]+/", "", root)
        out.append((domain, kind, folder, yaml_value(t, "phpversion")))

    main = texts.get("main", "")
    if main:
        primary = yaml_value(main, "main_domain")
        if primary:
            add(primary, "main")
        for ln in yaml_block(main, "addon_domains"):
            name, _, owner = ln.partition(":")
            add(name.strip(" '\"-"), "addon", owner.strip(" '\""))
        for ln in yaml_block(main, "sub_domains"):
            add(ln.strip(" '\"-"), "subdomain")
        for ln in yaml_block(main, "parked_domains"):
            out.append((ln.strip(" '\"-"), "alias of main", "", ""))
    seen = {d for d, *_ in out}
    for top in sorted(files):
        m = re.match(r"^domains/([^/]+)/public_html(?:$|/)", top)
        if m and m.group(1) not in seen:
            seen.add(m.group(1))
            out.append((m.group(1), "domain", f"domains/{m.group(1)}/public_html", ""))
    return [r for r in out if re.match(r"^[A-Za-z0-9*.-]+\.[A-Za-z0-9-]+$", r[0])]


def describe(folder, kind, wp, files, homepages):
    if kind == "alias of main":
        return "alias", 0
    n = sum(c for t, c in files.items() if t == folder or t.startswith(folder + "/"))
    if folder in wp:
        return f"WordPress {wp[folder]}", n
    nested = sorted(t for t in wp if t.startswith(folder + "/"))
    if folder in homepages:
        note = f", WordPress in /{nested[0][len(folder) + 1:]}" if nested else ""
        return f"other site{note}", n
    return ("no home page" if n else "empty"), n


def main(argv):
    stream = open(argv[0], "rb") if argv else sys.stdin.buffer
    texts, wp, files, homepages = scan(stream)
    rows = domains(texts, files)
    if not rows:
        print("| (no domains found) | | | | |")
    for domain, kind, folder, php in rows:
        what, n = describe(folder, kind, wp, files, homepages)
        print(f"| {domain} | {kind} | {folder} | {what} | {n} | {php} |")


if __name__ == "__main__":
    main(sys.argv[1:])
