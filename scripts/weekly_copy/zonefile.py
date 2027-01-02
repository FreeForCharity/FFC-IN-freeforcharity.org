"""
Write Cloudflare's records as a standard zone file, which other DNS hosts can import.

The `; cf_tags=cf-proxied:` note is the one Cloudflare's own export uses. Other hosts read
it as a comment. Records a zone file cannot hold are reported, never dropped quietly.
"""
import re

HOSTNAME_TYPES = {"CNAME", "MX", "NS", "PTR", "DNAME"}
PLAIN_TYPES = {"A", "AAAA", "CAA", "DS", "DNSKEY", "TLSA", "SSHFP", "NAPTR", "HTTPS", "SVCB",
               "LOC", "CERT", "SMIMEA", "URI", "OPENPGPKEY"}


def dotted(name):
    return name if name.endswith(".") else name + "."


def text_value(content):
    """TXT text comes back either already quoted or bare. Long text goes out in parts of 255."""
    content = content.strip()
    if re.fullmatch(r'"(?:[^"\\]|\\.)*"(?:\s+"(?:[^"\\]|\\.)*")*', content, re.S):
        return re.sub(r"\s*\n\s*", " ", content)
    raw = content.encode()
    parts = [raw[i : i + 255] for i in range(0, len(raw), 255)] or [b""]
    def quoted(part):
        out = ""
        for b in part:
            c = chr(b)
            out += "\\" + c if c in '"\\' else c if 32 <= b < 127 else f"\\{b:03d}"
        return f'"{out}"'
    return " ".join(quoted(p) for p in parts)


def record_line(r):
    kind, content, data = r["type"], r["content"], r.get("data") or {}
    if kind == "TXT" or kind == "SPF":
        value = text_value(content)
    elif kind == "MX":
        value = f"{r['priority']} {dotted(content)}"
    elif kind == "SRV":
        value = f"{data['priority']} {data['weight']} {data['port']} {dotted(data['target'])}"
    elif kind in HOSTNAME_TYPES:
        value = dotted(content)
    elif kind in PLAIN_TYPES:
        value = content
    else:
        return None
    ttl = 300 if r.get("ttl", 1) == 1 else r["ttl"]
    proxied = "true" if r.get("proxied") else "false"
    return f"{dotted(r['name'])}\t{ttl}\tIN\t{kind}\t{value} ; cf_tags=cf-proxied:{proxied}"


def zone_file(zone, records):
    """Returns (text, how many records the file could not hold)."""
    lines, left_out = [], 0
    for r in sorted(records, key=lambda r: (r["name"], r["type"], r["content"])):
        line = record_line(r)
        if line is None:
            left_out += 1
            lines.append(f"; not in zone file form, see the .json file: {r['type']} {r['name']}")
        else:
            lines.append(line)
    head = [
        f"; DNS records of {zone}, from FFC's weekly copy",
        "; Import this at the new DNS host, then change the name servers where the name is registered.",
        f"$ORIGIN {dotted(zone)}",
        "$TTL 300",
    ]
    return "\n".join(head + lines) + "\n", left_out
