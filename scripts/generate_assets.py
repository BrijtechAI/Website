#!/usr/bin/env python3
"""Generate every binary asset the site ships, plus RSS.

CI runs this before `npm run build` so a text only push still produces a
complete site: favicons, apple touch icon, logo, bridge hero graphic,
per page OG images, RSS feed and the audit checklist PDF.
Run manually any time: python3 scripts/generate_assets.py
"""
import math
import pathlib
import re
import textwrap
from email.utils import format_datetime
from datetime import datetime, timezone

from PIL import Image, ImageDraw, ImageFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAPER = (247, 247, 245)
INK = (17, 17, 17)
SIGNAL = (255, 106, 19)
BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
MONO = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"
SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"


def font(path, size):
    return ImageFont.truetype(path, size)


def parse_services():
    text = (ROOT / "src/data/services.ts").read_text()
    out = []
    for m in re.finditer(
        r"slug: '([^']+)', n: '[^']+', title: '([^']+)', serif: '([^']+)'.*?seoDescription: '([^']+)'",
        text, re.S,
    ):
        out.append({"slug": m.group(1), "title": m.group(2), "serif": m.group(3), "desc": m.group(4)})
    return out


def parse_posts():
    text = (ROOT / "src/data/posts.ts").read_text()
    out = []
    for m in re.finditer(
        r'slug: "([^"]+)",\s+title: "([^"]+)",\s+excerpt: "([^"]+)".*?date: "([^"]+)".*?author: "([^"]+)"',
        text, re.S,
    ):
        out.append({"slug": m.group(1), "title": m.group(2), "excerpt": m.group(3),
                    "date": m.group(4), "author": m.group(5)})
    return out


def parse_landing():
    text = (ROOT / "src/data/landing.ts").read_text()
    out = []
    for m in re.finditer(
        r'kind: "(industry|compare)", slug: "([^"]+)", title: "([^"]+)", serif: "([^"]+)"',
        text,
    ):
        out.append({"kind": m.group(1), "slug": m.group(2), "title": m.group(3), "serif": m.group(4)})
    return out


def draw_mark(d, x, y, scale, color=INK):
    """Aperture B mark from public/favicon.svg, 64 unit tall coordinate space."""
    s = scale
    d.rectangle([x + 9 * s, y + 5 * s, x + 18 * s, y + 59 * s], fill=color)
    width = max(1, round(8.5 * s))
    # Upper bowl: dashed circle with one orange segment, rotated -18 degrees.
    for i in range(4):
        start = -18 + i * 90
        d.arc([x + 23 * s, y + 6 * s, x + 47 * s, y + 30 * s],
              start=start, end=start + 62, fill=color, width=width)
    d.arc([x + 23 * s, y + 6 * s, x + 47 * s, y + 30 * s],
          start=-72, end=-18, fill=SIGNAL, width=width)
    # Lower bowl: dashed circle, rotated 14 degrees.
    for i in range(4):
        start = 14 + i * 90
        d.arc([x + 23.5 * s, y + 30.5 * s, x + 50.5 * s, y + 57.5 * s],
              start=start, end=start + 66, fill=color, width=width)


def favicon(size, bg=None, color=INK):
    ss = 4  # supersample for clean arcs at small sizes
    big = size * ss
    img = Image.new("RGBA", (big, big), bg + (255,) if bg else (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    scale = big / 72
    draw_mark(d, (big - 56 * scale) / 2 - 4 * scale, (big - 64 * scale) / 2, scale, color)
    return img.resize((size, size), Image.LANCZOS)


def brand_assets():
    pub = ROOT / "public"
    for size in (16, 32, 48, 192, 512):
        favicon(size).save(pub / f"favicon-{size}x{size}.png", optimize=True)
    favicon(48).save(pub / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    favicon(180, bg=PAPER).convert("RGB").save(pub / "apple-touch-icon.png", optimize=True)

    # Logo lockup, 1200x630 on ink.
    img = Image.new("RGB", (1200, 630), INK)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 606, 1200, 630], fill=SIGNAL)
    draw_mark(d, 300, 205, 2.6, PAPER)
    x = 480
    for word, col in [("br", PAPER), ("i", SIGNAL), ("jtech", PAPER), (".", SIGNAL)]:
        d.text((x, 232), word, font=font(BOLD, 104), fill=col)
        x += d.textlength(word, font=font(BOLD, 104))
    tag = "AI AGENTS  ·  AUTOMATION  ·  SOFTWARE"
    d.text(((1200 - d.textlength(tag, font=font(MONO, 27))) / 2, 430),
           tag, font=font(MONO, 27), fill=(170, 170, 170))
    img.save(pub / "logo.png", optimize=True)

    # Bridge hero graphic: cable stayed bridge, ink and signal on transparent.
    img = Image.new("RGBA", (1200, 1200), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    deck_y = 820
    towers = [420, 800]
    for tx in towers:
        d.rectangle([tx - 16, 300, tx + 16, deck_y + 60], fill=INK + (255,))
        d.rectangle([tx - 16, 300, tx + 16, 330], fill=SIGNAL + (255,))
    # Cables fanning from tower tops to the deck.
    for tx in towers:
        for i in range(7):
            spread = 60 + i * 52
            for sign in (-1, 1):
                d.line([tx, 330 + i * 8, tx + sign * spread, deck_y],
                       fill=INK + (140,), width=3)
    # Deck with perspective edge and lane line.
    d.polygon([(60, deck_y), (1140, deck_y), (1080, deck_y + 90), (140, deck_y + 90)],
              fill=INK + (255,))
    d.line([90, deck_y + 34, 1110, deck_y + 34], fill=SIGNAL + (255,), width=8)
    # Agent nodes above the deck, linked.
    nodes = [(250, 520), (420, 420), (610, 500), (800, 420), (960, 540), (610, 300)]
    for a, b in [(0, 1), (1, 2), (2, 3), (3, 4), (1, 5), (5, 3), (2, 5)]:
        d.line([nodes[a], nodes[b]], fill=INK + (110,), width=3)
    for i, (nx, ny) in enumerate(nodes):
        r = 20 if i == 5 else 14
        col = SIGNAL if i in (2, 5) else INK
        d.ellipse([nx - r, ny - r, nx + r, ny + r], fill=col + (255,))
        d.ellipse([nx - 5, ny - 5, nx + 5, ny + 5], fill=PAPER + (255,))
    # Ground wave.
    pts = [(x, 1010 + 46 * math.sin(x / 1200 * 6.28)) for x in range(80, 1121, 20)]
    d.line(pts, fill=SIGNAL + (200,), width=6)
    img.save(pub / "bridge-hero.webp", quality=88, method=6)


def parse_cases():
    text = (ROOT / "src/data/caseStudies.ts").read_text()
    return [{"slug": m.group(1), "title": m.group(2)} for m in re.finditer(
        r"slug: '([^']+)',\s+title: '([^']+)'", text)]


def draw_aperture(d, cx, cy, r, color=PAPER):
    # Segmented rings forming a stylised B beside a stem.
    d.rectangle([cx - r, cy - r, cx - r + 14, cy + r], fill=color)
    for i, (oy, rr) in enumerate([(cy - r // 2, r // 2), (cy + r // 2, r // 2)]):
        for seg in range(6):
            start = -80 + seg * 32
            col = SIGNAL if (i == 0 and seg == 2) else color
            d.arc([cx - r + 8, oy - rr, cx - r + 8 + rr * 2, oy + rr],
                  start=start, end=start + 22, fill=col, width=11)


def og_image(path, kicker, title, serif=""):
    img = Image.new("RGB", (1200, 630), INK)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 606, 1200, 630], fill=SIGNAL)
    draw_aperture(d, 110, 92, 46)
    x = 190
    for word, col in [("br", PAPER), ("i", SIGNAL), ("jtech", PAPER), (".", SIGNAL)]:
        d.text((x, 58), word, font=font(BOLD, 56), fill=col)
        x += d.textlength(word, font=font(BOLD, 56))
    d.text((72, 205), kicker.upper(), font=font(MONO, 24), fill=SIGNAL)
    lines = textwrap.wrap(title, width=24)[:3]
    y = 250
    for line in lines:
        d.text((70, y), line, font=font(BOLD, 72), fill=PAPER)
        y += 82
    if serif:
        d.text((72, y + 6), serif, font=font(SERIF, 52), fill=SIGNAL)
    d.text((72, 548), "AI AGENTS · AUTOMATION · SOFTWARE · WORKING WORLDWIDE",
           font=font(MONO, 21), fill=(190, 190, 190))
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path, optimize=True)


STALE_PATHS = [
    # Removed in the revamp. Listed here because text only snapshot pushes
    # cannot delete files, so CI cleans them before building.
    "public/bg less img.png", "public/bridge img.png", "public/bridge.png",
    "public/image (1).png", "public/image (2).png", "public/video.mp4",
    "src/components/Logo/BTLogo.tsx", "src/pages/Portfolio.tsx",
]


def main():
    for rel in STALE_PATHS:
        (ROOT / rel).unlink(missing_ok=True)
    brand_assets()
    services = parse_services()
    posts = parse_posts()
    cases = parse_cases()
    landing = parse_landing()
    assert len(services) == 6, services
    assert len(posts) == 8, posts
    assert len(cases) == 3, cases
    assert len(landing) == 7, landing
    pages = [
        ("home", "AI first development studio", "WE BUILD AI AGENTS", "that do the work."),
        ("about", "About BrijTech", "ONE TEAM", "working worldwide."),
        ("services", "Services and USD pricing", "SIX SERVICES", "one senior team."),
        ("work", "Work, illustrative examples", "ILLUSTRATIVE WORK", "honestly labelled."),
        ("portfolio", "Work, illustrative examples", "ILLUSTRATIVE WORK", "honestly labelled."),
        ("showcase", "Agentic showcase", "AGENTS, LIVE", "on stage."),
        ("pricing", "Pricing, fixed scope", "FIXED SCOPE", "known price."),
        ("blog", "Blog", "NOTES ON AGENTS", "and software."),
        ("careers", "Careers", "BUILD AGENTS", "with us."),
        ("contact", "Contact", "TELL US WHAT", "to automate."),
        ("privacy", "Privacy policy", "PRIVACY", "policy."),
        ("terms", "Terms of service", "TERMS", "of service."),
        ("cookies", "Cookie policy", "COOKIE", "policy."),
        ("security", "Security practices", "SECURITY", "practices."),
    ]
    for slug, kicker, title, serif in pages:
        og_image(ROOT / f"public/og/{slug}.png", kicker, title, serif)
    for s in services:
        og_image(ROOT / f"public/og/service-{s['slug']}.png", "Service, BrijTech",
                 s["title"].upper(), s["serif"] + ".")
    for p in posts:
        og_image(ROOT / f"public/og/blog-{p['slug']}.png", "BrijTech blog",
                 p["title"], "")
    for c in cases:
        og_image(ROOT / f"public/og/case-{c['slug']}.png",
                 "Illustrative case study, sample scenario", c["title"], "")

    for l in landing:
        og_image(ROOT / f"public/og/{l['kind']}-{l['slug']}.png",
                 "Industry, BrijTech" if l["kind"] == "industry" else "Comparison, BrijTech",
                 l["title"].upper(), l["serif"])
    # RSS feed
    def esc(s):
        return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    items = []
    for p in posts:
        dt = datetime.fromisoformat(p["date"]).replace(tzinfo=timezone.utc)
        items.append(
            "  <item>\n"
            f"    <title>{esc(p['title'])}</title>\n"
            f"    <link>https://brijtech.in/blog/{p['slug']}</link>\n"
            f"    <guid>https://brijtech.in/blog/{p['slug']}</guid>\n"
            f"    <description>{esc(p['excerpt'])}</description>\n"
            f"    <pubDate>{format_datetime(dt)}</pubDate>\n"
            f"    <author>{esc(p['author'])}</author>\n"
            "  </item>"
        )
    rss = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<rss version="2.0"><channel>\n'
        "  <title>BrijTech Blog</title>\n"
        "  <link>https://brijtech.in/blog</link>\n"
        "  <description>Practical notes on AI agents, automation and software from BrijTech.</description>\n"
        "  <language>en</language>\n"
        + "\n".join(items)
        + "\n</channel></rss>\n"
    )
    (ROOT / "public/rss.xml").write_text(rss)

    # Automation Audit checklist PDF, two pages
    sections = [
        ("1. Find the manual work", [
            "List every task repeated weekly by a person, with hours per week.",
            "Mark tasks that copy data between tools: inbox, CRM, sheets, billing.",
            "Note where work waits on a human: approvals, follow ups, reminders.",
            "Circle the task with high volume, clear rules and low judgement.",
        ]),
        ("2. Score the first workflow", [
            "Trigger is clear: a form, email, message or schedule starts it.",
            "Inputs are digital and reachable by API or export.",
            "Output is checkable: a reply, record, document or booking.",
            "A human can approve the risky step in under a minute.",
            "Success is measurable: time saved, replies sent, errors caught.",
        ]),
        ("3. Check tool and data readiness", [
            "CRM, email, calendar and chat accounts have admin access ready.",
            "Source documents for answers are current and in one place.",
            "Customer data boundaries are written down: what the agent may read.",
            "Test examples exist: 20 real cases, including the messy ones.",
        ]),
        ("4. Design approval and failure handling", [
            "Decide what needs human approval before it leaves the building.",
            "Define escalation: who gets pinged, where, and how fast.",
            "Every action is logged so any step can be audited later.",
            "Failure mode is loud: alerts, retries and a manual fallback.",
        ]),
        ("5. Pilot in two weeks", [
            "Week 1: map the workflow, build the agent, connect tools.",
            "Week 2: run on real cases with approval, tune tone and thresholds.",
            "Measure against the manual baseline you recorded in step 1.",
            "Decide with evidence: scale it, extend it, or stop it.",
        ]),
    ]
    pages_img = []
    for page_no in range(2):
        img = Image.new("RGB", (1240, 1754), PAPER)
        d = ImageDraw.Draw(img)
        if page_no == 0:
            d.rectangle([0, 0, 1240, 210], fill=INK)
            d.text((80, 55), "brijtech.", font=font(BOLD, 64), fill=PAPER)
            d.text((80, 135), "AUTOMATION AUDIT CHECKLIST", font=font(MONO, 28), fill=SIGNAL)
            y = 280
            d.text((80, y), "Find the workflow worth automating first.", font=font(SERIF, 40), fill=INK)
            y += 90
        else:
            y = 110
        for title, items_list in sections[page_no * 3:(page_no + 1) * 3]:
            d.text((80, y), title, font=font(BOLD, 38), fill=INK)
            y += 62
            for item in items_list:
                d.rectangle([84, y + 6, 112, y + 34], outline=INK, width=3)
                for j, line in enumerate(textwrap.wrap(item, width=62)):
                    d.text((140, y + j * 40), line, font=font(REG, 30), fill=(40, 40, 40))
                y += 40 * max(1, len(textwrap.wrap(item, width=62))) + 26
            y += 36
        if page_no == 1:
            d.rectangle([80, y + 10, 1160, y + 190], fill=INK)
            d.text((120, y + 45), "Want us to run this audit with you?", font=font(BOLD, 36), fill=PAPER)
            d.text((120, y + 105), "Book a free call at brijtech.in/contact or WhatsApp +91 9782174123",
                   font=font(REG, 28), fill=SIGNAL)
        d.text((80, 1660), "BrijTech · AI agents, automation, software · Working worldwide",
               font=font(MONO, 22), fill=(110, 110, 110))
        pages_img.append(img)
    pages_img[0].save(ROOT / "public/automation-audit-checklist.pdf",
                      save_all=True, append_images=pages_img[1:], resolution=150.0)
    print(f"Brand assets, OG images: {len(pages) + len(services) + len(posts) + len(cases) + len(landing)}, "
          f"RSS items: {len(posts)}, checklist PDF written")


if __name__ == "__main__":
    main()
