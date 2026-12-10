#!/usr/bin/env python3
"""
Static, Accessibility, ES Module & 42-Score Clinical Verification Gate for OpenNeuroScores
Repository: https://github.com/prazg/open-neuroscores (https://prazg.github.io/open-neuroscores/)
Python 3.12 stdlib only (zero external dependencies).
"""

from __future__ import annotations

import json
import math
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent

VOID_HTML_ELEMENTS = frozenset(
    {
        "area",
        "base",
        "br",
        "col",
        "embed",
        "hr",
        "img",
        "input",
        "link",
        "meta",
        "param",
        "source",
        "track",
        "wbr",
    }
)

EXPECTED_DOMAINS = {
    "trauma-icu": 7,
    "cerebrovascular": 8,
    "neuro-ir-stroke": 5,
    "neuro-oncology-srs": 6,
    "skull-base-cn": 5,
    "spine": 6,
    "pediatric": 3,
    "functional-epilepsy": 2,
}

EXPECTED_SCORE_IDS = [
    # Trauma & Neuro-ICU (7)
    "gcs-p",
    "marshall-ct",
    "rotterdam-ct",
    "four-coma",
    "impact-core",
    "denver-bcvi",
    "oslo-csdh",
    # Cerebrovascular & Hemorrhage (8)
    "hunt-hess",
    "wfns-sah",
    "fisher-mfisher",
    "ich-score",
    "func-score",
    "phases-aneurysm",
    "sm-lawton-young",
    "borden-cognard",
    # Neuro-IR & Stroke (5)
    "nihss",
    "mrs",
    "aspects",
    "etici",
    "abcd2",
    # Neuro-Oncology & SRS (6)
    "kps-ecog",
    "rano-resect",
    "ds-gpa",
    "rpa-glioma",
    "simpson-grade",
    "pollock-flickinger",
    # Skull-Base & Cranial Nerves (5)
    "house-brackmann",
    "gardner-robertson",
    "koos-vs",
    "knosp-cavernous",
    "keros-esposito",
    # Spine Trauma, Oncology & Myelopathy (6)
    "asia-isncsci",
    "mjoa-nurick",
    "tlics",
    "slic",
    "sins-bilsky",
    "srs-schwab",
    # Pediatric Neurosurgery (3)
    "kulkarni-etvss",
    "evans-fohr",
    "rotterdam-pcms",
    # Functional, Epilepsy & Pain (2)
    "engel-ilae",
    "bni-facial",
]

EXPECTED_PRESETS = {
    "severe-tbi-call": "Severe TBI Call",
    "asah-admission": "aSAH Admission",
    "acute-lvo-stroke": "Acute LVO Stroke",
    "spinal-cord-trauma": "Spinal Cord Trauma",
    "spine-oncology-mdt": "Spine Oncology MDT",
    "pediatric-hydrocephalus": "Pediatric Hydrocephalus",
}

MANDATORY_VERIFIED_PMIDS = [
    "11283388",  # Hemphill 2001 ICH
    "16331165",  # Maas 2005 Rotterdam CT
    "24290159",  # Greving 2014 PHASES
    "3760956",   # Spetzler-Martin 1986 AVM
    "7862961",   # Cognard 1995 dAVF
    "10905241",  # Barber 2000 ASPECTS
    "32931399",  # Sperduto 2020 Updated DS-GPA
    "35961053",  # Karschnia 2023 RANO-Resect
    "3921901",   # House-Brackmann 1985
    "8232800",   # Knosp 1993
    "20562730",  # Fisher 2010 SINS
    "16307197",  # Lee/Vaccaro 2005 TLICS
    "19446842",  # Kulkarni 2009 ETVSS
    "32072230",  # Dhaenens 2020 Rotterdam pCMS
]

FORBIDDEN_UNRELATED_PMIDS = [
    "24332025",
    "32783738",
    "37142478",
    "8232902",
    "18552315",
]


class OpenNeuroScoresHTMLParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.tag_stack: list[tuple[str, int]] = []
        self.errors: list[str] = []
        self.ids: set[str] = set()
        self.classes: set[str] = set()
        self.anchors: list[dict[str, str]] = []
        self.scripts: list[dict[str, str]] = []
        self.links: list[dict[str, str]] = []
        self.media: list[dict[str, str]] = []
        self.labels_for: set[str] = set()
        self.form_controls: list[dict[str, object]] = []
        self.html_attrs: dict[str, str] = {}
        self.in_label_depth = 0

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = {k: (v if v is not None else "") for k, v in attrs}
        line, _ = self.getpos()
        if tag == "html":
            self.html_attrs = attr_map
        if tag == "label":
            self.in_label_depth += 1
            if "for" in attr_map:
                self.labels_for.add(attr_map["for"])

        el_id = attr_map.get("id", "").strip()
        if el_id:
            if el_id in self.ids:
                self.errors.append(f"Duplicate HTML id='{el_id}' at line {line}")
            self.ids.add(el_id)

        for cls in attr_map.get("class", "").split():
            self.classes.add(cls)

        if tag == "a":
            self.anchors.append(attr_map)
        elif tag == "script":
            self.scripts.append(attr_map)
        elif tag == "link":
            self.links.append(attr_map)
        elif tag in {"img", "iframe", "source", "video", "audio"}:
            self.media.append({"tag": tag, **attr_map})
        elif tag in {"input", "select", "textarea"}:
            self.form_controls.append(
                {
                    "tag": tag,
                    "id": el_id,
                    "aria_label": attr_map.get("aria-label", ""),
                    "wrapped_in_label": self.in_label_depth > 0,
                    "line": line,
                }
            )

        if tag not in VOID_HTML_ELEMENTS:
            self.tag_stack.append((tag, line))

    def handle_startendtag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = {k: (v if v is not None else "") for k, v in attrs}
        line, _ = self.getpos()
        el_id = attr_map.get("id", "").strip()
        if el_id:
            if el_id in self.ids:
                self.errors.append(f"Duplicate HTML id='{el_id}' at line {line}")
            self.ids.add(el_id)
        for cls in attr_map.get("class", "").split():
            self.classes.add(cls)
        if tag == "link":
            self.links.append(attr_map)
        elif tag in {"input", "select", "textarea"}:
            self.form_controls.append(
                {
                    "tag": tag,
                    "id": el_id,
                    "aria_label": attr_map.get("aria-label", ""),
                    "wrapped_in_label": self.in_label_depth > 0,
                    "line": line,
                }
            )

    def handle_endtag(self, tag: str) -> None:
        line, _ = self.getpos()
        if tag in VOID_HTML_ELEMENTS:
            return
        if tag == "label" and self.in_label_depth > 0:
            self.in_label_depth -= 1
        if not self.tag_stack:
            self.errors.append(f"Unexpected closing </{tag}> at line {line}")
            return
        open_tag, open_line = self.tag_stack.pop()
        if open_tag != tag:
            self.errors.append(
                f"Mismatched closing </{tag}> at line {line} for <{open_tag}> opened at line {open_line}"
            )


def srgb_to_linear(channel_255: int) -> float:
    c = channel_255 / 255.0
    return c / 12.92 if c <= 0.04045 else math.pow((c + 0.055) / 1.055, 2.4)


def hex_to_rgb(hex_color: str) -> tuple[int, int, int]:
    cleaned = hex_color.strip().lstrip("#")
    if len(cleaned) == 3:
        cleaned = "".join(ch * 2 for ch in cleaned)
    return int(cleaned[0:2], 16), int(cleaned[2:4], 16), int(cleaned[4:6], 16)


def contrast_ratio(fg_hex: str, bg_hex: str) -> float:
    def lum(hx: str) -> float:
        r, g, b = hex_to_rgb(hx)
        return 0.2126 * srgb_to_linear(r) + 0.7152 * srgb_to_linear(g) + 0.0722 * srgb_to_linear(b)

    l1, l2 = lum(fg_hex), lum(bg_hex)
    bright, dark = (l1, l2) if l1 >= l2 else (l2, l1)
    return (bright + 0.05) / (dark + 0.05)


def extract_css_variables(css_text: str, marker: str) -> dict[str, str]:
    idx = css_text.find(marker)
    if idx < 0:
        return {}
    brace_open = css_text.find("{", idx)
    depth = 0
    block = []
    for ch in css_text[brace_open:]:
        if ch == "{":
            depth += 1
            if depth == 1:
                continue
        elif ch == "}":
            depth -= 1
            if depth == 0:
                break
        if depth >= 1:
            block.append(ch)
    body = "".join(block)
    return {
        m.group(1): m.group(2).strip()
        for m in re.finditer(r"(--[a-zA-Z0-9_-]+)\s*:\s*([^;]+);", body)
    }


def check_js_balanced_syntax(source: str, label: str) -> list[str]:
    errors: list[str] = []
    stack: list[tuple[str, int, bool]] = []
    pairs = {"(": ")", "[": "]", "{": "}"}
    closers = {")": "(", "]": "[", "}": "{"}
    mode = "CODE"
    template_lines: list[int] = []
    prev_sig = "("
    i = 0
    n = len(source)
    line = 1

    while i < n:
        ch = source[i]
        nxt = source[i + 1] if i + 1 < n else ""
        if mode == "TEMPLATE":
            if ch == "\n":
                line += 1
                i += 1
                continue
            if ch == "\\":
                if nxt == "\n":
                    line += 1
                i += 2
                continue
            if ch == "`":
                template_lines.pop()
                mode = "CODE"
                prev_sig = "`"
                i += 1
                continue
            if ch == "$" and nxt == "{":
                stack.append(("{", line, True))
                mode = "CODE"
                prev_sig = "{"
                i += 2
                continue
            i += 1
            continue

        if ch == "\n":
            line += 1
            i += 1
            continue
        if ch.isspace():
            i += 1
            continue
        if ch == "/" and nxt == "/":
            while i < n and source[i] != "\n":
                i += 1
            continue
        if ch == "/" and nxt == "*":
            i += 2
            while i + 1 < n and not (source[i] == "*" and source[i + 1] == "/"):
                if source[i] == "\n":
                    line += 1
                i += 1
            i += 2
            continue
        if ch in {"'", '"'}:
            quote = ch
            start_line = line
            i += 1
            while i < n and source[i] != quote:
                if source[i] == "\\":
                    i += 2
                    continue
                if source[i] == "\n":
                    errors.append(f"{label}: Unterminated {quote} string at line {start_line}")
                    break
                i += 1
            prev_sig = quote
            i += 1
            continue
        if ch == "`":
            template_lines.append(line)
            mode = "TEMPLATE"
            i += 1
            continue
        if ch == "/" and prev_sig in {"(", ",", "=", ":", "[", "!", "&", "|", "?", "{", "}", ";"}:
            start_line = line
            i += 1
            in_cc = False
            while i < n:
                rc = source[i]
                if rc == "\\":
                    i += 2
                    continue
                if rc == "[":
                    in_cc = True
                elif rc == "]":
                    in_cc = False
                elif rc == "/" and not in_cc:
                    i += 1
                    while i < n and source[i].isalpha():
                        i += 1
                    break
                elif rc == "\n":
                    errors.append(f"{label}: Unterminated regex literal at line {start_line}")
                    break
                i += 1
            prev_sig = "/"
            continue
        if ch in pairs:
            stack.append((ch, line, False))
            prev_sig = ch
        elif ch in closers:
            if not stack:
                errors.append(f"{label}: Unexpected '{ch}' at line {line}")
            else:
                open_ch, open_line, resumes = stack.pop()
                if open_ch != closers[ch]:
                    errors.append(f"{label}: Mismatched '{ch}' at line {line} for '{open_ch}' opened at line {open_line}")
                elif resumes:
                    mode = "TEMPLATE"
                    i += 1
                    continue
            prev_sig = ch
        else:
            prev_sig = ch
        i += 1

    for tl in template_lines:
        errors.append(f"{label}: Unterminated template literal at line {tl}")
    for och, oline, _ in stack:
        errors.append(f"{label}: Unclosed '{och}' opened at line {oline}")
    return errors


def extract_block_after(source: str, marker: str, open_ch: str = "{", close_ch: str = "}") -> str:
    idx = source.find(marker)
    if idx < 0:
        return ""
    start = source.find(open_ch, idx)
    if start < 0:
        return ""
    depth = 0
    in_str: str | None = None
    in_line_comment = False
    in_block_comment = False
    i = start
    n = len(source)
    while i < n:
        ch = source[i]
        nxt = source[i + 1] if i + 1 < n else ""
        if in_line_comment:
            if ch == "\n":
                in_line_comment = False
            i += 1
            continue
        if in_block_comment:
            if ch == "*" and nxt == "/":
                in_block_comment = False
                i += 2
            else:
                i += 1
            continue
        if in_str:
            if ch == "\\":
                i += 2
                continue
            if ch == in_str:
                in_str = None
            i += 1
            continue
        if ch == "/" and nxt == "/":
            in_line_comment = True
            i += 2
            continue
        if ch == "/" and nxt == "*":
            in_block_comment = True
            i += 2
            continue
        if ch in {"'", '"', "`"}:
            in_str = ch
            i += 1
            continue
        if ch == open_ch:
            depth += 1
        elif ch == close_ch:
            depth -= 1
            if depth == 0:
                return source[start : i + 1]
        i += 1
    return ""


def extract_score_engine_handlers(engine_src: str) -> dict[str, str]:
    block = extract_block_after(engine_src, "const SCORE_ENGINE_MAP =", "{", "}")
    if not block:
        return {}
    handlers: dict[str, str] = {}
    depth = 0
    in_str: str | None = None
    in_line_comment = False
    in_block_comment = False
    i = 0
    n = len(block)

    while i < n:
        ch = block[i]
        nxt = block[i + 1] if i + 1 < n else ""
        if in_line_comment:
            if ch == "\n":
                in_line_comment = False
            i += 1
            continue
        if in_block_comment:
            if ch == "*" and nxt == "/":
                in_block_comment = False
                i += 2
            else:
                i += 1
            continue
        if in_str:
            if ch == "\\":
                i += 2
                continue
            if ch == in_str:
                in_str = None
            i += 1
            continue
        if ch == "/" and nxt == "/":
            in_line_comment = True
            i += 2
            continue
        if ch == "/" and nxt == "*":
            in_block_comment = True
            i += 2
            continue

        if depth == 1:
            m = re.match(r"(['\"]?)([a-z0-9-]+)\1\s*:\s*\(inp\)\s*=>\s*\{", block[i:])
            if m:
                key = m.group(2)
                body_start = i + m.end() - 1
                body = extract_block_after(block[body_start:], "{", "{", "}")
                handlers[key] = body
                i = body_start + len(body)
                continue

        if ch in {"'", '"', "`"}:
            in_str = ch
            i += 1
            continue
        if ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
        i += 1
    return handlers


def main() -> int:
    failures: list[str] = []
    passed = 0

    def check(cond: bool, ok_msg: str, fail_msg: str) -> None:
        nonlocal passed
        if cond:
            passed += 1
            print(f"  [PASS] {ok_msg}")
        else:
            failures.append(fail_msg)
            print(f"  [FAIL] {fail_msg}")

    print("=" * 78)
    print("OpenNeuroScores — 42-Score Neurosurgery Suite Verification Gate")
    print("=" * 78)

    required_files = [
        "index.html",
        "manifest.webmanifest",
        "sw.js",
        "css/styles.css",
        "assets/icon.svg",
        "js/app.js",
        "js/scoresCatalog.js",
        "js/scoreEngines.js",
        "js/bundleExporter.js",
        "tests/verify_open_neuroscores.py",
        ".github/workflows/pages.yml",
        ".gitignore",
        "LICENSE",
        "README.md",
    ]

    print("\n1. File Manifest, PWA, SVG & GitHub Pages Workflow Checks...")
    for rel in required_files:
        p = ROOT / rel
        check(p.is_file() and p.stat().st_size > 0, f"Present & non-empty: {rel}", f"Missing/empty: {rel}")

    check((ROOT / ".nojekyll").is_file(), "Present: .nojekyll", "Missing .nojekyll")

    license_txt = (ROOT / "LICENSE").read_text(encoding="utf-8")
    check(
        "MIT License" in license_txt and "2026" in license_txt and "Prajwal Ghimire" in license_txt,
        "MIT License 2026 Dr Prajwal Ghimire valid",
        "LICENSE missing MIT 2026 attribution",
    )

    pages_yml = (ROOT / ".github/workflows/pages.yml").read_text(encoding="utf-8")
    check(
        'python-version: "3.12"' in pages_yml
        and "python tests/verify_open_neuroscores.py" in pages_yml
        and "actions/checkout@v7" in pages_yml
        and "actions/setup-python@v7" in pages_yml
        and "actions/configure-pages@v6" in pages_yml
        and "actions/upload-pages-artifact@v5" in pages_yml
        and "actions/deploy-pages@v5" in pages_yml,
        "GitHub Pages workflow runs Python 3.12 verify_open_neuroscores.py with v7/v6/v5 actions",
        "Incomplete or outdated .github/workflows/pages.yml",
    )

    manifest = json.loads((ROOT / "manifest.webmanifest").read_text(encoding="utf-8"))
    check(
        manifest.get("short_name") == "OpenNeuroScores"
        and manifest.get("start_url") == "./index.html"
        and (ROOT / manifest["icons"][0]["src"].lstrip("./")).is_file(),
        "manifest.webmanifest valid for OpenNeuroScores with existing icon",
        "Invalid manifest.webmanifest or missing icon",
    )

    sw_txt = (ROOT / "sw.js").read_text(encoding="utf-8")
    sw_assets = re.findall(r"['\"](\./[^'\"]*)['\"]", sw_txt)
    missing_sw_files = [a for a in sw_assets if a != "./" and not (ROOT / a.lstrip("./")).is_file()]
    check(
        all(
            f"./{p}" in sw_assets
            for p in required_files
            if p.endswith((".html", ".webmanifest", ".css", ".svg", ".js")) and p != "sw.js"
        )
        and not missing_sw_files,
        f"sw.js precaches all {len(sw_assets)} static HTML/CSS/JS/SVG/manifest assets",
        f"Service worker asset mismatch: missing={missing_sw_files}",
    )

    try:
        svg_root = ET.fromstring((ROOT / "assets/icon.svg").read_text(encoding="utf-8"))
        svg_ok = svg_root.tag.endswith("svg") and svg_root.attrib.get("viewBox") == "0 0 64 64"
    except ET.ParseError:
        svg_ok = False
    check(svg_ok, "assets/icon.svg parses as valid XML with viewBox='0 0 64 64'", "Invalid XML or viewBox in assets/icon.svg")

    print("\n2. HTML5 Structure, Landmarks, Form Labels & Zero-CDN Policy...")
    html_txt = (ROOT / "index.html").read_text(encoding="utf-8")
    parser = OpenNeuroScoresHTMLParser()
    parser.feed(html_txt)
    parser.close()

    check(
        not parser.errors and not parser.tag_stack,
        "index.html tags balanced and all IDs unique",
        f"HTML errors: {parser.errors}, unclosed: {parser.tag_stack}",
    )
    check(
        parser.html_attrs.get("lang") == "en" and parser.html_attrs.get("data-theme") == "dark",
        '<html lang="en" data-theme="dark"> configured',
        "Missing lang/data-theme on <html>",
    )
    check(
        "prazg-suite-bar" in parser.classes
        and "skip-link" in parser.classes
        and "printable-report" in parser.ids
        and "case-id-input" in parser.ids
        and "theme-toggle" in parser.ids
        and "print-bundle-btn" in parser.ids,
        "Suite bar, skip link, #case-id-input, #theme-toggle, #print-bundle-btn & #printable-report present",
        "Missing required core DOM landmarks/controls in index.html",
    )

    unlabeled_controls = [
        c
        for c in parser.form_controls
        if not (c["wrapped_in_label"] or c["id"] in parser.labels_for or c["aria_label"])
    ]
    check(
        not unlabeled_controls,
        f"All {len(parser.form_controls)} static form controls have accessible labels",
        f"Unlabeled form controls: {unlabeled_controls}",
    )

    ext_scripts = [s.get("src", "") for s in parser.scripts if re.match(r"^(https?:)?//", s.get("src", ""), re.I)]
    ext_links = [l.get("href", "") for l in parser.links if re.match(r"^(https?:)?//", l.get("href", ""), re.I)]
    ext_media = [m.get("src", "") for m in parser.media if re.match(r"^(https?:)?//", m.get("src", ""), re.I)]
    check(
        not ext_scripts and not ext_links and not ext_media,
        "Zero external CDN scripts, stylesheets, or media in index.html",
        f"External CDNs detected: {ext_scripts + ext_links + ext_media}",
    )

    unsafe_links = [
        a.get("href")
        for a in parser.anchors
        if a.get("target") == "_blank" and not {"noopener", "noreferrer"}.issubset(set(a.get("rel", "").split()))
    ]
    broken_hashes = [a.get("href") for a in parser.anchors if a.get("href", "").startswith("#") and a["href"][1:] not in parser.ids]
    check(not unsafe_links, 'All target="_blank" links enforce rel="noopener noreferrer"', f"Unsafe blank links: {unsafe_links}")
    check(not broken_hashes, "All internal #hash anchors resolve to valid DOM IDs", f"Broken hash links: {broken_hashes}")
    check(
        "Non-SaMD" in html_txt and "Zero-PHI" in html_txt and "https://prazg.github.io/" in html_txt,
        "Non-SaMD, Zero-PHI & prazg.github.io suite links present in index.html",
        "Missing Non-SaMD, Zero-PHI, or prazg.github.io link in index.html",
    )

    print("\n3. CSS Syntax & WCAG 2.1 AA Mathematical Contrast Verification...")
    css_txt = (ROOT / "css/styles.css").read_text(encoding="utf-8")
    css_clean = re.sub(r"/\*.*?\*/", "", css_txt, flags=re.S)
    check(css_clean.count("{") == css_clean.count("}") and css_clean.count("{") > 20, f"css/styles.css balanced ({css_clean.count('{')} blocks)", "Unbalanced CSS braces")
    check(not re.findall(r"(?:@import\s+[^;]*https?:|url\(\s*['\"]?(?:https?:)?//)", css_clean, re.I), "Zero external CSS fonts or @imports", "External CSS dependency detected")
    check(
        ".prazg-suite-bar" in css_clean
        and ".skip-link" in css_clean
        and "overflow-x: clip;" in css_clean
        and "scroll-margin-top: 4.75rem;" in css_clean
        and ":focus-visible" in css_clean
        and "prefers-reduced-motion: reduce" in css_clean
        and "max-width: 960px" in css_clean
        and "@media print" in css_clean
        and "#printable-report" in css_clean,
        "CSS includes suite bar, skip-link, overflow-x: clip, scroll-margin-top, :focus-visible, reduced-motion, <=960px & @media print #printable-report",
        "CSS missing required responsive/a11y/print rules",
    )

    dark_vars = extract_css_variables(css_clean, '[data-theme="dark"]')
    light_vars = extract_css_variables(css_clean, '[data-theme="light"]')
    pairs = [
        ("Dark primary text", dark_vars["--text-primary"], dark_vars["--bg-primary"]),
        ("Dark secondary text", dark_vars["--text-secondary"], dark_vars["--bg-elevated"]),
        ("Dark muted text", dark_vars["--text-muted"], dark_vars["--bg-elevated"]),
        ("Dark cyan accent", dark_vars["--accent-cyan"], dark_vars["--bg-elevated"]),
        ("Dark emerald text", dark_vars["--accent-emerald-text"], dark_vars["--bg-elevated"]),
        ("Dark amber accent", dark_vars["--accent-amber"], dark_vars["--bg-elevated"]),
        ("Dark rose accent", dark_vars["--accent-rose"], dark_vars["--bg-elevated"]),
        ("Dark CTA btn", dark_vars["--btn-primary-text"], dark_vars["--btn-primary-bg"]),
        ("Light primary text", light_vars["--text-primary"], light_vars["--bg-primary"]),
        ("Light secondary text", light_vars["--text-secondary"], light_vars["--bg-elevated"]),
        ("Light muted text", light_vars["--text-muted"], light_vars["--bg-elevated"]),
        ("Light cyan on soft", light_vars["--accent-cyan"], light_vars["--accent-cyan-soft"]),
        ("Light emerald on soft", light_vars["--accent-emerald"], light_vars["--accent-emerald-soft"]),
        ("Light amber on soft", light_vars["--accent-amber"], light_vars["--accent-amber-soft"]),
        ("Light rose on soft", light_vars["--accent-rose"], light_vars["--accent-rose-soft"]),
        ("Light CTA btn", light_vars["--btn-primary-text"], light_vars["--btn-primary-bg"]),
    ]
    min_cr = 999.0
    bad_cr = []
    for lbl, fg, bg in pairs:
        cr = contrast_ratio(fg, bg)
        min_cr = min(min_cr, cr)
        if cr < 4.5:
            bad_cr.append(f"{lbl} ({fg}/{bg} = {cr:.2f}:1)")
    check(not bad_cr, f"All {len(pairs)} Dark/Light WCAG 2.1 AA pairs >= 4.5:1 (min = {min_cr:.2f}:1)", f"Contrast failures: {bad_cr}")

    print("\n4. JavaScript Syntax, ES Module Contracts & DOM ID Alignment...")
    js_files = ["js/app.js", "js/scoresCatalog.js", "js/scoreEngines.js", "js/bundleExporter.js"]
    js_sources = {f: (ROOT / f).read_text(encoding="utf-8") for f in js_files}

    all_js_errs = []
    for f, src in js_sources.items():
        all_js_errs.extend(check_js_balanced_syntax(src, f))
    check(not all_js_errs, f"All {len(js_files)} ES modules pass balanced syntax checks", f"JS syntax errors: {all_js_errs}")

    # Verify ES import/export parity across all JS modules
    missing_syms = []
    total_import_groups = 0
    for f, src in js_sources.items():
        import_blocks = re.findall(r"import\s*\{([^}]+)\}\s*from\s*['\"]\.\/([^'\"]+)['\"]", src, flags=re.S)
        total_import_groups += len(import_blocks)
        for syms_str, mod_name in import_blocks:
            mod_src = js_sources.get(f"js/{mod_name}", "")
            exports = set(re.findall(r"export\s+(?:const|function|class|let)\s+([A-Za-z0-9_$]+)", mod_src))
            for raw_sym in syms_str.split(","):
                sym = raw_sym.strip().split(" as ")[0].strip()
                if sym and sym not in exports:
                    missing_syms.append(f"{sym} imported in {f} from js/{mod_name}")
    check(total_import_groups >= 4 and not missing_syms, f"All {total_import_groups} ES module import groups match exports cleanly", f"Missing ES exports: {missing_syms}")

    dom_ids_used = set()
    for src in js_sources.values():
        dom_ids_used.update(re.findall(r"getElementById\(\s*['\"]([^'\"]+)['\"]\s*\)", src))
    missing_dom = sorted(dom_ids_used - parser.ids)
    check(len(dom_ids_used) >= 25 and not missing_dom, f"All {len(dom_ids_used)} getElementById(...) targets exist in index.html", f"Missing DOM IDs: {missing_dom}")

    print("\n5. Exhaustive 42-Score Catalog & Engine Validation (8 Subspecialties)...")
    catalog_src = js_sources["js/scoresCatalog.js"]
    engine_src = js_sources["js/scoreEngines.js"]
    bundle_src = js_sources["js/bundleExporter.js"]
    app_src = js_sources["js/app.js"]
    readme_txt = (ROOT / "README.md").read_text(encoding="utf-8")

    # Slice SCORES_CATALOG array specifically so domain metadata isn't counted
    catalog_array = extract_block_after(catalog_src, "export const SCORES_CATALOG =", "[", "]")
    catalog_entries = re.findall(r"\{\s*id:\s*'([a-z0-9-]+)',\s*name:\s*'.*?domainId:\s*'([a-z0-9-]+)'", catalog_array, flags=re.S)
    catalog_ids = [cid for cid, _ in catalog_entries]
    catalog_id_set = set(catalog_ids)
    engine_handlers = extract_score_engine_handlers(engine_src)
    engine_id_set = set(engine_handlers.keys())

    check(len(catalog_ids) == 42 and len(catalog_id_set) == 42, "scoresCatalog.js defines exactly 42 unique scores", f"Found {len(catalog_ids)} entries ({len(catalog_id_set)} unique) in scoresCatalog.js")
    check(len(engine_id_set) == 42, "scoreEngines.js defines exactly 42 dedicated engine handlers", f"Found {len(engine_id_set)} handlers in scoreEngines.js")

    for dom_id, exp_count in EXPECTED_DOMAINS.items():
        actual_count = sum(1 for _, d in catalog_entries if d == dom_id)
        check(
            actual_count == exp_count and f"id: '{dom_id}'" in catalog_src,
            f"Subspecialty '{dom_id}' verified with {actual_count} scores",
            f"Subspecialty '{dom_id}' expected {exp_count} scores, found {actual_count}",
        )

    missing_in_catalog = [sid for sid in EXPECTED_SCORE_IDS if sid not in catalog_id_set]
    missing_in_engines = [sid for sid in EXPECTED_SCORE_IDS if sid not in engine_id_set]
    check(not missing_in_catalog, "All 42 required score IDs present in scoresCatalog.js", f"Missing in catalog: {missing_in_catalog}")
    check(not missing_in_engines, "All 42 required score IDs implemented in scoreEngines.js", f"Missing in engines: {missing_in_engines}")

    required_fields = ("total", "gradeLabel", "severity", "mortalityOrOutcome", "actionSummary")
    incomplete_engines = [
        sid
        for sid, body in engine_handlers.items()
        if "return {" not in body or any(not re.search(rf"\b{fld}\b\s*[,:]", body) for fld in required_fields)
    ]
    check(
        len(engine_handlers) == 42
        and not incomplete_engines
        and not re.search(r"\b(TODO|FIXME|PLACEHOLDER)\b", engine_src, re.I),
        "All 42 score engine bodies return complete { total, gradeLabel, severity, mortalityOrOutcome, actionSummary } objects",
        f"Incomplete/stub engine handlers: {incomplete_engines}",
    )

    print("\n6. Case Bundle Presets, Exporters, Shortcuts & Verified PMIDs...")
    for pid, pname in EXPECTED_PRESETS.items():
        check(
            f"id: '{pid}'" in bundle_src and f"name: '{pname}'" in bundle_src and pname in readme_txt,
            f"On-Call Preset '{pname}' ({pid}) verified in bundleExporter.js & README.md",
            f"Missing preset '{pname}' ({pid})",
        )

    preset_score_refs = re.findall(r"scoreId:\s*'([a-z0-9-]+)'", bundle_src)
    bad_preset_refs = sorted(set(preset_score_refs) - catalog_id_set)
    check(len(preset_score_refs) >= 20 and not bad_preset_refs, f"All {len(preset_score_refs)} preset score references resolve cleanly to 42-score catalog", f"Unknown preset scoreIds: {bad_preset_refs}")

    check(
        "formatBundleMarkdown" in bundle_src
        and "formatBundlePlainText" in bundle_src
        and "formatBundleCsv" in bundle_src
        and "formatBundleJson" in bundle_src
        and "formatPrintableBundleHtml" in bundle_src
        and "formatPrintableBundleHtml" in app_src,
        "Markdown, Plain Text, CSV, JSON & B&W Printable Bundle exporters wired cleanly",
        "Missing bundle exporter functions or app.js wiring",
    )

    check(
        "e.key === '/'" in app_src
        and "e.key === 'Escape'" in app_src
        and "FAVORITES_STORAGE_KEY" in app_src
        and "localStorage" in app_src
        and "serviceWorker.register('./sw.js')" in app_src,
        "Instant Search ('/' & 'Escape'), localStorage starred favorites & sw.js registration verified",
        "Missing keyboard shortcuts, localStorage favorites, or SW registration in app.js",
    )

    for pmid in MANDATORY_VERIFIED_PMIDS:
        check(
            pmid in catalog_src and pmid in readme_txt,
            f"Verified NCBI PMID {pmid} embedded in scoresCatalog.js & README.md",
            f"Missing verified PMID {pmid} in scoresCatalog.js or README.md",
        )

    found_forbidden = []
    for bad_pmid in FORBIDDEN_UNRELATED_PMIDS:
        for fname, txt in [
            ("scoresCatalog.js", catalog_src),
            ("README.md", readme_txt),
            ("index.html", html_txt),
            ("app.js", app_src),
            ("bundleExporter.js", bundle_src),
            ("scoreEngines.js", engine_src),
        ]:
            if bad_pmid in txt:
                found_forbidden.append(f"{bad_pmid} in {fname}")
    check(
        not found_forbidden,
        "Zero unrelated/unverified PMIDs present across all source and doc files",
        f"Unrelated PMIDs detected: {found_forbidden}",
    )

    # Phase-1 Clinical Safety & Boundary Regression Guards
    check(
        "Sum ${sumScore} / 15" in engine_src
        and "Sum ${sumScore} / 8" not in engine_src
        and "age >= 70 ? 5" in engine_src
        and "pupils === 2 ? 4 : pupils === 1 ? 2 : 0" in engine_src,
        "IMPACT Core uses Steyerberg 0-15 point scale (Age 0-5, Motor 0-6, Pupils 0/2/4)",
        "IMPACT Core scale mismatch (must be 0-15 matching Steyerberg slopes)",
    )
    check(
        "primary === 'nsclc-adeno'" in engine_src
        and "primary === 'breast'" in engine_src
        and "primary === 'melanoma'" in engine_src
        and "primary === 'rcc'" in engine_src,
        "Molecular DS-GPA implements histology-specific Sperduto 2020 point weights",
        "DS-GPA is missing histology-specific scoring branches",
    )
    check(
        "intVal(inp.histology, 0)" in engine_src
        and "intVal(inp.location, 0)" in engine_src
        and "${score} / 145" in engine_src
        and "id: 'histology'" in catalog_src
        and "id: 'location'" in catalog_src,
        "Rotterdam pCMS implements full 6-predictor 0-145 scale aligned with OpenPediNeuro",
        "Rotterdam pCMS missing histology/location predictors or 0-145 scale",
    )
    check(
        "!(pta > 100 && sds === 0)" in engine_src
        and "sds >= 1 || pta > 90" not in engine_src,
        "Gardner-Robertson Class IV vs Class V boundary logic verified",
        "Gardner-Robertson Class IV/V logic regression detected",
    )
    check(
        "Number.isFinite(parsed)" in app_src
        and "!Number.isFinite(Number(v))" in engine_src
        and "pureIchCaveat" in engine_src
        and "clamp(sm + ly, 2, 10)" in engine_src,
        "Zero-NaN numeric input guard, Fisher pure-ICH caveat & SM+LY (2-10) bounds verified",
        "Missing NaN guard, Fisher caveat, or SMLY lower-bound clamp",
    )

    check(
        "formatBundleFhirR4" in bundle_src
        and "encodeHandoverPayload" in bundle_src
        and "decodeHandoverPayload" in bundle_src
        and "applyUrlDeepLinkAndHandover" in app_src
        and "params.get('score')" in app_src,
        "Deep-link (?score=), offline zero-PHI #handover= transfer & HL7 FHIR R4 Bundle exporter verified",
        "Missing deep-link, handover URL, or FHIR R4 exporter",
    )

    print("\n" + "=" * 78)
    if failures:
        print(f"VERIFICATION FAILED: {len(failures)} check(s) failed, {passed} passed.")
        for i, msg in enumerate(failures, 1):
            print(f"  {i}. {msg}")
        return 1
    print(f"VERIFICATION PASSED: 100% ({passed}/{passed} checks succeeded).")
    print("=" * 78)
    return 0


if __name__ == "__main__":
    sys.exit(main())
