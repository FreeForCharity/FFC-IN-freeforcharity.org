#!/usr/bin/env python3
"""
Restore one site from a cPanel or Hostinger account backup on a throwaway
machine, visit it the way a stranger would, and save what the server answers.

  restore_capture.py ARCHIVE DOMAIN OUTDIR            cPanel account backup
  restore_capture.py ARCHIVE DOMAIN OUTDIR DB.sql.gz  Hostinger: the site from
                                                      hostinger_slim.py + database

What leaves this script is only OUTDIR, which holds the pages, images, styles
and scripts an anonymous visitor could already load from the public site. The
database, wp-config.php, mail, form entries and user records stay in a private
working folder that is removed at the end. Before OUTDIR is accepted, it is
searched for the site's own secrets, and for PHP source.

The restored WordPress runs in a container network with no way out, so old
plugin code cannot send mail, call home, or see the runner's credentials.

Needs docker and python3. No pip installs.
"""
import gzip
import hashlib
import html
import http.client
import json
import os
import re
import secrets
import shutil
import subprocess
import sys
import tarfile
import tempfile
import time
import urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import file_check  # noqa: E402
from hostinger_slim import TOO_LARGE, wanted  # noqa: E402
from inspect_backup import domains, norm  # noqa: E402

DB_IMAGE = "mariadb:11"
MAX_URLS = 6000
MAX_BYTES = 900 * 1024 * 1024
# Author archives are left out too: they publish WordPress sign-in names.
SKIP_PATH = re.compile(
    r"^/(author|wp-admin|wp-login\.php|wp-json|xmlrpc\.php|wp-cron\.php|wp-comments-post\.php"
    r"|wp-config[^/]*|cgi-bin|\.git|\.env)|/(feed|embed|trackback)/?$|/comment-page-\d+",
    re.I,
)
REWRITE = """<IfModule mod_rewrite.c>
RewriteEngine On
RewriteBase /
RewriteRule ^index\\.php$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.php [L]
</IfModule>
"""


def log(msg):
    print(msg, flush=True)


def die(msg):
    log(f"::error::{msg}")
    raise SystemExit(1)


def run(cmd, **kw):
    """Run a command. On failure name the step, never the arguments or output,
    which can hold values from the backup."""
    p = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, **kw)
    if p.returncode:
        die(f"Step failed: {' '.join(cmd[:2])} (exit {p.returncode})")
    return p.stdout


def safe_members(tar):
    """Regular files and folders that stay inside the target. Links are dropped:
    cPanel homes hold links to paths outside the account."""
    for m in tar:
        name = norm(m.name)
        parts = name.split("/")
        if name.startswith("/") or ".." in parts or not (m.isfile() or m.isdir()):
            continue
        rel = name.split("/", 1)[1] if "/" in name else ""
        if not re.match(r"^(userdata/|mysql/|homedir/)", rel):
            continue
        # Mail and account settings are never needed, so they are never unpacked.
        if re.match(r"^homedir/(mail|etc|\.|ssl|logs|tmp|softaculous_backups|backups?/)", rel):
            continue
        m.name = rel
        m.mode = 0o755 if m.isdir() else 0o644
        m.uid = m.gid = 0
        m.uname = m.gname = ""
        yield m


def define(cfg, key):
    m = re.search(
        r"^[^\n#/*]*define\s*\(\s*['\"]" + key + r"['\"]\s*,\s*(?:'((?:[^'\\]|\\.)*)'|\"((?:[^\"\\]|\\.)*)\"|(\w+))",
        cfg,
        re.M,
    )
    return next((g for g in m.groups() if g is not None), "") if m else ""


class Site:
    def __init__(self, archive, domain, out, database=None):
        self.domain, self.out, self.database = domain, out, database
        self.work = tempfile.mkdtemp(prefix="ffc-restore-")
        os.chmod(self.work, 0o711)
        self.id = "ffc" + secrets.token_hex(4)
        self.secrets = set()
        self.seeds, self.info = [], {}
        self.archive = archive

    # --- unpack -------------------------------------------------------------
    def unpack_hostinger(self):
        """The site's folder, and its database from the file beside the archive,
        which is named <database>.<time>.sql.gz."""
        folder = f"domains/{self.domain}/public_html"
        self.docroot = os.path.join(os.path.realpath(self.work), "homedir", folder)
        with tarfile.open(self.archive, "r:gz") as tar:
            for m in tar:
                rel = wanted(m, self.domain)
                if rel is None:
                    continue
                m.name = f"homedir/{folder}/{rel}"
                m.mode = 0o755 if m.isdir() else 0o644
                m.uid = m.gid = 0
                m.uname = m.gname = ""
                tar.extract(m, self.work, set_attrs=True, numeric_owner=True)
        if not os.path.isdir(self.docroot):
            die(f"{self.domain} is not in this backup")
        os.makedirs(os.path.join(self.work, "mysql"))
        name = os.path.basename(self.database).split(".", 1)[0]
        with gzip.open(self.database, "rb") as src, \
                open(os.path.join(self.work, "mysql", name + ".sql"), "wb") as dst:
            shutil.copyfileobj(src, dst, 1 << 20)
        self.php = "8.1"
        log(f"Site folder: {folder} (Hostinger), PHP {self.php}")

    def unpack(self):
        if self.database:
            return self.unpack_hostinger()
        with tarfile.open(self.archive, "r:gz") as tar:
            for m in safe_members(tar):
                tar.extract(m, self.work, set_attrs=True, numeric_owner=True)
        ud = os.path.join(self.work, "userdata")
        texts = {}
        for name in os.listdir(ud) if os.path.isdir(ud) else []:
            p = os.path.join(ud, name)
            if os.path.isfile(p):
                texts[name] = open(p, encoding="utf-8", errors="replace").read()
        rows = {d: (kind, folder, php) for d, kind, folder, php in domains(texts, {})}
        if self.domain not in rows:
            die(f"{self.domain} is not in this backup. It holds: {', '.join(sorted(rows))}")
        kind, folder, php = rows[self.domain]
        self.docroot = os.path.realpath(os.path.join(self.work, "homedir", folder))
        home = os.path.realpath(os.path.join(self.work, "homedir"))
        if not (self.docroot + "/").startswith(home + "/") or not os.path.isdir(self.docroot):
            die("The site's folder is missing from the backup")
        digits = re.search(r"(\d)(\d)$", php or "")
        self.php = f"{digits[1]}.{digits[2]}" if digits else "8.1"
        log(f"Site folder: {folder} ({kind}), PHP {self.php}")

    # --- rebuild ------------------------------------------------------------
    def clean_server_files(self):
        """The host's own per-folder settings name handlers this server lacks,
        which would make Apache hand out PHP source. Replace them all."""
        redirects = 0
        for d, _, names in os.walk(self.docroot):
            for n in names:
                p = os.path.join(d, n)
                if n == ".htaccess":
                    if d == self.docroot:
                        text = open(p, errors="replace").read()
                        redirects = len(re.findall(r"^\s*(?:Redirect\w*|RewriteRule .*R=30)", text, re.M))
                    os.remove(p)
                elif n in (".user.ini", "php.ini", "error_log"):
                    os.remove(p)
        self.info["htaccess_redirects"] = redirects

    def find_dump(self, db):
        p = os.path.join(self.work, "mysql", db + ".sql")
        return p if re.match(r"^[A-Za-z0-9_-]+$", db) and os.path.isfile(p) else None

    def wordpress(self):
        cfg_path = os.path.join(self.docroot, "wp-config.php")
        if not os.path.isfile(cfg_path):
            return False
        cfg = open(cfg_path, encoding="utf-8", errors="replace").read()
        if define(cfg, "MULTISITE").lower() == "true":
            die("This is a WordPress multisite, which this tool does not handle yet")
        prefix = re.search(r"^\s*\$table_prefix\s*=\s*['\"]([A-Za-z0-9_]+)['\"]", cfg, re.M)
        prefix = prefix[1] if prefix else "wp_"
        dump = self.find_dump(define(cfg, "DB_NAME"))
        if not dump:
            die("The site's database is not in this backup")
        for key in (
            "DB_PASSWORD AUTH_KEY SECURE_AUTH_KEY LOGGED_IN_KEY NONCE_KEY "
            "AUTH_SALT SECURE_AUTH_SALT LOGGED_IN_SALT NONCE_SALT"
        ).split():
            v = define(cfg, key)
            if len(v) >= 6:
                self.secrets.add(v)
        self.db_pass = secrets.token_urlsafe(24)
        run(["docker", "run", "-d", "--name", self.id + "-db", "--network", self.id,
             "--network-alias", "db", "-e", "MARIADB_DATABASE=wp", "-e", "MARIADB_USER=wp",
             "-e", "MARIADB_PASSWORD", "-e", "MARIADB_RANDOM_ROOT_PASSWORD=1",
             DB_IMAGE, "--sql-mode=", "--max-allowed-packet=256M"],
            env={**os.environ, "MARIADB_PASSWORD": self.db_pass})
        client = ["docker", "exec", "-i", "-e", "MYSQL_PWD", self.id + "-db",
                  "mariadb", "-h127.0.0.1", "-uwp", "--max-allowed-packet=256M", "wp"]
        env = {**os.environ, "MYSQL_PWD": self.db_pass}
        for _ in range(60):
            if subprocess.run(client + ["-e", "select 1"], env=env, capture_output=True).returncode == 0:
                break
            time.sleep(1)
        else:
            die("The database server did not start")
        # The dump's last line says when it was made ("-- Dump completed on ...").
        tail = open(dump, "rb").read()[-400:].decode("utf-8", "replace")
        done = re.search(r"Dump completed on\s+([0-9: -]+)", tail)
        self.dump_time = done[1].strip() if done else None
        # Dumps name their own database and definers; neither exists here.
        sed = ["sed", "-E", "-e", r"/^(CREATE DATABASE|USE )/d",
               "-e", r"s/DEFINER=`[^`]*`@`[^`]*`//g", dump]
        feed = subprocess.Popen(sed, stdout=subprocess.PIPE)
        run(client, stdin=feed.stdout, env=env)
        feed.wait()
        for rel in ("object-cache.php", "advanced-cache.php", "db.php", "maintenance.php"):
            p = os.path.join(self.docroot, "wp-content", rel)
            if os.path.exists(p):
                os.remove(p)
        mu = os.path.join(self.docroot, "wp-content", "mu-plugins")
        os.makedirs(mu, exist_ok=True)
        shutil.copy(os.path.join(HERE, "mu-plugin.php"), os.path.join(mu, "0-ffc-offline.php"))
        salts = "".join(
            f"define('{k}', '{secrets.token_urlsafe(48)}');\n" for k in
            ("AUTH_KEY SECURE_AUTH_KEY LOGGED_IN_KEY NONCE_KEY AUTH_SALT "
             "SECURE_AUTH_SALT LOGGED_IN_SALT NONCE_SALT").split())
        with open(cfg_path, "w") as f:
            f.write(
                "<?php\n"
                "define('DB_NAME','wp');define('DB_USER','wp');define('DB_HOST','db');\n"
                f"define('DB_PASSWORD','{self.db_pass}');\n"
                "define('DB_CHARSET','utf8mb4');define('DB_COLLATE','');\n" + salts +
                f"$table_prefix = '{prefix}';\n"
                f"define('WP_HOME','https://{self.domain}');define('WP_SITEURL',WP_HOME);\n"
                "define('DISABLE_WP_CRON',true);define('AUTOMATIC_UPDATER_DISABLED',true);\n"
                "define('WP_DEBUG',false);define('WP_CACHE',false);define('DISALLOW_FILE_MODS',true);\n"
                "@ini_set('display_errors','0');\n"
                "if (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https') { $_SERVER['HTTPS'] = 'on'; }\n"
                "if (!defined('ABSPATH')) { define('ABSPATH', __DIR__ . '/'); }\n"
                "require_once ABSPATH . 'wp-settings.php';\n")
        self.secrets.add(self.db_pass)
        return True

    def start(self):
        run(["docker", "network", "create", "--internal", self.id])
        self.clean_server_files()
        self.is_wp = self.wordpress()
        with open(os.path.join(self.docroot, ".htaccess"), "w") as f:
            f.write(REWRITE if self.is_wp else "")
        run(["chown", "-R", "33:33", self.docroot] if os.geteuid() == 0
            else ["sudo", "chown", "-R", "33:33", self.docroot])
        shutil.copy(os.path.join(HERE, "export-urls.php"), os.path.join(self.work, "export-urls.php"))
        os.chmod(os.path.join(self.work, "export-urls.php"), 0o644)
        run(["docker", "run", "-d", "--name", self.id + "-web", "--network", self.id,
             "--security-opt", "no-new-privileges", "--memory", "3g",
             "-v", f"{self.docroot}:/var/www/html",
             "-v", f"{self.work}/export-urls.php:/ffc/export-urls.php:ro",
             "--entrypoint", "docker-php-entrypoint", f"wordpress:php{self.php}-apache",
             "sh", "-c", "a2enmod -q rewrite headers expires >/dev/null; exec apache2-foreground"])
        self.ip = run(["docker", "inspect", "-f",
                       "{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}",
                       self.id + "-web"]).decode().strip()
        for _ in range(60):
            try:
                if self.fetch("/")[0]:
                    break
            except OSError:
                time.sleep(1)
        else:
            die("The restored site did not answer")
        if self.is_wp:
            text = run(["docker", "exec", "-u", "33", self.id + "-web", "php", "-d",
                        "display_errors=0", "-d", "memory_limit=512M",
                        "/ffc/export-urls.php", self.domain]).decode("utf-8", "replace")
            if "===FFC-URLS===" not in text:
                die("WordPress loaded but gave no list of pages")
            data = json.loads(text.split("===FFC-URLS===", 1)[1])
            self.seeds = data["urls"]
            self.info.update(published=data["types"], media_items=data["attachments"], theme=data["theme"],
                             dates=data["dates"])
            self.info["dates"]["database_saved"] = self.dump_time
            self.checks = data["checks"]
        else:
            for d, _, names in os.walk(self.docroot):
                for n in names:
                    if re.search(r"\.html?$", n, re.I):
                        rel = os.path.relpath(os.path.join(d, n), self.docroot)
                        self.seeds.append("/" + urllib.parse.quote(rel))
            self.seeds.append("/")

    # --- visit --------------------------------------------------------------
    def fetch(self, path):
        c = http.client.HTTPConnection(self.ip, 80, timeout=90)
        c.request("GET", path, headers={
            "Host": self.domain, "X-Forwarded-Proto": "https", "Accept": "*/*",
            "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/140 Safari/537.36"})
        r = c.getresponse()
        body = r.read()
        c.close()
        return r.status, (r.getheader("Content-Type") or "").lower(), r.getheader("Location"), body

    def local(self, ref, base):
        """A reference as a path on this site, or None if it points elsewhere."""
        ref = html.unescape(ref).strip().replace("\\/", "/")
        if not ref or re.match(r"^(data|mailto|tel|javascript|about|blob|sms|#)", ref, re.I):
            return None
        try:
            u = urllib.parse.urlsplit(urllib.parse.urljoin(f"https://{self.domain}{base}", ref))
        except ValueError:
            return None
        if u.scheme not in ("http", "https"):
            return None
        host = (u.hostname or "").lower()
        if (host[4:] if host.startswith("www.") else host) != self.domain:
            return None
        path = urllib.parse.quote(urllib.parse.unquote(u.path or "/"), safe="/:@!$&'()*+,;=~-._")
        if SKIP_PATH.search(path):
            return None
        # Versioned assets (style.css?ver=1) are one file. Other query pages
        # (?p=, ?s=, ?replytocom=) are not addresses a static site can keep.
        if u.query and not re.search(r"\.[a-z0-9]{2,5}$", path, re.I):
            return None
        return path

    @staticmethod
    def refs(ctype, body):
        text = body.decode("utf-8", "replace")
        found = re.findall(r"url\(\s*['\"]?([^'\")]+)", text)
        found += re.findall(r"@import\s+['\"]([^'\"]+)", text)
        if "html" in ctype:
            # Page builders keep slideshow pictures and videos in attributes as
            # escaped JSON (&quot;url&quot;:&quot;...), which is read decoded.
            settings = html.unescape(" ".join(re.findall(r"""="([^"]*&quot;[^"]*)\"""", text)))
            found += re.findall(r""""((?:https?:)?\\?/\\?/?[^"\s<>]+?\.[a-z0-9]{2,5}(?:\?[^"\s<>]*)?)\"""", settings, re.I)
            found += re.findall(
                r"""\s(?:href|src|poster|action|data-[a-z-]*(?:src|image|img|bg|href|url)[a-z-]*)\s*=\s*["']([^"']+)""",
                text, re.I)
            found += re.findall(r"""\scontent\s*=\s*["']((?:https?:/)?/[^"'\s]+)""", text, re.I)
            for s in re.findall(r"""\s(?:data-)?(?:srcset|lazy-srcset|imagesrcset)\s*=\s*["']([^"']+)""", text, re.I):
                found += [p.strip().split(" ")[0] for p in s.split(",") if p.strip()]
            found += re.findall(r"""["'](https?:\\?/\\?/[^"'\s<>]+?\.[a-z0-9]{2,5}(?:\?[^"'\s<>]*)?)["']""", text, re.I)
        return found

    def crawl(self):
        shutil.rmtree(self.out, ignore_errors=True)
        os.makedirs(os.path.join(self.out, "files"))
        queue = [p for p in (self.local(s, "/") for s in self.seeds) if p]
        seen, pages, total = set(queue), [], 0
        while queue and len(pages) < MAX_URLS:
            path = queue.pop(0)
            try:
                status, ctype, loc, body = self.fetch(path)
            except OSError:
                pages.append({"path": path, "status": 0})
                continue
            rec = {"path": path, "status": status, "type": ctype.split(";")[0]}
            new = []
            if loc:
                rec["to"] = self.local(loc, path) or "(another site)"
                new = [loc]
            elif status == 200:
                if b"<?php" in body[:4096]:
                    die("A response contained PHP source, so nothing was kept")
                if body.startswith(TOO_LARGE):
                    rec.update(bytes=int(body[len(TOO_LARGE):]), too_large=True)
                    pages.append(rec)
                    continue
                if total + len(body) > MAX_BYTES:
                    if not self.database or re.search(r"html|css|javascript", ctype):
                        die("The site is larger than the size limit")
                    rec.update(bytes=len(body), over_limit=True)
                    pages.append(rec)
                    continue
                total += len(body)
                name = hashlib.sha256(path.encode()).hexdigest()[:20]
                with open(os.path.join(self.out, "files", name), "wb") as f:
                    f.write(body)
                rec.update(file=name, bytes=len(body))
                if "html" in ctype or "css" in ctype:
                    new = self.refs(ctype, body)
            pages.append(rec)
            for ref in new:
                p = self.local(ref, path)
                if p and p not in seen:
                    seen.add(p)
                    queue.append(p)
        total += self.runtime_files(seen, pages, MAX_BYTES - total)
        status, ctype, _, body = self.fetch("/ffc-page-that-does-not-exist/")
        if status == 404 and "html" in ctype:
            with open(os.path.join(self.out, "files", "404"), "wb") as f:
                f.write(body)
        self.info.update(domain=self.domain, wordpress=self.is_wp, total_bytes=total,
                         left_unvisited=len(queue))
        with open(os.path.join(self.out, "capture.json"), "w") as f:
            json.dump({"info": self.info, "pages": pages}, f, indent=1)
        return pages

    def runtime_files(self, seen, pages, room):
        """Sliders, menus and page builders load more scripts, styles and fonts
        while a page is open, from addresses no page names. Save those too, from
        the themes and plugins the pages use, marked so the rebuild can leave
        out the ones it does not need."""
        used = set()
        for p in list(seen):
            m = re.match(r"^/(wp-content/(?:plugins|themes)/[^/]+)/", p)
            if m:
                used.add(m[1])
        added = 0
        for top in sorted(used):
            for d, _, names in os.walk(os.path.join(self.docroot, top)):
                for n in names:
                    if not re.search(r"\.(js|css|woff2?|ttf|eot)$", n, re.I):
                        continue
                    path = "/" + urllib.parse.quote(os.path.relpath(os.path.join(d, n), self.docroot))
                    if path in seen or SKIP_PATH.search(path):
                        continue
                    status, ctype, _, body = self.fetch(path)
                    if status != 200 or added + len(body) > min(room, 200 * 1024 * 1024):
                        continue
                    seen.add(path)
                    added += len(body)
                    name = hashlib.sha256(path.encode()).hexdigest()[:20]
                    with open(os.path.join(self.out, "files", name), "wb") as f:
                        f.write(body)
                    pages.append({"path": path, "status": 200, "type": ctype.split(";")[0],
                                  "file": name, "bytes": len(body), "unlinked": True})
        return added

    def check_no_secrets(self):
        needles = [s.encode() for s in self.secrets]
        for d, _, names in os.walk(self.out):
            for n in names:
                data = open(os.path.join(d, n), "rb").read()
                if any(s in data for s in needles):
                    shutil.rmtree(self.out)
                    die("A captured file contained one of the site's secrets, so nothing was kept")

    def cleanup(self):
        subprocess.run(["docker", "rm", "-f", self.id + "-web", self.id + "-db"], capture_output=True)
        subprocess.run(["docker", "network", "rm", self.id], capture_output=True)
        rm = [] if os.geteuid() == 0 else ["sudo"]
        subprocess.run(rm + ["rm", "-rf", "--one-file-system", self.work], capture_output=True)


def main(argv):
    if len(argv) not in (3, 4):
        die("usage: restore_capture.py ARCHIVE DOMAIN OUTDIR [DB.sql.gz]")
    if not re.match(r"^[a-z0-9.-]+\.[a-z]{2,}$", argv[1]):
        die("DOMAIN must be a bare domain name")
    site = Site(argv[0], argv[1], os.path.abspath(argv[2]), *argv[3:])
    try:
        site.unpack()
        file_check.check(site.docroot, log)
        site.start()
        pages = site.crawl()
        site.check_no_secrets()
    finally:
        site.cleanup()
    kinds = {}
    for p in pages:
        key = "pages" if "html" in p.get("type", "") and p["status"] == 200 else (
            "other files" if p["status"] == 200 else f"status {p['status']}")
        if p.get("too_large") or p.get("over_limit"):
            key = "files too large to keep"
        if p.get("unlinked"):
            key = "theme and plugin files no page names"
        kinds[key] = kinds.get(key, 0) + 1
    log("Saved: " + ", ".join(f"{v} {k}" for k, v in sorted(kinds.items())))
    log(f"Published on the site: {json.dumps(site.info.get('published', {}))}")
    log(f"Content check: {json.dumps(getattr(site, 'checks', {}), indent=1)}")
    log(f"Last worked on (UTC): {json.dumps(site.info.get('dates', {}), indent=1)}")
    if not kinds.get("pages"):
        die("No page answered normally")


if __name__ == "__main__":
    main(sys.argv[1:])
