#!/usr/bin/env python3
"""
Guide thumbnails for /ai-resources.

Style: big grotesque type on a dotted cream field, one word under a rounded
highlighter swipe, a pixel-art sprite in a hairline frame, a pixel arrow
pointing at it, and small annotation chips. Purple family throughout.

Titles, categories and read times are read straight out of lib/content.ts, so
a new guide gets a thumbnail from `python3 scripts/generate-thumbnails.py`
with no extra wiring. Per-guide art direction (sprite, highlighted word,
manual line breaks) lives in ART below; anything missing falls back to a
category default.

Writes public/blog/<slug>/thumb.png at 2x.
"""

import math
import os
import re
import sys

import cairosvg

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONTENT = os.path.join(ROOT, "lib", "content.ts")
OUT_ROOT = os.path.join(ROOT, "public", "blog")

W, H = 1200, 675
M = 58

# ---------------------------------------------------------------- palette
CREAM = "#f2eee4"
INK = "#1d1719"
PURPLE = "#3f2a52"
LAVENDER = "#cdb8ec"
LILAC = "#e3d6f5"
PINK = "#e65fa0"
BLUSH = "#f6c6dc"
AMBER = "#e9b13c"
GOLD = "#c78a1e"
WHITE = "#ffffff"
GREY = "#8c8a92"

SANS = "Helvetica Neue, Helvetica, Arial"
MONO = "Menlo, Monaco, monospace"
SKEW = math.tan(math.radians(11))



# Helvetica/Arial Bold advance widths per 1000 em: enough to place a highlight
# swipe under a word without a font library.
ADV = {" ": 278, "A": 722, "B": 722, "C": 722, "D": 722, "E": 667, "F": 611,
       "G": 778, "H": 722, "I": 278, "J": 556, "K": 722, "L": 611, "M": 833,
       "N": 722, "O": 778, "P": 667, "Q": 778, "R": 722, "S": 667, "T": 611,
       "U": 722, "V": 667, "W": 944, "X": 667, "Y": 667, "Z": 611,
       "a": 556, "b": 611, "c": 556, "d": 611, "e": 556, "f": 333, "g": 611,
       "h": 611, "i": 278, "j": 278, "k": 556, "l": 278, "m": 889, "n": 611,
       "o": 611, "p": 611, "q": 611, "r": 389, "s": 556, "t": 333, "u": 611,
       "v": 556, "w": 778, "x": 556, "y": 556, "z": 500,
       ".": 278, ",": 278, ":": 333, "-": 333, "/": 278, "(": 333, ")": 333,
       "+": 584, "&": 722, "'": 238, "!": 333, "?": 611, "%": 889, "*": 389}


def adv(s, size, ls=0.0):
    total = sum(ADV.get(c, 556) for c in s) / 1000.0 * size
    return total + ls * len(s)


def esc(t):
    return t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def text(x, y, t, *, size=20, fill=INK, family=SANS, weight="400",
         anchor="start", ls=None, op=None, italic=False):
    a = ' letter-spacing="%s"' % ls if ls else ""
    o = ' opacity="%s"' % op if op else ""
    node = ('<text x="%s" y="%s" font-family="%s" font-size="%s" font-weight="%s" '
            'fill="%s" text-anchor="%s"%s%s>%s</text>')
    if italic:
        # Skewed roman, not a real italic face: cairosvg mis-advances italics.
        return '<g transform="skewX(-11)">%s</g>' % (
            node % (x + y * SKEW, y, family, size, weight, fill, anchor, a, o, esc(t)))
    return node % (x, y, family, size, weight, fill, anchor, a, o, esc(t))


def star(cx, cy, r, fill=INK, rot=0.0):
    pts = []
    for i in range(10):
        ang = rot - math.pi / 2 + i * math.pi / 5
        rad = r if i % 2 == 0 else r * 0.42
        pts.append("%.1f,%.1f" % (cx + rad * math.cos(ang), cy + rad * math.sin(ang)))
    return '<polygon points="%s" fill="%s"/>' % (" ".join(pts), fill)


def pill(x, y, w, h, fill, label, *, size=20, color=INK, family=SANS,
         weight="500", italic=False, ls=None):
    s = '<rect x="%s" y="%s" width="%s" height="%s" rx="%s" fill="%s"/>' % (
        x, y, w, h, h / 2, fill)
    s += text(x + h * 0.52, y + h / 2 + size * 0.36, label, size=size, fill=color,
              family=family, weight=weight, italic=italic, ls=ls)
    return s


def pixel_arrow(x0, y0, x1, y1, bow=-120, cell=11, fill=INK):
    """Blocky bezier, the way the reference draws its arrows."""
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2 + bow
    seen, out = set(), ""
    steps = 70
    for i in range(steps + 1):
        t = i / steps
        x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t ** 2 * x1
        y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t ** 2 * y1
        gx, gy = round(x / cell), round(y / cell)
        if (gx, gy) in seen:
            continue
        seen.add((gx, gy))
        out += '<rect x="%s" y="%s" width="%s" height="%s" fill="%s"/>' % (
            gx * cell, gy * cell, cell, cell, fill)
    # Arrowhead: a small staircase at the end, pointing along the last leg.
    gx, gy = round(x1 / cell), round(y1 / cell)
    for dx, dy in ((0, 1), (0, 2), (-1, 0), (-2, 0)):
        out += '<rect x="%s" y="%s" width="%s" height="%s" fill="%s"/>' % (
            (gx + dx) * cell, (gy + dy) * cell, cell, cell, fill)
    return out


# ---------------------------------------------------------------- sprites
# One char per pixel. ' ' and '.' are transparent.
PAL = {"K": INK, "Y": AMBER, "G": GOLD, "W": WHITE, "P": PURPLE,
       "L": LAVENDER, "N": PINK, "B": BLUSH, "C": CREAM, "S": "#6d9a5b"}

SPRITES = {
    "coin": [
        "....KKKKKK....",
        "..KKYYYYYYKK..",
        ".KYYYYYYYYYYK.",
        ".KYYYWYGYYYYK.",
        "KYYYYYGYYYYYYK",
        "KYYYGGGGGGYYYK",
        "KYYYYYGYYYYYYK",
        "KYYYYGGGGYYYYK",
        "KYYYYYGYYYYYYK",
        ".KYYYGGGGGYYK.",
        ".KYYYYYGYYYYK.",
        "..KKYYYYYYKK..",
        "....KKKKKK....",
    ],
    "bulb": [
        "....KKKKK.....",
        "..KKYYYYYKK...",
        ".KYYYYYYYYYK..",
        ".KYYYWYYYYYK..",
        ".KYYWYYYYYYK..",
        ".KYYYYYYYYYK..",
        "..KYYYYYYYK...",
        "...KYYYYYK....",
        "....KYYYK.....",
        "....KKKKK.....",
        "....KPPPK.....",
        "....KKKKK.....",
        "....KPPPK.....",
    ],
    "robot": [
        "...KKKKKKKK...",
        "..KPPPPPPPPK..",
        "..KPWWPPWWPK..",
        "..KPWKPPWKPK..",
        "..KPPPPPPPPK..",
        "..KPPKKKKPPK..",
        "..KPPPPPPPPK..",
        "...KKKKKKKK...",
        "....KPPPPK....",
        "..KKKPPPPKKK..",
        "..KPPKPPKPPK..",
        "..KKK.KK.KKK..",
        "..............",
    ],
    "terminal": [
        "KKKKKKKKKKKKKK",
        "KPPPPPPPPPPPPK",
        "KPKKPPPPPPPPPK",
        "KPPKKPPPPPPPPK",
        "KPKKPPPPPPPPPK",
        "KPPPPPPPPPPPPK",
        "KPPKKKKKPPPPPK",
        "KPPPPPPPPPPPPK",
        "KPPPPPPPPPPPPK",
        "KPPPPLLLLPPPPK",
        "KPPPPPPPPPPPPK",
        "KKKKKKKKKKKKKK",
        "....KKKKKK....",
    ],
    "doc": [
        "..KKKKKKKKKK..",
        "..KWWWWWWWWK..",
        "..KWKKKKKWWK..",
        "..KWWWWWWWWK..",
        "..KWKKKKKKWK..",
        "..KWWWWWWWWK..",
        "..KWKKKKKWWK..",
        "..KWWWWWWWWK..",
        "..KWKKKKKKWK..",
        "..KWWWWWWWWK..",
        "..KWWNNNNWWK..",
        "..KWWWWWWWWK..",
        "..KKKKKKKKKK..",
    ],
    "chat": [
        ".KKKKKKKKKKK..",
        ".KLLLLLLLLLK..",
        ".KLKKLLKKLLK..",
        ".KLLLLLLLLLK..",
        ".KLKKKKLLLLK..",
        ".KLLLLLLLLLK..",
        ".KKKKKKKKKKK..",
        "...KKK........",
        "..KK..........",
        ".....KKKKKKKK.",
        ".....KNNNNNNK.",
        ".....KNKKNNNK.",
        ".....KKKKKKKK.",
    ],
    "calendar": [
        "..K..KKKK..K..",
        "..KKKKKKKKKK..",
        "..KPPPPPPPPK..",
        "..KKKKKKKKKK..",
        "..KWWKWWKWWK..",
        "..KWWKWWKWWK..",
        "..KKKKKKKKKK..",
        "..KWWKNNKWWK..",
        "..KWWKNNKWWK..",
        "..KKKKKKKKKK..",
        "..KWWKWWKWWK..",
        "..KWWKWWKWWK..",
        "..KKKKKKKKKK..",
    ],
    "camera": [
        "....KKKK......",
        "..KKKWWKKKKKK.",
        "..KPPPPPPPPPK.",
        "..KPPKKKKPPPK.",
        "..KPKLLLLKPPK.",
        "..KPKLWWLKPPK.",
        "..KPKLWWLKPPK.",
        "..KPKLLLLKPPK.",
        "..KPPKKKKPPPK.",
        "..KPPPPPPPPPK.",
        "..KKKKKKKKKKK.",
        "..............",
        "..............",
    ],
    "brain": [
        "...KKKK.KKK...",
        "..KLLLLKLLLK..",
        ".KLLKLLLLKLLK.",
        ".KLLLLKLLLLLK.",
        "KLLKLLLLKLLLLK",
        "KLLLLLKLLLLLLK",
        "KLLKLLLLLKLLLK",
        ".KLLLLKLLLLLK.",
        ".KLLKLLLLKLLK.",
        "..KLLLLLLLLK..",
        "...KKKPPKKK...",
        ".....KPPK.....",
        ".....KKKK.....",
    ],
    "spark": [
        "......KK......",
        "......KK......",
        "..K...KK...K..",
        "...K..KK..K...",
        "....KKKKKK....",
        "..KKKYYYYKKK..",
        "KKKYYYYYYYYKKK",
        "..KKKYYYYKKK..",
        "....KKKKKK....",
        "...K..KK..K...",
        "..K...KK...K..",
        "......KK......",
        "......KK......",
    ],
    "clock": [
        "....KKKKKK....",
        "..KKLLLLLLKK..",
        ".KLLLLLLLLLLK.",
        "KLLLLLKLLLLLLK",
        "KLLLLLKLLLLLLK",
        "KLLLLLKLLLLLLK",
        "KLLLLLKKKKLLLK",
        "KLLLLLLLLLLLLK",
        "KLLLLLLLLLLLLK",
        ".KLLLLLLLLLLK.",
        "..KKLLLLLLKK..",
        "....KKKKKK....",
        "..............",
    ],
    "shield": [
        "..KKKKKKKKKK..",
        ".KLLLLLLLLLLK.",
        ".KLLLLLLLLLLK.",
        ".KLLLLLLLKLLK.",
        ".KLLLLLLKLLLK.",
        ".KLLKLLKLLLLK.",
        ".KLLLKKLLLLLK.",
        "..KLLLLLLLLK..",
        "..KLLLLLLLLK..",
        "...KLLLLLLK...",
        "....KLLLLK....",
        ".....KLLK.....",
        "......KK......",
    ],
}

CATEGORY_SPRITE = {
    "AI TUTORIAL": "brain",
    "SAVE THIS": "doc",
    "WORKFLOW": "terminal",
    "SETUP GUIDE": "robot",
    "COPY PASTE": "chat",
    "NEW FEATURE": "spark",
}

CATEGORY_TAG = {
    "AI TUTORIAL": "#belajar",
    "SAVE THIS": "#simpen",
    "WORKFLOW": "#workflow",
    "SETUP GUIDE": "#setup",
    "COPY PASTE": "#copas",
    "NEW FEATURE": "#baru",
}


def sprite_svg(name, x, y, px):
    rows = SPRITES[name]
    cols = max(len(r) for r in rows)
    out = ""
    for r, row in enumerate(rows):
        run_start, run_char = None, None
        for c in range(cols + 1):
            ch = row[c] if c < len(row) else "."
            if ch != run_char:
                if run_char and run_char not in ". ":
                    out += ('<rect x="%s" y="%s" width="%s" height="%s" fill="%s"/>'
                            % (x + run_start * px, y + r * px,
                               (c - run_start) * px, px, PAL[run_char]))
                run_start, run_char = c, ch
    return out, cols * px, len(rows) * px


# ---------------------------------------------------------------- art direction
# sprite / highlight word / manual line breaks, where the default guess is weak.
ART = {
    "motion": {"sprite": "camera", "hl": "Motion", "lines": ["Bikin Motion Graphics", "Pakai Claude Code"]},
    "what-if": {"sprite": "camera", "hl": "What If", "lines": ["Bikin Video", "What If / In This Town"]},
    "recreate-ui": {"sprite": "doc", "hl": "Satu Flow", "lines": ["Recreate UI:", "Satu Flow, Bukan App"]},
    "photobooth-natal": {"sprite": "camera", "hl": "Natal", "lines": ["Photobooth Natal,", "Tinggal Copy Promptnya"]},
    "sertifikat-ai": {"sprite": "doc", "hl": "5 Link", "lines": ["Sertifikat AI: 5 Link,", "Dan Apa Yang Kamu Dapet"]},
    "life-dashboard": {"sprite": "doc", "hl": "Satu Prompt", "lines": ["Life Dashboard:", "Satu Prompt, Semua Hidup"]},
    "gemini-4-argon": {"sprite": "spark", "hl": "Argon", "lines": ["Gemini 4 Argon:", "Angkanya Dan Hype-nya"]},
    "claude-watermark": {"sprite": "doc", "hl": "Watermark", "lines": ["Hapus Watermark", "Pakai Claude"]},
    "toolkit": {"sprite": "terminal", "hl": "5 Tool", "lines": ["5 Tool Sebelum Mulai", "Project Di Claude Code"]},
    "lockin": {"sprite": "camera", "hl": "Lock In", "lines": ["Lock In: Webcam Yang", "Teriak Kalau Kamu Pegang HP"]},
    "fog-mirror": {"sprite": "spark", "hl": "Fog Mirror", "lines": ["Fog Mirror: Prompt", "Lengkapnya, Tinggal Copy"]},
    "arena-skill": {"sprite": "brain", "hl": "100 Agent", "lines": ["Arena: 100 Agent Claude", "Diadu Jadi 1 Jawaban"]},
    "dots-setup": {"sprite": "robot", "hl": "Dots", "lines": ["OpenAI Dots: Cara", "Setup + Prompt Lengkap"]},
    "stop-upload-pdf": {"sprite": "doc", "hl": "Stop", "lines": ["Stop Upload PDF", "Ke Claude"]},
    "ai-agent-itu-apa": {"sprite": "robot", "hl": "Agent", "lines": ["AI Agent Itu", "Sebenarnya Apa"]},
    "study-with-chatgpt": {"sprite": "brain", "hl": "13 Slash", "lines": ["ChatGPT Buat Belajar:", "13 Slash Command"]},
    "chatgpt-7-fitur": {"sprite": "chat", "hl": "7 Fitur", "lines": ["ChatGPT: 7 Fitur", "Dan Kapan Kepakai"]},
    "opus-5-5-test": {"sprite": "spark", "hl": "3 Tes", "lines": ["Opus 5.5: 3 Tes +", "Prompt Copy-Paste"]},
    "chatgpt-to-claude": {"sprite": "chat", "hl": "Pindah", "lines": ["Pindah Dari ChatGPT", "Ke Claude"]},
    "claude-morning-brief": {"sprite": "clock", "hl": "Jam 8", "lines": ["Morning Brief Jam 8", "Pagi Di Claude"]},
    "claude-weekly-limit": {"sprite": "shield", "hl": "3 Cara", "lines": ["3 Cara Stop Kena", "Weekly Limit Claude"]},
    "fable-5-guide": {"sprite": "spark", "hl": "Fable 5", "lines": ["Panduan Fable 5:", "5 Use Case + Prompt"]},
    "5-day-claude-setup": {"sprite": "robot", "hl": "5 Hari", "lines": ["5 Hari Claude Setup:", "Noob Ke Expert"]},
    "claude-free-resources": {"sprite": "doc", "hl": "Gratis", "lines": ["5 Resource Gratis", "Dari Claude"]},
    "claude-calendar": {"sprite": "calendar", "hl": "Calendar", "lines": ["3 Cara Claude Handle", "Calendar Kamu"]},
    "ai-5-levels": {"sprite": "brain", "hl": "5 Level", "lines": ["5 Level AI Yang", "Wajib Kamu Tau"]},
    "resume-ats-prompts": {"sprite": "doc", "hl": "Lolos ATS", "lines": ["4 Prompts Buat", "CV Lolos ATS"]},
    "anti-hallucination-prompt": {"sprite": "shield", "hl": "Anti", "lines": ["Prompt Anti-", "Hallucination"]},
    "claude-full-setup": {"sprite": "terminal", "hl": "Full Setup", "lines": ["Full Setup: Chat,", "Cowork, Code & Design"]},
    "claude-memory": {"sprite": "brain", "hl": "Memory", "lines": ["Claude's New", "Memory Feature"]},
    "daily-prompts": {"sprite": "chat", "hl": "Daily", "lines": ["The 5 Prompts", "I Run Daily"]},
    "anti-sycophancy-prompt": {"sprite": "shield", "hl": "Jujur", "lines": ["Prompt Biar Claude", "Jujur, Bukan Nurut"]},
    "study-with-ai-tsinghua": {"sprite": "brain", "hl": "Tsinghua", "lines": ["Study With AI:", "Tsinghua Edition"]},
    "short-form-video-faster": {"sprite": "camera", "hl": "Lebih Cepat", "lines": ["Bikin Video Pendek", "Lebih Cepat"]},
    "building-with-claude-code": {"sprite": "terminal", "hl": "Claude Code", "lines": ["Bikin Apps Pakai", "Claude Code"]},
}

KEEP_CAPS = {"ai", "ui", "ux", "pdf", "cv", "ats", "html", "api", "hp", "mg", "mp4"}


def smart_title(t):
    out = []
    for w in t.split():
        low = w.lower().strip(":,.")
        out.append(w if low in KEEP_CAPS else w.capitalize())
    return " ".join(out)


def wrap(title, per_line=22):
    words, lines, cur = title.split(), [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if len(trial) > per_line and cur:
            lines.append(cur)
            cur = w
        else:
            cur = trial
    if cur:
        lines.append(cur)
    return lines[:3]


def parse_guides():
    src = open(CONTENT).read()
    block = src[src.index("export const GUIDES = ["):]
    block = block[: block.index("] as const;")]
    out = []
    for m in re.finditer(
        r'slug:\s*"([^"]+)",\s*category:\s*"([^"]+)",\s*title:\s*\n?\s*"([^"]+)",'
        # Descriptions contain escaped quotes, so match them explicitly.
        r'\s*description:\s*\n?\s*"((?:[^"\\]|\\.)*)",'
        r'\s*readMinutes:\s*(\d+),\s*publishedAt:\s*"([^"]+)"',
        block,
    ):
        out.append({"slug": m.group(1), "category": m.group(2), "title": m.group(3),
                    "readMinutes": int(m.group(5)), "publishedAt": m.group(6)})
    return out


def thumb(g):
    art = ART.get(g["slug"], {})
    lines = art.get("lines") or wrap(smart_title(g["title"]))
    hl = art.get("hl")
    sprite = art.get("sprite") or CATEGORY_SPRITE.get(g["category"], "spark")
    tag = CATEGORY_TAG.get(g["category"], "#guide")
    year = g["publishedAt"][:4]

    b = '<rect width="%s" height="%s" fill="%s"/>' % (W, H, CREAM)
    for gy in range(0, H, 26):
        for gx in range(0, W, 26):
            b += '<circle cx="%s" cy="%s" r="1.7" fill="%s" opacity="0.16"/>' % (
                gx + 13, gy + 13, INK)

    # sprite in a hairline frame, right side
    px = 13
    sp, sw, sh = sprite_svg(sprite, 0, 0, px)
    box = 250
    bx, by = W - M - box, 150
    b += ('<rect x="%s" y="%s" width="%s" height="%s" fill="none" stroke="%s" '
          'stroke-width="2"/>') % (bx, by, box, box, PINK)
    b += '<g transform="translate(%s,%s)">%s</g>' % (
        bx + (box - sw) / 2, by + (box - sh) / 2, sp)

    # pixel arrow from the headline area into the frame
    b += pixel_arrow(M + 430, 150, bx - 26, by + 26, bow=-90, cell=11, fill=INK)

    # headline
    size = 74 if len(lines) <= 2 else 58
    # Shrink until the longest line clears the sprite frame.
    room = bx - M - 34
    while size > 42 and max(adv(ln, size, -2) for ln in lines) > room:
        size -= 2
    gap = size * 1.12
    y = 300 if len(lines) <= 2 else 268
    for i, ln in enumerate(lines):
        ly = y + i * gap
        if hl and hl.lower() in ln.lower():
            idx = ln.lower().index(hl.lower())
            before, word, after = ln[:idx], ln[idx:idx + len(hl)], ln[idx + len(hl):]
            bw = adv(before, size, -2)
            ww = adv(word, size, -2)
            pad = size * 0.2
            b += ('<rect x="%s" y="%s" width="%s" height="%s" rx="%s" fill="%s"/>'
                  % (M + bw - pad, ly - size * 0.8, ww + pad * 2.4, size * 1.06,
                     size * 0.53, LAVENDER))
            b += text(M, ly, before, size=size, weight="700", ls="-2")
            b += text(M + bw, ly, word, size=size, weight="700", ls="-2", italic=True)
            # Punctuation hugs the word; a following word gets the swipe's padding.
            lead = pad * 0.3 if after[:1] in ",.:;!?" else pad * 1.6
            b += text(M + bw + ww + lead, ly, after, size=size, weight="700", ls="-2")
            last_end = M + bw + ww + lead + adv(after, size, -2)
        else:
            b += text(M, ly, ln, size=size, weight="700", ls="-2")
            last_end = M + adv(ln, size, -2)

    # micro text
    b += text(M, 62, "@hollynst", size=19, family=MONO, weight="700", ls="2.2", fill=INK)
    b += text(W - M, 56, "( %s )" % year, size=19, family=MONO, weight="700",
              ls="2", anchor="end")
    b += text(W - M - 24, 84, "full guide", size=19, family=MONO, weight="700",
              ls="2", anchor="end")
    b += ('<path d="M%s,%s l0,15 m-5.5,-6.5 l5.5,6.5 l5.5,-6.5" stroke="%s" '
          'stroke-width="2.4" fill="none" stroke-linecap="round" '
          'stroke-linejoin="round"/>') % (W - M - 8, 70, INK)
    tw = len(tag) * 11.6 + 30
    b += pill(W - M - tw, 100, tw, 34, PINK, tag, size=18, color=WHITE,
              family=MONO, weight="700", ls="0.6")

    # annotation with leader line into the sprite frame
    ax, ay = bx - 232, by + box + 54
    b += '<line x1="%s" y1="%s" x2="%s" y2="%s" stroke="%s" stroke-width="2"/>' % (
        ax + 190, ay + 18, bx + 18, by + box - 6, PINK)
    note = "%s menit, gratis" % g["readMinutes"]
    b += '<rect x="%s" y="%s" width="%s" height="%s" fill="%s"/>' % (ax, ay, 196, 54, PINK)
    b += text(ax + 16, ay + 24, g["category"].lower(), size=17, fill=WHITE,
              family=MONO, weight="700")
    b += text(ax + 16, ay + 44, note, size=17, fill=WHITE, family=MONO, weight="700")

    # route pill + arrow button
    route = "/ai-resources/%s" % g["slug"]
    rw = min(26 + len(route) * 11.4, 470)
    b += pill(M, H - 112, rw, 56, LILAC, route, size=22, weight="500")
    b += '<circle cx="%s" cy="%s" r="28" fill="%s"/>' % (M + rw + 16, H - 84, LILAC)
    b += ('<path d="M%s,%s l17,-17 m0,0 l-12,0 m12,0 l0,12" stroke="%s" '
          'stroke-width="2.6" fill="none" stroke-linecap="round" '
          'stroke-linejoin="round"/>') % (M + rw + 8, H - 75, INK)

    # glyph furniture
    # Asterisks ride the end of the last line, but only where they fit.
    ast_size = size * 1.1
    ast_x = last_end + 26
    if ast_x + adv("**", ast_size) < bx - 34:
        b += text(ast_x, y + (len(lines) - 1) * gap, "**", size=ast_size,
                  weight="700", fill=INK)
    b += star(M - 20, 392, 13, INK)
    b += star(W - 96, H - 92, 17, INK)
    b += star(bx - 34, by - 40, 10, PURPLE)

    svg = ('<svg xmlns="http://www.w3.org/2000/svg" width="%s" height="%s" '
           'viewBox="0 0 %s %s">%s</svg>') % (W, H, W, H, b)
    out_dir = os.path.join(OUT_ROOT, g["slug"])
    os.makedirs(out_dir, exist_ok=True)
    path = os.path.join(out_dir, "thumb.png")
    cairosvg.svg2png(bytestring=svg.encode(), write_to=path,
                     output_width=W * 2, output_height=H * 2)
    return path


if __name__ == "__main__":
    guides = parse_guides()
    only = set(sys.argv[1:])
    made = 0
    for g in guides:
        if only and g["slug"] not in only:
            continue
        print("wrote", thumb(g))
        made += 1
    print("%d thumbnail(s) from %d guides" % (made, len(guides)))
