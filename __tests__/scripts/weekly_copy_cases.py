"""Cases for scripts/weekly_copy. Run by weekly-copy.test.ts, or: python3 -m unittest."""
import datetime
import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest
import zipfile
from unittest import mock

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "scripts", "weekly_copy"))
import clouds  # noqa: E402
import copy_to_onedrive as job  # noqa: E402
import restore_test  # noqa: E402
import zonefile  # noqa: E402


def xor_by_the_book(data):
    """The published algorithm, one byte at a time."""
    ring = 0
    for i, b in enumerate(data):
        for bit in range(8):
            if b >> bit & 1:
                ring ^= 1 << ((i * 11 + bit) % 160)
    ring ^= len(data) << 96
    return clouds.base64.b64encode((ring & ((1 << 160) - 1)).to_bytes(20, "little")).decode()


class Checksum(unittest.TestCase):
    def test_known_values(self):
        self.assertEqual(clouds.QuickXor().digest(), "AAAAAAAAAAAAAAAAAAAAAAAAAAA=")
        one = clouds.QuickXor()
        one.update(b"\x4a")
        self.assertEqual(one.digest(), "SgAAAAAAAAAAAAAAAQAAAAAAAAA=")

    def test_any_length_in_any_pieces(self):
        for size in (1, 159, 160, 161, 479, 480, 5000, 70001):
            data = os.urandom(size)
            whole, pieces = clouds.QuickXor(), clouds.QuickXor()
            whole.update(data)
            for i in range(0, size, 333):
                pieces.update(data[i : i + 333])
            self.assertEqual(whole.digest(), xor_by_the_book(data), size)
            self.assertEqual(pieces.digest(), whole.digest(), size)


class Keeping(unittest.TestCase):
    def test_a_year_of_sundays_settles_at_ten_copies(self):
        have, day = [], datetime.date(2027, 1, 3)
        for _ in range(60):
            have.append(day.isoformat())
            gone = job.copies_to_remove(have)
            self.assertLessEqual(len(gone), job.MOST_REMOVALS)
            have = [d for d in have if d not in gone]
            day += datetime.timedelta(days=7)
        self.assertEqual(len(have), 10)
        newest = sorted(have, reverse=True)
        gaps = [
            (datetime.date.fromisoformat(a) - datetime.date.fromisoformat(b)).days
            for a, b in zip(newest, newest[1:])
        ]
        self.assertEqual(gaps[:3], [7, 7, 7])
        self.assertEqual(len({d[:7] for d in newest[4:]}), 6)

    def test_records_stay_a_year(self):
        names = ["domains-2026-01-02.zip", "domains-2026-01-04.zip", "my notes.zip", "domains-old.zip"]
        self.assertEqual(
            job.records_to_remove(names, job.RECORDS["Domains"], "2027-01-03"),
            ["domains-2026-01-02.zip"],
        )


class FakeDrive(clouds.Drive):
    """OneDrive as a tree of names, with the nightly copies and server backups beside ours."""

    def __init__(self, tree):
        self.tree, self.deleted = tree, []

    def children(self, path=""):
        return list(self.tree.get(path, {}).values())

    def read_json(self, path):
        return self.tree.get("json", {}).get(path)

    def item(self, path=""):
        return {"id": "folder:" + path}

    def call(self, method, path, body=None):
        item = next(
            i for k, f in self.tree.items() if k != "json" for i in f.values() if "/items/" + i["id"] in path
        )
        if method == "GET":
            return 200, {"name": item["name"], "parentReference": {"id": item["in"]}}
        self.deleted.append(item["name"])
        return 204, {}


def folder(name, where="Sites", kind="folder"):
    return {"name": name, "id": f"{where}/{name};", kind: {}, "in": "folder:" + where}


class TidyingUp(unittest.TestCase):
    def tree(self, dates, **notes):
        sites = {d: folder(d) for d in dates}
        marks = {
            f"Sites/{d}/copy.json": {"made_by": job.MADE_BY, "date": d, "status": "complete"} for d in dates
        }
        marks.update(notes.get("marks", {}))
        return {"Sites": sites, "json": marks, "Domains": {}, "Tag Manager": {}}

    def test_only_this_jobs_own_copies_can_go(self):
        dates = ["2027-03-28", "2027-03-21", "2027-03-14", "2027-03-07", "2027-02-28", "2027-02-21"]
        tree = self.tree(dates)
        # A folder that looks like ours but holds no note of ours, and one that is not dated.
        for name in ("2020-01-01", "HostPapa"):
            tree["Sites"][name] = folder(name)
        tree["json"]["Sites/2020-01-01/copy.json"] = {"made_by": "someone", "date": "2020-01-01"}
        for name in ("domains-2025-01-01.zip", "whmcs.144_96417.2025-01-01_00-50-01.tar.gz"):
            tree["Domains"][name] = folder(name, "Domains", "file")
        drive = FakeDrive(tree)
        job.tidy(drive, "2027-03-28")
        self.assertEqual(sorted(drive.deleted), ["2027-02-21", "domains-2025-01-01.zip"])

    def test_an_item_in_another_folder_is_refused(self):
        tree = self.tree(["2027-03-28"])
        stray = {**folder("2027-02-21"), "in": "folder:somewhere else"}
        tree["Sites"]["2027-02-21"] = stray
        with self.assertRaises(clouds.Problem):
            FakeDrive(tree).recycle(stray, "Sites")

    def test_a_pile_of_old_copies_is_left_for_a_person(self):
        start = datetime.date(2027, 1, 3)
        dates = [(start + datetime.timedelta(days=i)).isoformat() for i in range(28)]
        drive = FakeDrive(self.tree(dates))
        with self.assertRaises(clouds.Problem):
            job.tidy(drive, "2027-01-30")
        self.assertEqual(drive.deleted, [])

    def test_paths_cannot_leave_the_folder(self):
        drive = clouds.Drive(None, "/drives/x")
        self.assertIn("Weekly%20copy%20of%20sites%20and%20domains/Sites", drive.at("Sites"))
        for bad in ("../FFC WHMCS", "Sites/../../HostPapa", "./x"):
            with self.assertRaises(clouds.Problem):
                drive.at(bad)


class Bundles(unittest.TestCase):
    def git(self, where, *args):
        who = ["-c", "user.name=t", "-c", "user.email=t@example.org", "-c", "commit.gpgsign=false"]
        subprocess.run(["git", "-C", where, *who, *args], check=True, capture_output=True)

    def test_every_branch_comes_back(self):
        with tempfile.TemporaryDirectory() as d:
            source, work = os.path.join(d, "source"), os.path.join(d, "work")
            os.makedirs(source), os.makedirs(work)
            self.git(source, "init", "-b", "main")
            self.assertIsNone(job.bundle({"clone_url": source}, None, work))
            self.git(source, "commit", "--allow-empty", "-m", "one")
            self.git(source, "checkout", "-b", "other")
            self.git(source, "commit", "--allow-empty", "-m", "two")
            self.git(source, "tag", "-a", "v1", "-m", "v1")
            self.git(source, "update-ref", "refs/pull/1/head", "HEAD")
            made = job.bundle({"clone_url": source}, None, work)
            self.assertEqual(made["branches_and_tags"], 4)
            back = os.path.join(d, "back")
            subprocess.run(["git", "clone", "-q", "--mirror", made["path"], back], check=True)
            self.assertEqual(job.refs_of(back), job.refs_of(source))

    def test_large_files_come_back(self):
        with tempfile.TemporaryDirectory() as d:
            source, work = os.path.join(d, "source"), os.path.join(d, "work")
            os.makedirs(source), os.makedirs(work)
            self.git(source, "init", "-b", "main")
            self.git(source, "lfs", "install", "--local")
            self.git(source, "lfs", "track", "*.mp4")
            for text in ("first version", "second version"):
                with open(os.path.join(source, "film.mp4"), "w") as f:
                    f.write(text)
                self.git(source, "add", ".")
                self.git(source, "commit", "-m", text)
            zipped, back = os.path.join(d, "large.zip"), os.path.join(d, "back")
            made = job.bundle({"clone_url": "file://" + source}, None, work)
            mirror = os.path.join(work, "mirror")
            self.assertEqual(job.large_files(mirror, None, zipped), 2)
            # The steps in READ ME.txt.
            skip = {**os.environ, "GIT_LFS_SKIP_SMUDGE": "1"}
            subprocess.run(["git", "clone", "-q", made["path"], back], check=True, env=skip)
            with open(os.path.join(back, "film.mp4")) as f:
                self.assertIn("git-lfs", f.read())
            with zipfile.ZipFile(zipped) as z:
                z.extractall(os.path.join(back, ".git", "lfs", "objects"))
            self.git(back, "lfs", "checkout")
            with open(os.path.join(back, "film.mp4")) as f:
                self.assertEqual(f.read(), "second version")

            shutil.rmtree(os.path.join(source, ".git", "lfs"))
            shutil.rmtree(os.path.join(mirror, "lfs"))
            with self.assertRaises(clouds.Problem):
                job.large_files(mirror, None, zipped)

    def test_no_large_files(self):
        with tempfile.TemporaryDirectory() as d:
            self.git(d, "init", "--bare", "-b", "main")
            self.assertEqual(job.large_files(d, None, os.path.join(d, "x.zip")), 0)


RECORDS = [
    {"type": "A", "name": "example.org", "content": "185.199.108.153", "ttl": 1, "proxied": False},
    {"type": "AAAA", "name": "example.org", "content": "2606:50c0:8000::153", "ttl": 3600},
    {"type": "CNAME", "name": "www.example.org", "content": "freeforcharity.github.io", "ttl": 1, "proxied": True},
    {"type": "MX", "name": "example.org", "content": "mail.example.org", "priority": 0, "ttl": 1},
    {"type": "A", "name": "mail.example.org", "content": "192.0.2.1", "ttl": 1},
    {"type": "A", "name": "*.example.org", "content": "192.0.2.2", "ttl": 1},
    {"type": "TXT", "name": "example.org", "content": "v=spf1 include:spf.protection.outlook.com -all", "ttl": 1},
    {"type": "TXT", "name": "quoted.example.org", "content": '"already" " quoted; text"', "ttl": 1},
    {"type": "TXT", "name": "k1._domainkey.example.org", "content": "v=DKIM1; p=" + "A" * 400, "ttl": 1},
    {"type": "TXT", "name": "odd.example.org", "content": 'say "hi" \\ é', "ttl": 1},
    {"type": "SRV", "name": "_sip._tls.example.org", "content": "1 443 sip.example.org", "ttl": 1, "priority": 100,
     "data": {"priority": 100, "weight": 1, "port": 443, "target": "sip.example.org"}},
    {"type": "CAA", "name": "example.org", "content": '0 issue "letsencrypt.org"', "ttl": 1},
]


class ZoneFiles(unittest.TestCase):
    def test_lines(self):
        text, left_out = zonefile.zone_file("example.org", RECORDS)
        self.assertEqual(left_out, 0)
        self.assertIn("example.org.\t300\tIN\tMX\t0 mail.example.org. ;", text)
        self.assertIn("freeforcharity.github.io. ; cf_tags=cf-proxied:true", text)
        self.assertIn('"already" " quoted; text"', text)
        self.assertIn('"say \\"hi\\" \\\\ \\195\\169"', text)
        self.assertIn(f'"v=DKIM1; p={"A" * 244}" "{"A" * 156}"', text)

    def test_unknown_types_are_counted(self):
        odd = {"type": "NEWTYPE", "name": "x.example.org", "content": "?", "ttl": 1}
        text, left_out = zonefile.zone_file("example.org", [odd])
        self.assertEqual(left_out, 1)
        self.assertIn("; not in zone file form", text)


@unittest.skipUnless(shutil.which("named-checkzone"), "needs bind9-utils")
class AnotherDnsServer(unittest.TestCase):
    def test_reads_the_file_and_gets_the_same_records(self):
        rows = restore_test.compile_zone("example.org", zonefile.zone_file("example.org", RECORDS)[0])
        self.assertEqual(len(rows), len(RECORDS))
        self.assertIn(("odd.example.org.", "TXT", 'say "hi" \\ é'.encode()), rows)
        self.assertIn(("quoted.example.org.", "TXT", b"already quoted; text"), rows)
        self.assertIn(("k1._domainkey.example.org.", "TXT", b"v=DKIM1; p=" + b"A" * 400), rows)
        self.assertIn(("_sip._tls.example.org.", "SRV", "100 1 443 sip.example.org"), rows)

    def test_differences_are_seen(self):
        rows = restore_test.compile_zone("example.org", zonefile.zone_file("example.org", RECORDS)[0])
        live = {}
        for name, kind, value in rows:
            live.setdefault((name, kind), set()).add(value)
        with mock.patch.object(restore_test, "ask", lambda n, k: live[(n, k)]):
            same, different, skipped = restore_test.compare_domain(rows, RECORDS)
            self.assertEqual((different, skipped), (0, 2))  # the proxied www and the wildcard
            live[("example.org.", "MX")] = {"10 elsewhere.example"}
            self.assertEqual(restore_test.compare_domain(rows, RECORDS)[:2], (same - 1, 1))


class Quiet(unittest.TestCase):
    def test_git_failures_do_not_name_the_repository(self):
        with self.assertRaises(clouds.Problem) as caught:
            job.git(["clone", "--quiet", "/nowhere/secret-name", "/tmp/never"])
        self.assertNotIn("secret-name", str(caught.exception))

    def test_unexpected_errors_print_no_details(self):
        def boom():
            raise RuntimeError("secret-name")

        with mock.patch("builtins.print") as said, self.assertRaises(SystemExit):
            job.main({"boom": boom}, ["boom"])
        self.assertNotIn("secret-name", str(said.call_args_list))
        self.assertIn("RuntimeError", str(said.call_args_list))

    def test_every_repository_must_be_listed(self):
        github = mock.Mock()
        github.every.return_value = [{}] * 3
        github.one.return_value = {"public_repos": 3, "total_private_repos": 1}
        with self.assertRaises(clouds.Problem):
            job.list_repositories(github)

    def test_links_are_dropped_but_words_stay(self):
        pull = {"temp_clone_token": "x", "body": "b", "html_url": "h", "url_url": "x", "head": {"ref": "r", "repo": {"full_name": "o/r", "big": 1}}}
        self.assertEqual(
            json.loads(json.dumps(job.slim(pull))),
            {"body": "b", "html_url": "h", "head": {"ref": "r", "repo": "o/r"}},
        )


if __name__ == "__main__":
    unittest.main()
