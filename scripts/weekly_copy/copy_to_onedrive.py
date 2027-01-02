#!/usr/bin/env python3
"""
Weekly copy of FFC's websites and domain records to OneDrive.

  copy_to_onedrive.py check     read everything there is to count, and say whether OneDrive has room.
                    Writes nothing anywhere.
  copy_to_onedrive.py run       make this week's copy, check it, then tidy old copies

It only reads from GitHub and Cloudflare. It writes only inside one OneDrive folder,
"1-Backups/Weekly copy of sites and domains":

  Sites/<date>/          one .bundle per repository (every branch, the full history),
                         github-data.zip (issues, pull requests, comments, settings),
                         copy.json (what is in the copy, with sizes and checksums)
  Domains/               domains-<date>.zip: a .zone file and a .json file per domain
  Tag Manager/           tag-manager-<date>.zip: the newest export from workflow 504

Run logs here are public, so this prints counts only. The name of anything that failed
goes in copy.json on OneDrive. How to restore: docs/WEEKLY-COPY.md.
"""
import collections
import concurrent.futures
import datetime
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import zipfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import clouds  # noqa: E402
import zonefile  # noqa: E402
from clouds import NotAllowed, Problem  # noqa: E402

ORG = "FreeForCharity"
MADE_BY = "ffc-weekly-copy"
GB = 1e9
ROOM_FOR_COPIES = 10
SPARE = 50 * GB
AT_ONCE = 4  # repositories copied side by side. One at a time took well over an hour.

KEEP_WEEKLY, KEEP_MONTHLY = 4, 6
KEEP_RECORDS_DAYS = 365
# More than this in one run means something is wrong with the dates, so nothing is removed.
MOST_REMOVALS = 3
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
RECORDS = {
    "Domains": re.compile(r"^domains-(\d{4}-\d{2}-\d{2})\.zip$"),
    "Tag Manager": re.compile(r"^tag-manager-(\d{4}-\d{2}-\d{2})\.zip$"),
}

GTM_REPO = f"{ORG}/FFC-Cloudflare-Automation"
GTM_WORKFLOW = "504-google-gtm-backup.yml"

READ_ME = """Weekly copy of FFC's websites and domain records
Made by GitHub Actions in FreeForCharity/FFC-IN-freeforcharity.org, every Sunday.

RESTORE A WEBSITE
1. Open the newest folder in Sites and download that site's .bundle file.
2. Run:  git clone FILE.bundle my-site
3. If there is a .large-files.zip with the same name, unzip it into my-site/.git/lfs/objects
   and run:  git lfs checkout
4. Put it in a new repository, run the site's normal build and check the pages.
5. Point the domain at the new address.

RESTORE A DOMAIN
1. Open the newest zip in Domains and take that domain's .zone file.
2. Add the domain at a DNS host and import the file.
3. Compare it with the .json file next to it.
4. Change the name servers where the domain is registered.

Keep this folder private. Don't rename or move what is in it: the job tidies its own
old copies by name, and removes nothing it did not make.
"""


def log(text):
    print(text, flush=True)


def today():
    return datetime.datetime.now(datetime.timezone.utc).date().isoformat()


# ---------------------------------------------------------------------------
# What to keep
# ---------------------------------------------------------------------------
def copies_to_remove(dates):
    """Complete copies, by date: keep the newest 4, then the last one of each of the 6 most
    recent months before those."""
    newest_first = sorted(set(dates), reverse=True)
    keep, months = set(newest_first[:KEEP_WEEKLY]), []
    for d in newest_first[KEEP_WEEKLY:]:
        if d[:7] not in months and len(months) < KEEP_MONTHLY:
            months.append(d[:7])
            keep.add(d)
    return [d for d in newest_first if d not in keep]


def records_to_remove(names, pattern, now):
    limit = datetime.date.fromisoformat(now) - datetime.timedelta(days=KEEP_RECORDS_DAYS)
    dated = {n: m.group(1) for n in names if (m := pattern.match(n))}
    return sorted(n for n, d in dated.items() if datetime.date.fromisoformat(d) < limit)


def tidy(drive, now):
    """Runs only after a complete copy. Touches only folders and files this job made: the
    name must match, and a site copy must also hold our own copy.json."""
    removed = 0
    sites = {
        i["name"]: i for i in drive.children("Sites") if "folder" in i and DATE_RE.match(i["name"])
    }
    complete, half = [], []
    for name in sites:
        note = drive.read_json(f"Sites/{name}/copy.json") or {}
        if note.get("made_by") != MADE_BY or note.get("date") != name:
            continue  # not ours, so never ours to remove
        age = datetime.date.fromisoformat(now) - datetime.date.fromisoformat(name)
        if note.get("status") == "complete":
            complete.append(name)
        elif age.days > 14:
            half.append(name)
    old = [(sites[d], "Sites") for d in [*copies_to_remove(complete), *half]]
    for folder, pattern in RECORDS.items():
        files = {i["name"]: i for i in drive.children(folder) if "file" in i}
        old += [(files[n], folder) for n in records_to_remove(files, pattern, now)]
    if len(old) > MOST_REMOVALS:
        raise Problem(f"clean-up stopped: {len(old)} old copies at once is more than expected")
    for item, folder in old:
        drive.recycle(item, folder)
        removed += 1
    return removed


# ---------------------------------------------------------------------------
# GitHub
# ---------------------------------------------------------------------------
def list_repositories(github):
    repos = github.every(f"/orgs/{ORG}/repos?type=all&sort=full_name")
    org = github.one(f"/orgs/{ORG}")
    if "total_private_repos" not in org:
        raise Problem("the GitHub key cannot see how many private repositories there are")
    expected = org["public_repos"] + org["total_private_repos"]
    if len(repos) != expected:
        raise Problem(f"GitHub listed {len(repos)} repositories, but there are {expected}")
    return repos


def git(args, key=None):
    """Runs git with the key in its environment, never on a command line. Returns output on
    success and raises without quoting git, whose messages name the repository."""
    env = {**os.environ, "GIT_TERMINAL_PROMPT": "0", "GIT_LFS_SKIP_SMUDGE": "1"}
    if key:
        basic = clouds.base64.b64encode(f"x-access-token:{key}".encode()).decode()
        clouds.mask(basic)
        env.update(
            GIT_CONFIG_COUNT="1",
            GIT_CONFIG_KEY_0="http.https://github.com/.extraheader",
            GIT_CONFIG_VALUE_0=f"Authorization: Basic {basic}",
        )
    done = subprocess.run(["git", *args], env=env, capture_output=True, timeout=3000)
    if done.returncode:
        raise Problem(f"git {args[0] if args[0] != '-C' else args[2]} failed")
    return done.stdout


def refs_of(path):
    lines = git(["-C", path, "for-each-ref", "--format=%(objectname) %(refname)"]).split(b"\n")
    return sorted(line for line in lines if line)


def bundle(repo, key, work):
    """One file with every branch, tag and pull request of a repository. Returns None for a
    repository with nothing in it yet."""
    mirror, out = os.path.join(work, "mirror"), os.path.join(work, "out.bundle")
    for attempt in range(3):
        shutil.rmtree(mirror, ignore_errors=True)
        try:
            git(["clone", "--quiet", "--mirror", repo["clone_url"], mirror], key)
            break
        except Problem:
            if attempt == 2:
                raise
    refs = refs_of(mirror)
    if not refs:
        return None
    git(["-C", mirror, "bundle", "create", "--quiet", out, "--all"])
    git(["-C", mirror, "bundle", "verify", "--quiet", out])
    heads = [x for x in git(["bundle", "list-heads", out]).split(b"\n") if x and not x.endswith(b" HEAD")]
    if sorted(heads) != refs:
        raise Problem("a repository's file does not hold every branch")
    return {"path": out, "branches_and_tags": len(refs)}


def large_files(mirror, key, out):
    """Git LFS keeps large files outside the repository, so its .bundle holds only their
    names. Puts every version of them in one zip. Returns how many there are."""
    wanted = {x.split()[0].decode() for x in git(["-C", mirror, "lfs", "ls-files", "--all", "--long"]).splitlines()}
    if not wanted:
        return 0
    git(["-C", mirror, "lfs", "fetch", "--all"], key)
    found = {}
    for root, _, names in os.walk(os.path.join(mirror, "lfs", "objects")):
        found.update({n: os.path.join(root, n) for n in names})
    if not wanted <= found.keys():
        raise Problem("a large file is missing")
    with zipfile.ZipFile(out, "w", zipfile.ZIP_STORED) as z:
        for name, path in sorted(found.items()):
            with open(path, "rb") as f:
                if hashlib.file_digest(f, "sha256").hexdigest() != name:
                    raise Problem("a large file is damaged")
            z.write(path, f"{name[:2]}/{name[2:4]}/{name}")
    return len(found)


def slim(value):
    """GitHub repeats whole repository records and dozens of links in every pull request. It
    also hands out a short-lived clone token with a private repository, which must not be kept."""
    if isinstance(value, list):
        return [slim(v) for v in value]
    if not isinstance(value, dict):
        return value
    out = {}
    for k, v in value.items():
        if k in ("_links", "node_id", "gravatar_id", "temp_clone_token") or (k.endswith("_url") and k != "html_url"):
            continue
        out[k] = v.get("full_name") if k == "repo" and isinstance(v, dict) else slim(v)
    return out


# (file name, address, key of the list in the answer, must we have it?)
REPO_DATA = [
    ("issues", "issues?state=all", None, True),
    ("issue-comments", "issues/comments", None, True),
    ("pull-requests", "pulls?state=all", None, True),
    ("review-comments", "pulls/comments", None, True),
    ("releases", "releases", None, True),
    ("labels", "labels", None, True),
    ("rulesets", "rulesets", None, False),
    ("people", "collaborators", None, False),
    ("teams", "teams", None, False),
    ("environments", "environments", "environments", False),
]
ORG_DATA = [("members", "members"), ("teams", "teams"), ("rulesets", "rulesets")]


def github_data(github, repos, path, hidden, failed):
    counts = collections.Counter()
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as z:

        def save(name, value):
            z.writestr(name + ".json", json.dumps(slim(value), ensure_ascii=False, indent=1))

        for name, address in ORG_DATA:
            try:
                save(f"_organization/{name}", github.every(f"/orgs/{ORG}/{address}"))
            except NotAllowed:
                hidden[f"GitHub organization {name}"] += 1
        for repo in repos:
            base = f"/repos/{repo['full_name']}"
            save(f"{repo['name']}/repository", repo)
            for name, address, key, needed in REPO_DATA:
                try:
                    rows = github.every(f"{base}/{address}", key)
                except NotAllowed:
                    if needed:
                        failed.append({"repository": repo["name"], "what": name})
                    else:
                        hidden[f"GitHub {name}"] += 1
                    continue
                except Problem:
                    failed.append({"repository": repo["name"], "what": name})
                    continue
                if name == "issues":
                    counts["issues"] += sum("pull_request" not in r for r in rows)
                if name == "pull-requests":
                    counts["pull requests"] += len(rows)
                if rows:
                    save(f"{repo['name']}/{name}", rows)
            if repo["has_pages"]:
                try:
                    save(f"{repo['name']}/pages", github.one(base + "/pages"))
                except NotAllowed:
                    hidden["GitHub web address settings"] += 1
    with zipfile.ZipFile(path) as z:
        if z.testzip():
            raise Problem("the GitHub data file does not open")
    return counts


# ---------------------------------------------------------------------------
# Cloudflare
# ---------------------------------------------------------------------------
ZONE_DATA = [
    ("settings", "settings"),
    ("dnssec", "dnssec"),
    ("redirect-rules", "rulesets/phases/http_request_dynamic_redirect/entrypoint"),
    ("rulesets", "rulesets"),
    ("page-rules", "pagerules"),
    ("email-routing", "email/routing/rules"),
]


def list_zones(accounts):
    out = []
    for label, cloudflare in accounts.items():
        zones = cloudflare.every("/zones?order=name", 50)
        if not zones:
            raise Problem(f"the {label} Cloudflare key lists no domains")
        out += [(label, cloudflare, z) for z in zones]
    return out


def domain_records(zones, path, hidden, failed):
    counts, listing = collections.Counter(), []
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        for label, cloudflare, zone in zones:
            name, folder = zone["name"], f"{label}/{zone['name']}"
            try:
                records = cloudflare.every(f"/zones/{zone['id']}/dns_records", 1000)
                text, left_out = zonefile.zone_file(name, records)
            except (Problem, KeyError):
                failed.append({"domain": name, "what": "records"})
                continue
            more = {}
            for what, address in ZONE_DATA:
                try:
                    more[what] = cloudflare.get(f"/zones/{zone['id']}/{address}")["result"]
                except NotAllowed as e:
                    # A domain with no redirect rules answers 404, which is not a gap.
                    if what == "redirect-rules" and "(404)" in str(e):
                        continue
                    hidden[f"Cloudflare {what}"] += 1
                except Problem:
                    failed.append({"domain": name, "what": what})
            z.writestr(folder + ".zone", text)
            z.writestr(
                folder + ".json",
                json.dumps({"zone": zone, "records": records, **more}, ensure_ascii=False, indent=1),
            )
            counts["domains"] += 1
            counts["records"] += len(records)
            counts["records a zone file cannot hold"] += left_out
            listing.append(f"{name},{label},{zone['status']},{len(records)}")
        z.writestr("domains.csv", "domain,account,status,records\n" + "\n".join(sorted(listing)) + "\n")
    with zipfile.ZipFile(path) as z:
        if z.testzip():
            raise Problem("the domains file does not open")
    return counts


# ---------------------------------------------------------------------------
# Tag Manager
# ---------------------------------------------------------------------------
def tag_manager(github, path):
    """The newest export that workflow 504 left on GitHub, where it expires after 90 days."""
    runs = github.one(
        f"/repos/{GTM_REPO}/actions/workflows/{GTM_WORKFLOW}/runs?status=success&per_page=1"
    )["workflow_runs"]
    found = github.one(f"/repos/{GTM_REPO}/actions/runs/{runs[0]['id']}/artifacts")["artifacts"]
    live = [a for a in found if a["name"] == "gtm-container-backups" and not a["expired"]]
    if not live:
        raise Problem("no Tag Manager export is left on GitHub")
    github.download(f"/repos/{GTM_REPO}/actions/artifacts/{live[0]['id']}/zip", path)
    with zipfile.ZipFile(path) as z:
        if z.testzip() or not z.namelist():
            raise Problem("the Tag Manager file does not open")
        return len(z.namelist())


# ---------------------------------------------------------------------------
# Runs
# ---------------------------------------------------------------------------
def connect():
    env = os.environ
    tenant = env.get("AZURE_TENANT_ID")
    vault = clouds.AzureIdentity(
        env.get("VAULT_CLIENT_ID"), tenant, "https://vault.azure.net/.default"
    )
    graph = clouds.AzureIdentity(
        env.get("ONEDRIVE_CLIENT_ID"), tenant, "https://graph.microsoft.com/.default"
    )
    github_key = clouds.read_key(vault, "github")
    accounts = {
        "FFC": clouds.Cloudflare(clouds.read_key(vault, "cloudflare-ffc")),
        "CM": clouds.Cloudflare(clouds.read_key(vault, "cloudflare-cm")),
    }
    drive = clouds.Drive(graph, env.get("ONEDRIVE_DRIVE_BASE"))
    return github_key, clouds.GitHub(github_key), accounts, drive


def room(drive, one_copy, copies_kept):
    total, free = drive.space()
    need = one_copy * max(1, ROOM_FOR_COPIES - copies_kept) + SPARE
    log(
        f"OneDrive: {free / GB:.0f} GB free of {total / GB:.0f} GB. One copy is about "
        f"{one_copy / GB:.1f} GB. Room for all {ROOM_FOR_COPIES} copies: {'yes' if free > need else 'NO'}."
    )
    if free < one_copy + SPARE:
        raise Problem("OneDrive does not have room for this copy")
    return free > need


def check():
    _, github, accounts, drive = connect()
    repos, zones = list_repositories(github), list_zones(accounts)
    log(f"GitHub: {len(repos)} repositories, {sum(r['private'] for r in repos)} of them private.")
    for label in accounts:
        log(f"Cloudflare {label}: {sum(z[0] == label for z in zones)} domains.")
    kept = len([i for i in drive.children("Sites") if "folder" in i])
    log(f"Copies already there: {kept}.")
    fits = room(drive, sum(r["size"] for r in repos) * 1024, kept)
    sample = next(r for r in repos if r["has_pages"] and not r["private"])
    for name, address, _, _ in REPO_DATA + [("web address settings", "pages", None, False)]:
        try:
            github.get(f"/repos/{sample['full_name']}/{address}")
            answer = "yes"
        except Problem:
            answer = "no"
        log(f"GitHub key can read {name}: {answer}")
    for what, address in [("records", "dns_records?per_page=5"), *ZONE_DATA]:
        answers = []
        for label in accounts:
            _, cloudflare, zone = next(z for z in zones if z[0] == label)
            try:
                cloudflare.get(f"/zones/{zone['id']}/{address}")
                answers.append(f"{label} yes")
            except Problem as e:
                answers.append(f"{label} no {str(e)[-5:]}")
        log(f"Cloudflare keys can read {what}: {', '.join(answers)}")
    with tempfile.TemporaryDirectory() as work:
        try:
            tag_manager(github, os.path.join(work, "gtm.zip"))
            log("Tag Manager export can be fetched: yes")
        except (Problem, IndexError) as e:
            log(f"Tag Manager export can be fetched: no ({type(e).__name__})")
    if not fits:
        raise Problem("OneDrive does not have room for all the copies the plan keeps")


def run():
    github_key, github, accounts, drive = connect()
    date, hidden, failed, files = today(), collections.Counter(), [], {}
    folder = f"Sites/{date}"
    repos, zones = list_repositories(github), list_zones(accounts)
    log(f"Copying {len(repos)} repositories and {len(zones)} domains.")
    room(
        drive,
        sum(r["size"] for r in repos) * 1024,
        len([i for i in drive.children("Sites") if "folder" in i]),
    )
    started = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")

    def note(status, **more):
        with tempfile.TemporaryDirectory() as d:
            path = os.path.join(d, "copy.json")
            with open(path, "w") as f:
                json.dump(
                    {"made_by": MADE_BY, "date": date, "status": status, "started": started, **more},
                    f,
                    indent=1,
                )
            drive.put(f"{folder}/copy.json", path)

    def store(path, local):
        for attempt in range(3):
            try:
                return drive.put(path, local)
            except Problem:
                if attempt == 2:
                    raise

    note("started")
    with tempfile.TemporaryDirectory() as work:
        path = os.path.join(work, "READ ME.txt")
        with open(path, "w") as f:
            f.write(READ_ME)
        store("READ ME.txt", path)

        # Domain records first: they are small, and matter most if the run is cut short.
        path = os.path.join(work, "domains.zip")
        counts = domain_records(zones, path, hidden, failed)
        records = {"file": f"Domains/domains-{date}.zip", **store(f"Domains/domains-{date}.zip", path)}
        log(f"Domains copied: {counts['domains']} of {len(zones)}, {counts['records']} records.")

        path = os.path.join(work, "gtm.zip")
        try:
            counts["tag manager containers"] = tag_manager(github, path)
            store(f"Tag Manager/tag-manager-{date}.zip", path)
            log(f"Tag Manager containers copied: {counts['tag manager containers']}.")
        except (Problem, IndexError):
            failed.append({"what": "Tag Manager export"})

    def copy_repository(repo):
        with tempfile.TemporaryDirectory() as work:
            try:
                made = bundle(repo, github_key, work)
                if made is None:
                    return repo["name"], {"empty": True}
                large = os.path.join(work, "large.zip")
                number = large_files(os.path.join(work, "mirror"), github_key, large)
                if number:
                    zipped = store(f"{folder}/{repo['name']}.large-files.zip", large)
                    made["large_files"] = {"number": number, **zipped}
                stored = store(f"{folder}/{repo['name']}.bundle", made.pop("path"))
                return repo["name"], {**stored, **made}
            except (Problem, subprocess.TimeoutExpired):
                return repo["name"], None

    empty, total = 0, 0
    with concurrent.futures.ThreadPoolExecutor(AT_ONCE) as pool:
        for n, (name, made) in enumerate(pool.map(copy_repository, repos), 1):
            if made is None:
                failed.append({"repository": name, "what": "files and history"})
            else:
                files[name] = made
                if made.get("empty"):
                    empty += 1
                else:
                    counts["repositories"] += 1
                    total += made["size"] + made.get("large_files", {}).get("size", 0)
            if n % 25 == 0 or n == len(repos):
                log(f"Repositories: {n} of {len(repos)} done, {total / GB:.1f} GB.")

    with tempfile.TemporaryDirectory() as work:
        path = os.path.join(work, "github-data.zip")
        counts += github_data(github, repos, path, hidden, failed)
        data = store(f"{folder}/github-data.zip", path)
    log(f"Issues copied: {counts['issues']}. Pull requests: {counts['pull requests']}.")

    # Look at OneDrive itself before calling the copy complete.
    there = {i["name"]: i.get("size") for i in drive.children(folder)}
    for name, f in files.items():
        if not f.get("empty") and there.get(name + ".bundle") != f["size"]:
            failed.append({"repository": name, "what": "not on OneDrive after upload"})
        if "large_files" in f and there.get(name + ".large-files.zip") != f["large_files"]["size"]:
            failed.append({"repository": name, "what": "large files not on OneDrive after upload"})
    if counts["repositories"] + empty != len(repos) or counts["domains"] != len(zones):
        failed.append({"what": "the number copied is not the number that exist"})

    for what, n in sorted(hidden.items()):
        log(f"Not visible to the read-only key: {what} ({n}).")
    note(
        "incomplete" if failed else "complete",
        finished=datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"),
        counts={**counts, "empty repositories": empty},
        not_visible=dict(hidden),
        failed=failed,
        domains=records,
        github_data=data,
        repositories=files,
    )
    if failed:
        raise Problem(f"{len(failed)} part(s) were not copied. copy.json on OneDrive names them")
    log(
        f"Copy complete: {counts['repositories']} repositories ({empty} more are empty), "
        f"{counts['domains']} domains, {total / GB:.1f} GB."
    )
    log(f"Old copies moved to the recycle bin: {tidy(drive, date)}.")


def main(commands, argv):
    """Run one command. A traceback could name a private repository in a public log, so an
    unexpected error prints only its kind and the line it came from."""
    try:
        commands[argv[0]](*argv[1:])
    except Problem as problem:
        print(f"::error::{problem}", flush=True)
        raise SystemExit(1) from None
    except Exception as e:  # noqa: BLE001
        where = e.__traceback__
        while where.tb_next:
            where = where.tb_next
        place = f"{os.path.basename(where.tb_frame.f_code.co_filename)}:{where.tb_lineno}"
        print(f"::error::unexpected {type(e).__name__} at {place}", flush=True)
        raise SystemExit(1) from None


if __name__ == "__main__":
    main({"check": check, "run": run}, sys.argv[1:])
