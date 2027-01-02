"""
Small clients for the weekly copy: Azure sign-in, Key Vault, OneDrive, GitHub and
Cloudflare. Stdlib only.

This repository and its run logs are public. Nothing here prints a name, an address,
a response body or an exception's own text. Callers get a Problem with a fixed sentence.
"""
import base64
import json
import os
import re
import threading
import time
import urllib.error
import urllib.parse
import urllib.request

GRAPH = "https://graph.microsoft.com/v1.0"
GITHUB = "https://api.github.com"
CLOUDFLARE = "https://api.cloudflare.com/client/v4"
VAULT = "https://kv-ffc-admin-prod-cbm.vault.azure.net"

# The only secrets this job may read. All three are read-only keys.
READ_KEYS = {
    "github": "read-all-cbm-ffc-copilot-mcp-github-pat",
    "cloudflare-ffc": "read-all-ffc-cloudflare-api-token-zone-and-dns",
    "cloudflare-cm": "read-all-cm-cloudflare-api-token-zone-and-dns",
}


class Problem(Exception):
    """A failure that is safe to print: the text is always one we wrote."""


class NotAllowed(Problem):
    """The service said no (401, 403 or 404) to one read."""


def http(method, url, headers=None, body=None, timeout=120, tries=5):
    """One request with retries. Returns (status, headers, bytes)."""
    if isinstance(body, (dict, list)):
        body = json.dumps(body).encode()
        headers = {**(headers or {}), "Content-Type": "application/json"}
    for attempt in range(tries):
        req = urllib.request.Request(url, data=body, headers=headers or {}, method=method)
        try:
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.status, r.headers, r.read()
        except urllib.error.HTTPError as e:
            data = e.read()
            limited = e.code == 429 or (
                e.code == 403 and (e.headers.get("Retry-After") or b"rate limit" in data.lower())
            )
            if not (limited or e.code >= 500) or attempt == tries - 1:
                return e.code, e.headers, data
            wait = int(e.headers.get("Retry-After") or 0) or (60 if limited else 2**attempt * 3)
            time.sleep(min(wait, 300))
        except OSError:
            if attempt == tries - 1:
                raise Problem("a service did not answer after several tries") from None
            time.sleep(2**attempt * 3)


def mask(value):
    if os.environ.get("GITHUB_ACTIONS") == "true":
        for line in value.splitlines():
            if line.strip():
                print(f"::add-mask::{line}", flush=True)


# ---------------------------------------------------------------------------
# Azure: short-lived tokens straight from this run's own GitHub identity
# ---------------------------------------------------------------------------
class AzureIdentity:
    """Trades the run's GitHub identity for an Azure token, and renews it. A copy can
    outlast one token, and an `az login` made with this method cannot renew itself."""

    def __init__(self, client_id, tenant_id, scope):
        if not client_id or not tenant_id:
            raise Problem("an Azure client or tenant id is missing from the environment")
        self.client_id, self.tenant_id, self.scope = client_id, tenant_id, scope
        self.value, self.until, self.lock = None, 0, threading.Lock()

    def token(self):
        with self.lock:
            if self.value and time.time() < self.until - 600:
                return self.value
            url = os.environ["ACTIONS_ID_TOKEN_REQUEST_URL"] + "&audience=api://AzureADTokenExchange"
            bearer = {"Authorization": "Bearer " + os.environ["ACTIONS_ID_TOKEN_REQUEST_TOKEN"]}
            status, _, data = http("GET", url, bearer)
            if status != 200:
                raise Problem("GitHub did not give this run an identity token")
            assertion = json.loads(data)["value"]
            mask(assertion)
            form = urllib.parse.urlencode(
                {
                    "client_id": self.client_id,
                    "scope": self.scope,
                    "grant_type": "client_credentials",
                    "client_assertion_type": "urn:ietf:params:oauth:client-assertion-type:jwt-bearer",
                    "client_assertion": assertion,
                }
            ).encode()
            status, _, data = http(
                "POST",
                f"https://login.microsoftonline.com/{self.tenant_id}/oauth2/v2.0/token",
                {"Content-Type": "application/x-www-form-urlencoded"},
                form,
            )
            if status != 200:
                raise Problem("Azure refused the sign-in")
            answer = json.loads(data)
            mask(answer["access_token"])
            self.value, self.until = answer["access_token"], time.time() + int(answer["expires_in"])
            return self.value


def read_key(identity, which):
    """One named read-only key from the vault. There is no way to ask for another."""
    name = READ_KEYS[which]
    status, _, data = http(
        "GET",
        f"{VAULT}/secrets/{name}?api-version=7.4",
        {"Authorization": "Bearer " + identity.token()},
    )
    if status != 200:
        raise Problem(f"the {which} key could not be read from the vault ({status})")
    value = json.loads(data)["value"].strip().strip('"')
    if not value:
        raise Problem(f"the {which} key is empty")
    mask(value)
    return value


# ---------------------------------------------------------------------------
# OneDrive's own checksum (QuickXorHash)
# ---------------------------------------------------------------------------
class QuickXor:
    """Every byte is XORed into a 160-bit ring, 11 bits further on each time. Bytes that are
    160 apart land on the same spot, so whole 160-byte rows are XORed together first."""

    ROW = 160

    def __init__(self):
        self.rows, self.length, self.rest = 0, 0, b""

    def update(self, data):
        self.length += len(data)
        data = self.rest + data
        cut = len(data) - len(data) % self.ROW
        self.rest, data = data[cut:], data[:cut]
        if not data:
            return
        rows = len(data) // self.ROW
        value = int.from_bytes(data, "little")
        while rows > 1:
            half = (rows + 1) // 2
            bits = half * self.ROW * 8
            value = (value >> bits) ^ (value & ((1 << bits) - 1))
            rows = half
        self.rows ^= value

    def digest(self):
        row = self.rows ^ int.from_bytes(self.rest, "little")
        ring, full = 0, (1 << 160) - 1
        for i, byte in enumerate(row.to_bytes(self.ROW, "little")):
            shift = (i * 11) % 160
            ring ^= ((byte << shift) | (byte >> (160 - shift))) & full
        ring ^= self.length << 96
        return base64.b64encode((ring & full).to_bytes(20, "little")).decode()


# ---------------------------------------------------------------------------
# OneDrive
# ---------------------------------------------------------------------------
class Drive:
    """The backup drive, seen only through this job's own folder."""

    ROOT = "/1-Backups/Weekly copy of sites and domains"
    CHUNK = 10 * 1024 * 1024  # a multiple of 320 KiB, as the upload service requires

    def __init__(self, identity, base):
        base = "/" + (base or "").strip().strip("/")
        if not re.match(r"^/(drives|users)/[^/]+", base):
            raise Problem("ONEDRIVE_DRIVE_BASE must be /drives/<id> or /users/<upn>/drive")
        self.identity, self.base = identity, base

    def call(self, method, path, body=None):
        url = path if path.startswith("https://") else GRAPH + self.base + path
        status, _, data = http(
            method, url, {"Authorization": "Bearer " + self.identity.token()}, body
        )
        return status, (json.loads(data) if data else {})

    def at(self, path):
        """The address of something inside this job's folder. Refuses to leave it."""
        parts = [p for p in path.split("/") if p]
        if any(p in (".", "..") for p in parts):
            raise Problem("a OneDrive path tried to leave the weekly copy folder")
        return "/root:" + urllib.parse.quote("/".join([self.ROOT, *parts])) + ":"

    def space(self):
        status, d = self.call("GET", "?$select=quota")
        quota = d.get("quota") or {}
        if status != 200 or "total" not in quota or "used" not in quota:
            raise Problem(f"OneDrive did not say how much room is left ({status})")
        return quota["total"], quota.get("remaining", quota["total"] - quota["used"])

    def item(self, path=""):
        status, d = self.call("GET", self.at(path))
        if status == 404:
            return None
        if status != 200:
            raise Problem(f"OneDrive refused to open the weekly copy folder ({status})")
        return d

    def children(self, path=""):
        url, out = self.at(path) + "/children?$top=200", []
        while url:
            status, d = self.call("GET", url)
            if status == 404:
                return []
            if status != 200:
                raise Problem(f"OneDrive refused to list the weekly copy folder ({status})")
            out += d["value"]
            url = d.get("@odata.nextLink")
        return out

    def put(self, path, local):
        """Upload one file, then compare OneDrive's size and checksum with ours."""
        size, check = os.path.getsize(local), QuickXor()
        if size == 0:
            raise Problem("an empty file was about to be uploaded")
        status, session = self.call(
            "POST",
            self.at(path) + "/createUploadSession",
            {"item": {"@microsoft.graph.conflictBehavior": "replace"}},
        )
        if status != 200:
            raise Problem(f"OneDrive refused an upload ({status})")
        url, sent, item, trouble = session["uploadUrl"], 0, None, 0
        with open(local, "rb") as f:
            while item is None:
                f.seek(sent)
                part = f.read(self.CHUNK)
                span = f"bytes {sent}-{sent + len(part) - 1}/{size}"
                try:
                    status, _, data = http(
                        "PUT", url, {"Content-Range": span}, part, timeout=300, tries=1
                    )
                except Problem:
                    status, data = 0, b""
                if status in (200, 201):
                    item = json.loads(data)
                elif status == 202:
                    sent = int(json.loads(data)["nextExpectedRanges"][0].split("-")[0])
                else:
                    trouble += 1
                    if trouble > 8:
                        raise Problem("an upload to OneDrive kept failing")
                    time.sleep(min(5 * 2**trouble, 120))
                    status, _, data = http("GET", url)
                    if status == 200:
                        sent = int(json.loads(data)["nextExpectedRanges"][0].split("-")[0])
            f.seek(0)
            while part := f.read(self.CHUNK):
                check.update(part)
        theirs = self.checksum(item)
        for _ in range(6):
            if theirs:
                break
            time.sleep(5)
            item = self.item(path) or {}
            theirs = self.checksum(item)
        if item.get("size") != size or theirs != check.digest():
            raise Problem("a file on OneDrive does not match the one that was sent")
        return {"size": size, "quickXorHash": theirs}

    @staticmethod
    def checksum(item):
        return ((item.get("file") or {}).get("hashes") or {}).get("quickXorHash")

    def get(self, path, local):
        item = self.item(path)
        if not item or "@microsoft.graph.downloadUrl" not in item:
            raise Problem("a file is missing from the weekly copy")
        check, got = QuickXor(), 0
        # The download address is pre-signed: it never gets our token and is never printed.
        with urllib.request.urlopen(item["@microsoft.graph.downloadUrl"], timeout=120) as r:
            with open(local, "wb") as f:
                while part := r.read(self.CHUNK):
                    check.update(part)
                    got += len(part)
                    f.write(part)
        if got != item["size"] or check.digest() != self.checksum(item):
            raise Problem("a file from OneDrive came back different from the stored one")

    def read_json(self, path):
        item = self.item(path)
        if not item or "@microsoft.graph.downloadUrl" not in item:
            return None
        with urllib.request.urlopen(item["@microsoft.graph.downloadUrl"], timeout=60) as r:
            return json.load(r)

    def recycle(self, item, parent):
        """Move one item to OneDrive's recycle bin, where it stays restorable. The caller says
        which of this job's folders it must be a direct child of, and this asks OneDrive again
        before it acts, so a wrong id cannot reach any other folder."""
        folder = self.item(parent)
        status, now = self.call("GET", f"/items/{item['id']}?$select=id,name,parentReference")
        if (
            not folder
            or status != 200
            or now["name"] != item["name"]
            or now["parentReference"].get("id") != folder["id"]
        ):
            raise Problem("clean-up stopped: an old copy was not where it should be")
        status, _ = self.call("DELETE", f"/items/{item['id']}")
        if status != 204:
            raise Problem(f"an old copy could not be removed ({status})")


# ---------------------------------------------------------------------------
# GitHub and Cloudflare, GET only
# ---------------------------------------------------------------------------
class GitHub:
    # Other FFC jobs share this key's hourly allowance, so this one leaves some for them.
    LEAVE = 1200

    def __init__(self, key):
        self.headers = {
            "Authorization": "Bearer " + key,
            "Accept": "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
            "User-Agent": "ffc-weekly-copy",
        }

    def get(self, path):
        url = path if path.startswith("https://") else GITHUB + path
        status, headers, data = http("GET", url, self.headers)
        if int(headers.get("X-RateLimit-Remaining") or self.LEAVE) < self.LEAVE:
            wait = int(headers.get("X-RateLimit-Reset") or 0) - time.time() + 5
            time.sleep(max(0, min(wait, 3700)))
        if status in (401, 403, 404, 410):
            raise NotAllowed(f"GitHub refused a read ({status})")
        if status != 200:
            raise Problem(f"GitHub did not answer a read ({status})")
        return headers, data

    def one(self, path):
        return json.loads(self.get(path)[1])

    def every(self, path, key=None):
        url, out = path + ("&" if "?" in path else "?") + "per_page=100", []
        while url:
            headers, data = self.get(url)
            page = json.loads(data)
            out += page[key] if key else page
            more = re.search(r'<([^>]+)>; rel="next"', headers.get("Link") or "")
            url = more.group(1) if more else None
            if url and not url.startswith(GITHUB + "/"):
                raise Problem("GitHub sent a next page on another site")
        return out


    def download(self, path, local):
        """Fetch an Actions artifact. GitHub answers with a pre-signed address on another
        host, which must not receive our key, so the redirect is followed by hand."""

        class Stay(urllib.request.HTTPRedirectHandler):
            def redirect_request(self, *args):
                return None

        try:
            req = urllib.request.Request(GITHUB + path, headers=self.headers)
            urllib.request.build_opener(Stay).open(req, timeout=60)
            raise Problem("GitHub did not hand over an artifact")
        except urllib.error.HTTPError as e:
            if e.code in (401, 403, 404, 410):
                raise NotAllowed(f"GitHub refused an artifact ({e.code})") from None
            place = e.headers.get("Location") or ""
        if not place.startswith("https://"):
            raise Problem("GitHub did not hand over an artifact")
        with urllib.request.urlopen(place, timeout=120) as r, open(local, "wb") as f:
            while part := r.read(1 << 20):
                f.write(part)


class Cloudflare:
    def __init__(self, key):
        self.headers = {"Authorization": "Bearer " + key, "User-Agent": "ffc-weekly-copy"}

    def get(self, path):
        # Cloudflare allows 1,200 requests in five minutes for one user.
        time.sleep(0.26)
        status, _, data = http("GET", CLOUDFLARE + path, self.headers)
        if status in (400, 401, 403, 404):
            raise NotAllowed(f"Cloudflare refused a read ({status})")
        if status != 200:
            raise Problem(f"Cloudflare did not answer a read ({status})")
        return json.loads(data)

    def every(self, path, size):
        page, out = 1, []
        while True:
            d = self.get(f"{path}{'&' if '?' in path else '?'}per_page={size}&page={page}")
            out += d["result"]
            info = d.get("result_info") or {}
            if page >= (info.get("total_pages") or 1):
                if "total_count" in info and len(out) != info["total_count"]:
                    raise Problem("Cloudflare's list changed while it was being read")
                return out
            page += 1
