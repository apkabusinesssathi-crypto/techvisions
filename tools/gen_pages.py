#!/usr/bin/env python3
"""Generates TechVision inner pages into the repo. Run: python3 gen_pages.py /path/to/repo"""
import json, os, sys, html
from urllib.parse import quote

REPO = sys.argv[1]
SITE = "https://ag1001.tech"
WA = "917905452254"
TODAY = "2026-12-16"

def wa(text):
    return f"https://wa.me/{WA}?text={quote(text)}"

def esc(s):
    return html.escape(s, quote=True)

NAV = [
    ("/meta-ads-real-estate-nagpur/", "Meta Ads"),
    ("/on-site-shoot-nagpur/", "On-site Shoot"),
    ("https://crm.ag1001.tech/", "CRM"),
    ("https://calling.ag1001.tech/", "AI Calling"),
    ("/#contact", "Contact"),
]

def head_nav(current):
    items = []
    for href, label in NAV:
        cur = ' aria-current="page"' if current and href == current else ''
        items.append(f'<li><a href="{href}"{cur}>{label}</a></li>')
    return "\n        ".join(items)

def page(path, title, desc, body, schema, current=None, wa_text="Hi TechVision! I found you on your website and want to know more.", og_image="/og-image.jpg", body_class=""):
    url = SITE + path
    crumbs_ld = schema.pop("_crumbs")
    graph = [{
        "@type": "BreadcrumbList",
        "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + u} for i, (n, u) in enumerate(crumbs_ld)]
    }] + schema["graph"]
    ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False, separators=(",", ":"))
    crumb_html = " / ".join(
        (f'<a href="{u}">{esc(n)}</a>' if i < len(crumbs_ld) - 1 else f'<span>{esc(n)}</span>')
        for i, (n, u) in enumerate(crumbs_ld))
    return f"""<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link rel="preconnect" href="https://www.googletagmanager.com">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="TechVision">
<meta property="og:locale" content="en_IN">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:image" content="{SITE}{og_image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{esc(title)}">
<meta name="twitter:description" content="{esc(desc)}">
<meta name="twitter:image" content="{SITE}{og_image}">
<meta name="theme-color" content="#FFFFFF">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/plus-jakarta-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/pages.css?v=13">
<script>try{{if(localStorage.getItem('tv-theme')==='dark')document.documentElement.setAttribute('data-theme','dark')}}catch(e){{}}</script>
<script src="/assets/pages.js?v=4" defer></script>
<script type="application/ld+json">{ld}</script>
</head>
<body{(' class="' + body_class + '"') if body_class else ""}>
<header class="site-head">
  <div class="wrap">
    <a class="logo" href="/">TechVision<span>.</span></a>
    <nav aria-label="Main">
      <ul class="head-nav" id="headNav">
        {head_nav(current)}
        <li><a class="head-cta" href="{wa(wa_text)}">WhatsApp us</a></li>
      </ul>
    </nav>
    <button class="burger" id="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="headNav">☰</button>
  </div>
</header>
<main>
<div class="wrap crumbs">{crumb_html}</div>
{body}
</main>
<footer class="site-foot">
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <a class="logo" href="/">TechVision<span>.</span></a>
        <p style="margin-top:10px;font-size:.92rem">Meta Ads, on-site shoots and lead follow-up for real estate developers, channel partners and brokers in Nagpur and Pune.</p>
      </div>
      <div>
        <h3>Services</h3>
        <ul>
          <li><a href="/meta-ads-real-estate-nagpur/">Meta Ads for real estate</a></li>
          <li><a href="/on-site-shoot-nagpur/">On-site shoot &amp; drone</a></li>
          <li><a href="/meta-ads-cost-real-estate-nagpur/">Meta Ads cost guide</a></li>
          <li><a href="/choose-real-estate-meta-ads-agency-nagpur/">How to choose an agency</a></li>
          <li><a href="/real-estate-junk-leads-fix/">Why leads are junk</a></li>
          <li><a href="/real-estate-digital-marketing-agency/">Real estate digital marketing agency</a></li>
          <li><a href="/real-estate-lead-generation/">Real estate lead generation</a></li>
          <li><a href="/digital-marketing-for-real-estate/">Digital marketing for real estate</a></li>
          <li><a href="/real-estate-lead-calculator-nagpur/">Lead calculator</a></li>
          <li><a href="/google-ads-real-estate/">Google Ads for real estate</a></li>
          <li><a href="/free-website-seo-checker/">Free website checker</a></li>
          <li><a href="/best-digital-marketing-agencies-nagpur/">Nagpur agencies compared</a></li>
          <li><a href="/real-estate-digital-marketing-agencies-india/">Real estate agencies compared</a></li>
          <li><a href="https://crm.ag1001.tech/">AG1001.CRM</a></li>
          <li><a href="https://calling.ag1001.tech/">AG Calling</a></li>
        </ul>
      </div>
      <div>
        <h3>Contact</h3>
        <ul>
          <li><a href="tel:+917905452254">+91 79054 52254</a></li>
          <li><a href="{wa(wa_text)}">WhatsApp</a></li>
          <li><a href="mailto:adityaok999@gmail.com">adityaok999@gmail.com</a></li>
          <li><span style="color:var(--dim);font-size:.92rem">Nagpur, Maharashtra</span></li>
        </ul>
      </div>
    </div>
    <div class="foot-bottom">© 2026 TechVision · <a href="/">ag1001.tech</a></div>
  </div>
</footer>
<a class="wa-float" href="{wa(wa_text)}" aria-label="Chat on WhatsApp">WhatsApp</a>
</body>
</html>
"""

def write(path, content):
    out = os.path.join(REPO, path.strip("/"), "index.html")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        f.write(content)
    print("wrote", out)

ORG = {"@id": SITE + "/#org"}
AUTHOR = {"@type": "Person", "name": "Aditya Chaurasiya", "jobTitle": "Founder, TechVision", "worksFor": ORG, "url": SITE + "/"}

def author_box(updated="December 2026", proof="Campaign costs on this page come from ads his team ran; estimates and examples are marked."):
    return f"""<section class="alt"><div class="wrap"><div class="author-box">
  <div class="author-mark" aria-hidden="true">AC</div>
  <div><p class="author-name">Written by Aditya Chaurasiya, Founder of TechVision</p>
  <p>Aditya runs Meta Ads for real estate developers, channel partners and brokers in Nagpur and Pune, and built AG1001.CRM, which sends lead quality back to Meta so campaigns find better buyers. {proof} Updated {updated}.</p></div>
</div></div></section>"""

def faq_html(items):
    return "\n".join(f"<details><summary><h3 class=\"faq-q\">{esc(q)}</h3></summary><p>{a}</p></details>" for q, a in items)

def faq_ld(items):
    import re
    return {"@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": re.sub("<[^>]+>", "", a)}} for q, a in items]}

def cta(title, text, wa_text, button="WhatsApp us"):
    return f"""<section><div class="wrap"><div class="cta-band">
  <div><h2>{title}</h2><p>{text}</p></div>
  <a class="btn" href="{wa(wa_text)}">{button}</a>
</div></div></section>"""

# ---------------------------------------------------------------- CASE DATA
CASES = [
    dict(slug="tejas-infra-tech", name="Tejas Infra Tech", logo="/tejas.png", city="Nagpur",
         angle="FOMO creatives",
         headline="Tejas Infra Tech: 197 leads at ₹35 per lead with FOMO creatives",
         title="Tejas Infra Tech Case Study: 197 Leads at ₹35 CPL",
         desc="How TechVision ran Meta Ads for Tejas Infra Tech in Nagpur: 197 leads at ₹35 per lead on ₹6,925, using scarcity-led creatives. Real Ads Manager data.",
         summary="197 leads at ₹35 each on the Vista Flat campaign, plus 87 more across five cities.",
         challenge="The previous agency delivered inconsistent, low-quality leads. The client was frustrated and losing faith in paid marketing.",
         strategy=["Moved the ads from plain property visuals to demand psychology: what buyers fear missing out on",
                   "AI-generated creatives built around scarcity and urgency",
                   "Limited-inventory and limited-time offer messaging",
                   "Social proof layered into every creative"],
         shots=[("/t2.webp", "Tejas Infra Tech, Vista Flat campaign (Nagpur): Meta Ads Manager"),
                ("/t3.webp", "Tejas Infra Tech, New Leads campaign (5 cities): Meta Ads Manager")],
         campaigns=[("Vista Flat campaign · Nagpur", "₹6,925", "197", "₹35", "1,30,553", "1.63% CTR"),
                    ("New Leads campaign · 5 cities", "₹9,531", "87", "₹109", "1,48,635", "5 ad sets")],
         stats=[("197", "leads on one campaign", True), ("₹35", "cost per lead", True), ("284", "leads across both campaigns", False), ("15", "site visits (client-reported)", False)],
         outcome="Across both campaigns, ₹16,456 of ad spend brought 284 leads, a blended ₹58 per lead. The client reported 15 site visits and 1 confirmed booking.",
         insight="FOMO and demand-based creatives brought better leads than property-focused ads. Buyers who feel scarcity are buyers who were already planning to buy."),
    dict(slug="shree-mangalmurti-buildcon", name="Shree Mangalmurti Buildcon", logo="/mangalmurti.png", city="Nagpur",
         angle="Audience segments",
         headline="Shree Mangalmurti Buildcon: 51 leads and 10 site visits from their own Meta ads",
         title="Shree Mangalmurti Buildcon Case Study: 10 Site Visits",
         desc="Shree Mangalmurti Buildcon moved from shared portal leads to their own Meta Ads: 51 leads at ₹124 and 10 site visits. Strategy and real Ads Manager data.",
         summary="51 leads at ₹124 each and 10 site visits, about 1 in 5 leads visiting the site.",
         challenge="The client relied on 99acres and MagicBricks. Those leads are shared with several brokers, so competition was high and conversion was low.",
         strategy=["Separate campaigns for investors, families and people relocating",
                   "New creatives tested every week",
                   "Budget scaled on lead quality, not lead volume",
                   "Success measured by site visits, interested leads and junk ratio"],
         shots=[("/t7.webp", "Shree Mangalmurti Buildcon, Booking Target + Retargeting campaign: Meta Ads Manager")],
         campaigns=[("Booking Target + Retargeting · 3 campaigns", "₹6,355", "51", "₹124", "49,804", "3 active campaigns")],
         stats=[("51", "leads", False), ("₹124", "cost per lead", True), ("10", "site visits (client-reported)", True), ("~20%", "lead to site visit", False)],
         outcome="₹6,355 of ad spend brought 51 leads that belonged only to the client, not shared with other brokers. The client reported 10 site visits from them.",
         insight="Lead quality beats lead volume. Measuring site visits and intent, not just form fills, makes every decision point at the outcome that pays: bookings."),
    dict(slug="star-developer", name="Star Developer", logo="/star-developers.png", city="Nagpur",
         angle="Small budget, urgency",
         headline="Star Developer: 4 site visits from a ₹3,022 Meta Ads budget",
         title="Star Developer Case Study: 4 Site Visits on ₹3,022",
         desc="On a ₹3,022 Meta Ads spend, Star Developer got 20 leads at ₹151 and 4 site visits, a 20% lead-to-visit rate, using urgency messaging. Real Ads Manager data.",
         summary="20 leads and 4 site visits on ₹3,022 of ad spend: 1 in 5 leads visited.",
         challenge="A small budget. The goal was not lead volume but real site-visit intent from genuinely interested buyers.",
         strategy=["Limited inventory remaining",
                   "Price increase confirmed for next week",
                   "One clear action: book a free site visit today"],
         shots=[("/t4.webp", "Star Developer, Lead Generation campaign: Meta Ads Manager")],
         campaigns=[("Lead Generation campaign", "₹3,022", "20", "₹151", "11,062", "2.13% CTR")],
         stats=[("20", "leads", False), ("₹151", "cost per lead", False), ("4", "site visits (client-reported)", True), ("20%", "lead to site visit", True)],
         outcome="₹3,022 of ad spend brought 20 leads, and 4 of them visited the site, a 20% lead-to-visit rate.",
         insight="The right message at the right moment beats a bigger budget with weak copy. Urgency-led messaging lifted site-visit intent even on a very small spend."),
    dict(slug="mauli-infra", name="Mauli Infra", logo="/mauli.png", city="Nagpur",
         angle="AI video + retargeting",
         headline="Mauli Infra: AI video and retargeting brought 52 leads, 8 site visits and a booking",
         title="Mauli Infra Case Study: AI Video + Retargeting",
         desc="Mauli Infra's two-stage Meta Ads funnel, AI video for reach and retargeting to convert, brought 52 leads, 8 site visits and 1 booking. Real Ads Manager data.",
         summary="52 leads from a two-stage funnel; the client reported 8 site visits and 1 booking.",
         challenge="Reach enough of the right buyers on a ₹20,000 package, then turn that attention into site visits rather than one-off form fills.",
         strategy=["AI-generated video creatives built for emotional pull",
                   "Broad targeting to reach as many potential buyers as possible",
                   "Retargeting people who watched or engaged, with a direct offer",
                   "A two-stage funnel: awareness first, then conversion"],
         shots=[("/t5.webp", "Mauli, Video + Retargeting campaign: Meta Ads Manager")],
         campaigns=[("Video + Retargeting · 4 campaigns", "₹13,235", "52", "₹254", "2,57,035", "4 campaigns")],
         stats=[("52", "leads", False), ("2.57 lakh", "impressions", False), ("8", "site visits (client-reported)", True), ("1", "booking (client-reported)", True)],
         outcome="₹13,235 of ad spend reached 2.57 lakh impressions and brought 52 leads. The client reported 8 site visits and 1 booking.",
         insight="AI video plus retargeting works as a loop: broad video builds a warm audience cheaply, and retargeting converts it, without cost per lead rising in step with reach."),
]

def case_page(c):
    path = f"/case-studies/{c['slug']}/"
    stats = "\n".join(f'<div class="stat{" hl" if hl else ""}"><b>{v}</b><span>{l}</span></div>' for v, l, hl in c["stats"])
    rows = "\n".join(f"<tr><td>{a}</td><td>{b}</td><td>{d}</td><td>{e}</td><td>{f}</td><td>{g}</td></tr>" for a, b, d, e, f, g in c["campaigns"])
    shots = "\n".join(f'<figure class="shot"><img src="{s}" alt="{esc(cap)}" loading="lazy"><figcaption>{esc(cap)}</figcaption></figure>' for s, cap in c["shots"])
    strat = "\n".join(f"<li>{esc(x)}</li>" for x in c["strategy"])
    others = [o for o in CASES if o["slug"] != c["slug"]]
    more = "\n".join(f'<a class="card case-card" href="/case-studies/{o["slug"]}/"><div class="logo-row"><img src="{o["logo"]}" alt="{esc(o["name"])} logo" loading="lazy"><h3 style="margin:0">{esc(o["name"])}</h3></div><p>{esc(o["summary"])}</p><span class="more">Read case study →</span></a>' for o in others)
    wa_text = f"Hi TechVision! I read the {c['name']} case study and want similar results for my project."
    body = f"""
<section class="hero"><div class="wrap">
  <span class="tag">Case study · {esc(c['angle'])} · {c['city']}</span>
  <h1>{esc(c['headline'])}</h1>
  <p class="lead">{esc(c['summary'])} Every lead and spend figure below comes from the client's own Meta Ads Manager.</p>
  <div class="grid g4" style="margin-top:26px">{stats}</div>
</div></section>

<section class="alt"><div class="wrap grid g2">
  <div class="card"><div class="icon">⚠️</div><h2 style="font-size:1.35rem">The challenge</h2><p>{esc(c['challenge'])}</p></div>
  <div class="card"><div class="icon">🎯</div><h2 style="font-size:1.35rem">What we did</h2><ul class="ticks">{strat}</ul></div>
</div></section>

<section><div class="wrap">
  <span class="tag">Real numbers</span>
  <h2>Campaign results from Meta Ads Manager</h2>
  <div class="table-wrap" tabindex="0" role="region" aria-label="Comparison table"><table class="data">
    <thead><tr><th>Campaign</th><th>Ad spend</th><th>Leads</th><th>Cost per lead</th><th>Impressions</th><th>Other</th></tr></thead>
    <tbody>{rows}</tbody>
  </table></div>
  <p style="margin-top:16px">{esc(c['outcome'])}</p>
  <div class="shots">{shots}</div>
  <p class="note" style="margin-top:12px">Leads, spend, cost per lead and impressions are from the Ads Manager screenshot above. Site visits and bookings are as reported by the client.</p>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">Key insight</span>
  <div class="insight"><p>{esc(c['insight'])}</p></div>
  <p style="margin-top:18px">This is how we run every <a href="/meta-ads-real-estate-nagpur/">Meta Ads campaign for real estate</a>: success is judged by site visits, and every lead's outcome is fed back to Meta through <a href="https://crm.ag1001.tech/">AG1001.CRM</a>.</p>
</div></section>

{cta("Want results like " + esc(c['name']) + "?", "Tell us your project, location and monthly budget. We reply with how we would run it.", wa_text)}

<section><div class="wrap">
  <h2>More case studies</h2>
  <div class="grid g3">{more}</div>
</div></section>
"""
    schema = {"_crumbs": [("Home", "/"), ("Case studies", "/case-studies/"), (c["name"], path)],
              "graph": [{"@type": "Article", "headline": c["headline"], "description": c["desc"],
                         "image": SITE + c["shots"][0][0], "datePublished": TODAY, "dateModified": TODAY,
                         "author": AUTHOR, "publisher": ORG, "mainEntityOfPage": SITE + path,
                         "about": {"@type": "Organization", "name": c["name"]}}]}
    return path, page(path, c["title"], c["desc"], body, schema, current="/case-studies/", wa_text=wa_text, og_image=c["shots"][0][0])

def cases_index():
    path = "/case-studies/"
    cards = "\n".join(f'<a class="card case-card" href="/case-studies/{c["slug"]}/"><div class="logo-row"><img src="{c["logo"]}" alt="{esc(c["name"])} logo" loading="lazy"><div><h3 style="margin:0">{esc(c["name"])}</h3><span class="pill" style="margin-top:6px">{esc(c["angle"])}</span></div></div><p>{esc(c["summary"])}</p><span class="more">Read case study →</span></a>' for c in CASES)
    rows = "\n".join(f'<tr><td><a href="/case-studies/{c["slug"]}/">{esc(c["name"])}</a></td><td>{c["campaigns"][0][1]}</td><td>{c["campaigns"][0][2]}</td><td>{c["campaigns"][0][3]}</td><td>{esc(c["angle"])}</td></tr>' for c in CASES)
    body = f"""
<section class="hero"><div class="wrap">
  <span class="tag">Proof of work</span>
  <h1>Real estate Meta Ads case studies from Nagpur</h1>
  <p class="lead">Four real campaigns for developers and agents. Lead, spend and cost-per-lead figures come straight from each client's Meta Ads Manager. Site visits and bookings are as reported by the client.</p>
</div></section>
<section><div class="wrap">
  <div class="grid g2">{cards}</div>
</div></section>
<section class="alt"><div class="wrap">
  <h2>At a glance</h2>
  <div class="table-wrap" tabindex="0" role="region" aria-label="Comparison table"><table class="data">
    <thead><tr><th>Client</th><th>Ad spend</th><th>Leads</th><th>Cost per lead</th><th>Approach</th></tr></thead>
    <tbody>{rows}</tbody>
  </table></div>
  <p class="note" style="margin-top:10px">Figures for the main campaign shown in each case study.</p>
</div></section>
{cta("Want to be the next case study?", "Share your project and budget on WhatsApp. We reply with a plan, not a pitch.", "Hi TechVision! I saw your case studies and want to discuss my real estate project.")}
"""
    schema = {"_crumbs": [("Home", "/"), ("Case studies", path)],
              "graph": [{"@type": "CollectionPage", "name": "Real estate Meta Ads case studies", "url": SITE + path,
                         "isPartOf": {"@id": SITE + "/#website"}, "about": ORG,
                         "hasPart": [{"@type": "Article", "headline": c["headline"], "url": f"{SITE}/case-studies/{c['slug']}/"} for c in CASES]}]}
    return path, page(path, "Real Estate Meta Ads Case Studies | TechVision Nagpur",
                      "Four real estate Meta Ads case studies from Nagpur: Tejas Infra Tech, Shree Mangalmurti Buildcon, Star Developer and Mauli Infra, with real Ads Manager numbers.",
                      body, schema, current="/case-studies/",
                      wa_text="Hi TechVision! I saw your case studies and want to discuss my real estate project.")

# ---------------------------------------------------------------- META ADS PAGE
LOGOS = [("mahalaxmi","Mahalaxmi Infra"),("mauli","Mauli Infra"),("godrej","Godrej Properties"),("tejas","Tejas Infratech"),
         ("shivkailasa","Shiv Kailasa"),("star-developers","Star Developers"),("atharva","Atharva Infrastructures"),("lodha","Lodha"),
         ("mangalmurti","Shree Mangalmurti Buildcon"),("alnova","Oshan Alnova"),("nidhivan","Nidhivan"),("kalpataru","Kalpataru"),
         ("mahakali","Mahakali Green's"),("abhinandan-lodha","The House of Abhinandan Lodha"),("kp","KP"),("rsandesh","R Sandesh Group"),("mareno-ville","Mareno'Ville")]
GALLERY = [(1,"Mauli Town 21 & Temple Town 40"),(6,"Nidhivan early-bird plots"),(9,"Mahalaxmi Nagar-45 township"),(11,"Nagpur Marina family"),
           (14,"Tejas Infra Tech 2 & 3 BHK"),(15,"Atharva Infrastructures flats"),(4,"Mahakali Green's 2"),(17,"Shiv Kailasa flats")]

def meta_ads_page():
    path = "/meta-ads-real-estate-nagpur/"
    wa_text = "Hi TechVision! I want to run Meta Ads for my real estate project in Nagpur."
    faqs = [
        ("How much do Meta Ads for real estate cost with TechVision?",
         "One monthly total: Meta ad spend plus our service fee. Starter is ₹20,000 a month (₹15,000 ad spend + ₹5,000 fee), Growth ₹30,000, Scale ₹50,000, Advanced ₹75,000 and Premium from ₹1,00,000. Ad spend goes straight to Meta from your own account. Custom plans are available. See real cost per lead from our Nagpur campaigns in our <a href=\"/meta-ads-cost-real-estate-nagpur/\">Meta Ads cost guide</a>."),
        ("Why are most Facebook and Instagram real estate leads junk?",
         "Meta optimises for the action you choose, usually a form fill, not for who will actually buy. If Meta never learns which leads were good, it keeps finding more form-fillers. We qualify leads with screening questions, tag every lead in a CRM, and send those outcomes back to Meta through the Conversions API. More in <a href=\"/real-estate-junk-leads-fix/\">why real estate leads are junk</a>."),
        ("Do you guarantee bookings?",
         "No honest agency can. We control the part from ad to lead to site visit, and we report on site visits every week. Turning a site visit into a booking depends on your sales team, price and project, so we track that with you instead of promising it."),
        ("Which areas do you cover?",
         "We are based in Nagpur and run campaigns for projects in Nagpur, Pune and across Maharashtra, for plotted townships, apartments, villas and commercial projects."),
        ("How fast do leads reach my team?",
         "Leads land in your CRM within about 2 minutes of the form being submitted, so your team can call while the buyer still remembers the ad."),
        ("Who makes the ad creatives?",
         'We design them in-house, using AI for speed and testing, and real footage from our <a href="/on-site-shoot-nagpur/">on-site shoots</a> when a project needs proof of the actual site.'),
    ]
    plans = [("Starter", "₹20,000", "₹15,000", "₹5,000", ["1 project", "Weekly new creatives", "CRM + lead tagging", "Weekly report"], False),
             ("Growth", "₹30,000", "₹22,500", "₹7,500", ["More reach for 1 project", "Audience segments", "Retargeting", "Weekly report"], True),
             ("Scale", "₹50,000", "₹37,500", "₹12,500", ["Multiple audiences", "Video creatives", "Retargeting funnel", "Weekly call"], False),
             ("Advanced", "₹75,000", "₹55,000", "₹20,000", ["Multiple projects", "Full creative testing", "Priority support", "Weekly call"], False),
             ("Premium", "₹1,00,000+", "₹75,000+", "₹25,000+", ["Launch campaigns", "Custom strategy", "Shoot add-on", "Dedicated support"], False)]
    plan_cards = "\n".join(
        f'''<div class="plan{' star' if star else ''}">{'<span class="badge">Recommended start</span>' if star else ''}
      <h3>{n}</h3><div class="price">{t}</div><div class="per">per month · {a} ad spend + {f} fee</div>
      <ul>{''.join(f'<li>✓ {esc(x)}</li>' for x in feats)}</ul>
      <a href="{wa('Hi TechVision! I am interested in the ' + n + ' plan for Meta Ads.')}">Ask about {n}</a></div>'''
        for n, t, a, f, feats, star in plans)
    tiles = "".join(f'<div class="logo-tile"><img src="/logos/{s}.png" alt="{esc(n)} logo" loading="lazy" width="120" height="46"><span>{esc(n)}</span></div>' for s, n in LOGOS)
    faces = "".join(f'<img src="/logos/{s}.png" alt="" width="38" height="38">' for s in ("mahalaxmi", "mauli", "tejas", "nidhivan", "atharva"))
    gallery = "\n".join(f'<figure><img src="/creative-{i}.webp" alt="{esc(c)} Meta ad creative" loading="lazy" width="540" height="540"><figcaption>{esc(c)}</figcaption></figure>' for i, c in GALLERY)
    body = f"""
<section class="hero2"><div class="wrap">
  <div>
    <span class="tag">Meta Ads · Real estate · Nagpur &amp; Pune</span>
    <h1>Meta Ads for real estate in Nagpur that <em>turn into site visits</em></h1>
    <p class="lead">Facebook and Instagram campaigns for developers, channel partners and brokers. Every lead is tagged in your CRM and the result goes back to Meta, so your ads keep finding real buyers, not form-fillers.</p>
    <div class="hero-ctas">
      <a class="btn btn-primary" href="{wa(wa_text)}">Get a free campaign plan</a>
      <a class="btn btn-ghost" href="#pricing">See pricing</a>
    </div>
    <div class="trust-line"><div class="faces">{faces}</div><span><b>17+ real estate brands</b> and 50+ campaigns across Nagpur, Pune and Maharashtra</span></div>
  </div>
  <div class="collage" aria-hidden="true">
    <img src="/creative-9.webp" alt="" width="540" height="540">
    <img src="/creative-14.webp" alt="" width="540" height="540">
    <img src="/creative-1.webp" alt="" width="540" height="540">
    <div class="chip c1"><span class="dot">⚡</span><div>New lead in your CRM<small>about 2 minutes after the form</small></div></div>
    <div class="chip c2"><span class="dot">📍</span><div>Site visit tagged<small>sent back to Meta automatically</small></div></div>
  </div>
</div></section>

<div class="logo-band">
  <p>Brands &amp; companies worked with</p>
  <div class="marquee"><div class="marquee-track">{tiles}{tiles.replace('loading="lazy"', 'loading="lazy" aria-hidden="true"')}</div></div>
</div>

<section><div class="wrap">
  <span class="tag">Sound familiar?</span>
  <h2>You're paying for leads. Your sales team says they're all junk.</h2>
  <p class="lead">It's not your project and it's not bad luck. It's how most real estate ads are set up.</p>
  <div class="grid g3" style="margin-top:18px">
    <div class="card"><div class="icon">📋</div><h3>Meta chases form-fills</h3><p>Ads are told to get forms, so Meta finds people who fill forms, not people who buy plots or flats.</p></div>
    <div class="card"><div class="icon">🔁</div><h3>Shared portal leads</h3><p>99acres and MagicBricks leads go to several brokers at once. You compete for the same buyer.</p></div>
    <div class="card"><div class="icon">⏱️</div><h3>Slow follow-up</h3><p>A lead called after a day has forgotten the ad, or has already spoken to someone else.</p></div>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">The fix</span>
  <h2>A funnel built around the site visit</h2>
  <p>We own everything up to the site visit, and we track the rest with your team in the same CRM.</p>
  <div class="funnel">
    <div class="f-step us"><span class="e">📣</span><b>Ad</b><small>Urgency creatives, tested weekly</small></div>
    <div class="f-step us"><span class="e">📝</span><b>Form</b><small>Budget &amp; timeline questions filter casual clicks</small></div>
    <div class="f-step us"><span class="e">⚡</span><b>CRM</b><small>Lead lands in ~2 min</small></div>
    <div class="f-step them"><span class="e">📞</span><b>Call</b><small>Your team calls fast; AI calls revive missed leads</small></div>
    <div class="f-step us"><span class="e">📍</span><b>Site visit</b><small>Tagged and sent back to Meta</small></div>
    <div class="f-step them"><span class="e">🔑</span><b>Booking</b><small>Your team closes</small></div>
  </div>
  <div class="f-legend"><span><i style="background:rgba(255,92,40,.5)"></i>TechVision owns</span><span><i style="background:rgba(37,99,235,.45)"></i>Your sales team owns</span></div>
</div></section>

<section><div class="wrap">
  <span class="tag">Our work</span>
  <h2>Ads we've designed for Nagpur projects</h2>
  <p>Every creative is built around one buyer trigger: location growth, early-bird price, family life or limited inventory.</p>
  <div class="gallery">{gallery}</div>
  <p style="margin-top:16px">Need real footage of your site? We also do <a href="/on-site-shoot-nagpur/">on-site shoots with drone and local creators</a>.</p>
</div></section>

<section class="alt" id="recent-work"><div class="wrap">
  <div class="proj-head">
    <img src="/media/vionna-logo.webp" alt="Vionna logo" width="120" height="104" loading="lazy">
    <div>
      <span class="tag">Recent work · Nagpur</span>
      <h2>Vionna: site walkthrough reels</h2>
      <p>Walkthrough reels for Vionna, a plotted township near Samruddhi Circle in Nagpur, used in its Meta Ads campaign. Each one covers plot sizes, approvals, the master plan and amenities, and ends with a clear site-visit call to action.</p>
    </div>
  </div>
  <div class="reels">
    <figure class="reel"><video controls playsinline preload="none" poster="/media/vionna-1.webp" width="720" height="1280"><source src="/media/vionna-1.mp4" type="video/mp4"></video><figcaption>Plot sizes, road widths, open spaces and RERA approval</figcaption></figure>
    <figure class="reel"><video controls playsinline preload="none" poster="/media/vionna-2.webp" width="720" height="1280"><source src="/media/vionna-2.mp4" type="video/mp4"></video><figcaption>Residential &amp; commercial zones, nearby IT companies and growth outlook</figcaption></figure>
    <figure class="reel"><video controls playsinline preload="none" poster="/media/vionna-3.webp" width="720" height="1280"><source src="/media/vionna-3.mp4" type="video/mp4"></video><figcaption>Plot pricing, 50+ amenities and the master plan</figcaption></figure>
  </div>
</div></section>

<section id="sandesh-nagri-7"><div class="wrap">
  <div class="proj-head">
    <img src="/media/rsandesh-group-logo.webp" alt="R Sandesh Group logo" width="120" height="120" loading="lazy">
    <div>
      <span class="tag">Recent work · Wardha Road, Nagpur</span>
      <h2>Sandesh Nagri 7: site walkthrough reels</h2>
      <p>Walkthrough reels for Sandesh Nagri 7 by R Sandesh Group, a 58-acre plotted project at Rui-Banwari on Wardha Road, used in its Meta Ads campaign. They cover amenities, connectivity to MIHAN, AIIMS and the airport, bank loan support and a site-visit invitation.</p>
    </div>
  </div>
  <div class="reels">
    <figure class="reel"><video controls playsinline preload="none" poster="/media/sandesh-nagri-7-1.webp" width="720" height="1280"><source src="/media/sandesh-nagri-7-1.mp4" type="video/mp4"></video><figcaption>30+ amenities and nearby MIHAN, AIIMS, airport and IT companies</figcaption></figure>
    <figure class="reel"><video controls playsinline preload="none" poster="/media/sandesh-nagri-7-2.webp" width="720" height="1280"><source src="/media/sandesh-nagri-7-2.mp4" type="video/mp4"></video><figcaption>58-acre premium plotted project, connectivity and up to 95% loan</figcaption></figure>
    <figure class="reel"><video controls playsinline preload="none" poster="/media/sandesh-nagri-7-3.webp" width="720" height="1280"><source src="/media/sandesh-nagri-7-3.mp4" type="video/mp4"></video><figcaption>Project overview, nearby development and site-visit invitation</figcaption></figure>
  </div>
</div></section>

<section class="alt" id="shree-ram-empire"><div class="wrap">
  <span class="tag">Recent work · Katol Road, Nagpur</span>
  <h2>Shree Ram Empire: site walkthrough reel</h2>
  <div class="solo">
    <figure class="reel"><video controls playsinline preload="none" poster="/media/shree-ram-empire-1.webp" width="720" height="1280"><source src="/media/shree-ram-empire-1.mp4" type="video/mp4"></video><figcaption>Gated plotting project walkthrough with a site-visit call to action</figcaption></figure>
    <div>
      <p>A walkthrough reel for Shree Ram Empire, a gated plotting project at Lava Dabha on Katol Road, Nagpur, used in its Meta Ads campaign. Real site footage shows buyers exactly what they get before they call.</p>
      <ul class="ticks">
        <li>40-acre gated project with residential and commercial plots</li>
        <li>Entrance gate, internal roads, temple, playing area and green spaces, all shown on site</li>
        <li>Clubhouse, basketball court and cricket nets among 35+ amenities</li>
        <li>About 10 km from Zero Mile, with schools and hospitals nearby</li>
        <li>90% development completed, ending on a clear "site visit now" call</li>
      </ul>
    </div>
  </div>
</div></section>

<section id="ashok-imperial"><div class="wrap">
  <span class="tag">Recent work · Nagpur</span>
  <h2>Ashok Imperial: site walkthrough reel</h2>
  <div class="solo">
    <figure class="reel"><video controls playsinline preload="none" poster="/media/ashok-imperial-1.webp" width="720" height="1280"><source src="/media/ashok-imperial-1.mp4" type="video/mp4"></video><figcaption>Developed plotted project walkthrough with drone views and amenities</figcaption></figure>
    <div>
      <p>A walkthrough reel for Ashok Imperial, a developed plotted project in Nagpur, used in its Meta Ads campaign. The presenter walks the finished roads on site, so buyers see real progress, not just a brochure.</p>
      <ul class="ticks">
        <li>Road and metro connectivity, petrol pumps, commercial spaces and industrial sheds nearby</li>
        <li>NMRDA approval highlighted on screen</li>
        <li>Drone views of the completed layout and 30+ amenities</li>
        <li>Concrete roads, paver blocks, street lighting and external drainage, all shown on site</li>
        <li>85% development completed</li>
      </ul>
    </div>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">Why builders switch</span>
  <h2>Typical agency vs TechVision</h2>
  <div class="vs">
    <div class="card bad"><h3>❌ Typical agency</h3><ul>
      <li>Reports leads and cost per lead, nothing after that</li>
      <li>Same creatives running for weeks</li>
      <li>Leads sent in a sheet the next day</li>
      <li>Meta never learns which leads were junk</li>
      <li>Promises bookings it can't control</li></ul></div>
    <div class="card good"><h3>✅ TechVision</h3><ul>
      <li>Reports site visits and junk ratio every week</li>
      <li>New creatives tested every week</li>
      <li>Leads in <a href="https://crm.ag1001.tech/">AG1001.CRM</a> within about 2 minutes</li>
      <li>Every lead's outcome sent back to Meta</li>
      <li>Clear about what we own and what your team owns</li></ul></div>
  </div>
</div></section>

<section><div class="wrap">
  <span class="tag">How we run it</span>
  <h2>From first ad to site visit</h2>
  <div class="steps" style="margin-top:18px">
    <div class="step"><h3>Offer and audience research</h3><p>We study your project, price band and buyers: investors, families, people relocating. Each gets its own message.</p></div>
    <div class="step"><h3>Creatives that create urgency</h3><p>Images and videos built on scarcity, location growth and price-rise triggers. New creatives every week.</p></div>
    <div class="step"><h3>Lead forms that filter</h3><p>Instant forms with qualifying questions (budget, timeline, purpose) so casual clickers drop out.</p></div>
    <div class="step"><h3>Leads in your CRM within 2 minutes</h3><p>Every lead lands in <a href="https://crm.ag1001.tech/">AG1001.CRM</a> straight away. Optional <a href="https://calling.ag1001.tech/">AI follow-up calls</a> revive leads your team couldn't reach.</p></div>
    <div class="step"><h3>Lead quality goes back to Meta</h3><p>Your team taps one status per lead (junk, interested, site visit, booking). We send it back to Meta automatically, so it finds more buyers like your good leads.</p></div>
    <div class="step"><h3>Weekly report on what matters</h3><p>Spend, leads, cost per lead, site visits and junk ratio, with what we're changing next week.</p></div>
  </div>
</div></section>

<section class="alt" id="pricing"><div class="wrap">
  <span class="tag">Pricing</span>
  <h2>One monthly total: ad spend + service fee</h2>
  <p>Ad spend is paid to Meta from your own ad account, so you always see where every rupee goes. Custom plans are available.</p>
  <div class="plans">{plan_cards}</div>
</div></section>

<section><div class="wrap">
  <h2>Questions builders ask</h2>
  {faq_html(faqs)}
</div></section>

{cta("Get a free Meta Ads plan for your project", "Send your project name, location and monthly budget on WhatsApp. We reply with the audience, offer and creative angle we'd use, free.", wa_text)}
<div class="mbar"><a class="w" href="{wa(wa_text)}">WhatsApp us</a><a class="c" href="tel:+917905452254">Call</a></div>
"""
    schema = {"_crumbs": [("Home", "/"), ("Meta Ads for real estate in Nagpur", path)],
              "graph": [{"@type": "Service", "name": "Meta Ads for real estate", "serviceType": "Meta (Facebook and Instagram) lead generation for real estate",
                         "provider": ORG, "url": SITE + path,
                         "areaServed": [{"@type": "City", "name": "Nagpur"}, {"@type": "City", "name": "Pune"}, {"@type": "State", "name": "Maharashtra"}],
                         "audience": {"@type": "BusinessAudience", "audienceType": "Real estate developers, channel partners and brokers"},
                         "offers": {"@type": "AggregateOffer", "priceCurrency": "INR", "lowPrice": "20000", "highPrice": "100000", "offerCount": "5"}},
                        faq_ld(faqs)]}
    return path, page(path, "Meta Ads for Real Estate in Nagpur | TechVision",
                      "Meta (Facebook & Instagram) lead generation for real estate developers and brokers in Nagpur and Pune. Leads judged by site visits, from ₹20,000/month.",
                      body, schema, current=path, wa_text=wa_text, body_class="has-mbar")


# ---------------------------------------------------------------- ON-SITE SHOOT PAGE
def shoot_page():
    path = "/on-site-shoot-nagpur/"
    wa_text = "Hi TechVision! I want an on-site shoot (drone / reels) for my real estate project in Nagpur."
    faqs = [
        ("Who does the shoot?",
         "Our partner network in Nagpur: local creators and influencers, drone pilots and video editors. TechVision plans the shoot, briefs the team, attends where needed and checks every edit before delivery."),
        ("How much does an on-site shoot cost?",
         "It depends on the site size, how many videos you need, and whether you want drone footage or a creator walkthrough. Send your project location and what you need on WhatsApp and we will send a fixed quote before anything is booked."),
        ("Can you fly a drone anywhere in Nagpur?",
         "Drone flights follow India's drone rules and the permissions needed for each location. Some areas, such as near the airport or defence zones, cannot be flown. We check your site before confirming drone footage."),
        ("Do I have to run ads with you to book a shoot?",
         'No. You can book a shoot on its own and use the videos anywhere. They work best with our <a href="/meta-ads-real-estate-nagpur/">Meta Ads campaigns</a>, because we cut them specifically for ad performance.'),
        ("What do I receive at the end?",
         "Edited vertical reels for Instagram and Facebook, ad cuts in the sizes Meta needs, Hinglish captions, and the raw footage so you can reuse it later."),
    ]
    body = f"""
<section class="hero"><div class="wrap">
  <span class="tag">On-site shoot · Drone · Reels · Nagpur</span>
  <h1>Real estate site shoots in Nagpur: drone, creator walkthroughs and ad-ready reels</h1>
  <p class="lead">Buyers want to see the actual plot, road and surroundings before they call. Our partner team of Nagpur creators, drone pilots and editors visits your site, shoots it and edits it into reels made to run as Meta ads.</p>
  <div class="hero-ctas">
    <a class="btn btn-primary" href="{wa(wa_text)}">Get a shoot quote</a>
    <a class="btn btn-ghost" href="/meta-ads-real-estate-nagpur/">Pair it with Meta Ads</a>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">Why real footage</span>
  <h2>Stock photos and AI images can't show your actual site</h2>
  <div class="grid g3" style="margin-top:18px">
    <div class="card"><div class="icon">📍</div><h3>Proof the project is real</h3><p>Footage of the actual gate, roads and plots answers the first question every buyer has: does this exist?</p></div>
    <div class="card"><div class="icon">🛣️</div><h3>Location sells</h3><p>Drone shots show the approach road, highway access and nearby landmarks in seconds, which no brochure can.</p></div>
    <div class="card"><div class="icon">🙋</div><h3>A local face builds trust</h3><p>A Nagpur creator walking through the site feels like advice from a friend, not an advertisement.</p></div>
  </div>
</div></section>

<section><div class="wrap grid g2">
  <div>
    <span class="tag">What we shoot</span>
    <h2>Shot list for a typical project</h2>
    <ul class="ticks">
      <li>Drone aerials of the full layout, approach road and surroundings</li>
      <li>Ground walkthrough of the entrance, roads, plots or sample flat</li>
      <li>Creator or influencer walkthrough reel with a local Nagpur face</li>
      <li>Amenities: garden, clubhouse, temple, internal roads</li>
      <li>Nearby landmarks and travel time to them</li>
      <li>Optional: a short message from the builder or owner</li>
    </ul>
  </div>
  <div>
    <span class="tag">What you get</span>
    <h2>Delivered ready to run as ads</h2>
    <ul class="ticks">
      <li>Edited 9:16 reels for Instagram and Facebook</li>
      <li>Ad cuts in 4:5 and 1:1 for Meta feeds</li>
      <li>Strong first-3-second hooks so people stop scrolling</li>
      <li>Hinglish captions that work with sound off</li>
      <li>Raw footage for your own future use</li>
    </ul>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">How it works</span>
  <h2>From booking to finished reels</h2>
  <div class="steps" style="margin-top:18px">
    <div class="step"><h3>Tell us about the site</h3><p>Location, project type and what you want to show. We confirm whether drone footage is possible there.</p></div>
    <div class="step"><h3>Fixed quote and shot plan</h3><p>You get a price and a written shot list before anything is booked, so there are no surprises.</p></div>
    <div class="step"><h3>Shoot day</h3><p>The creator, drone pilot and camera team visit the site at the best light, usually early morning or evening.</p></div>
    <div class="step"><h3>Edit for ads</h3><p>Our editors cut hooks, captions and ad sizes. TechVision reviews every video against what performs in real estate ads.</p></div>
    <div class="step"><h3>Delivery, and ads if you want</h3><p>You receive the files. If we also run your <a href="/meta-ads-real-estate-nagpur/">Meta Ads</a>, the videos go straight into testing.</p></div>
  </div>
</div></section>

<section><div class="wrap">
  <span class="tag">Who it's for</span>
  <h2>Built for Nagpur real estate</h2>
  <div class="grid g3" style="margin-top:14px">
    <div class="card"><h3>Plotted townships</h3><p>Show layout, roads and location from the air: the details that sell plots.</p></div>
    <div class="card"><h3>Apartments and villas</h3><p>Walk buyers through the sample flat, amenities and view.</p></div>
    <div class="card"><h3>Channel partners and brokers</h3><p>Stand out with your own footage instead of the builder's brochure everyone else uses.</p></div>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <h2>Questions about on-site shoots</h2>
  {faq_html(faqs)}
</div></section>

{cta("Book a shoot for your project", "Send your site location and what you want to show. We reply with a fixed quote and shot plan.", wa_text, "Get a shoot quote")}
"""
    schema = {"_crumbs": [("Home", "/"), ("On-site shoot in Nagpur", path)],
              "graph": [{"@type": "Service", "name": "Real estate on-site shoot, drone and reels", "serviceType": "Real estate video production (drone, creator walkthrough, ad reels)",
                         "provider": ORG, "url": SITE + path, "areaServed": [{"@type": "City", "name": "Nagpur"}],
                         "audience": {"@type": "BusinessAudience", "audienceType": "Real estate developers, channel partners and brokers"}},
                        faq_ld(faqs)]}
    return path, page(path, "Real Estate Site Shoot & Drone Video in Nagpur | TechVision",
                      "On-site real estate shoots in Nagpur: drone aerials, local creator walkthroughs and edited reels made to run as Meta ads. Get a fixed quote on WhatsApp.",
                      body, schema, current=path, wa_text=wa_text)

def cost_page():
    path = "/meta-ads-cost-real-estate-nagpur/"
    wa_text = "Hi TechVision! I read your Meta Ads cost guide. My project: ___, location: ___, monthly budget: ___"
    rows = [("Plotted township, Nagpur — campaign A", "₹20,826", "71", "₹293"),
            ("Plotted township, Nagpur — campaign B", "₹15,174", "58", "₹262"),
            ("Plotted township, Nagpur — campaign C", "₹14,715", "36", "₹409"),
            ("Plotted township, Nagpur — campaign D", "₹14,276", "31", "₹461"),
            ("Plotted township, Nagpur — campaign E", "₹10,296", "23", "₹448"),
            ("Plotted township, Nagpur — campaign F", "₹8,400", "33", "₹255"),
            ("Plotted township, Nagpur — campaign G", "₹6,172", "13", "₹475")]
    trs = "\n".join(f"<tr><td>{a}</td><td>{b}</td><td>{c}</td><td><b>{d}</b></td></tr>" for a, b, c, d in rows)
    faqs = [
        ("How much does one real estate lead cost on Facebook and Instagram in Nagpur?",
         "For plotted projects, our recent Nagpur campaigns cost ₹255 to ₹475 per lead, with an average of ₹339 per lead across ₹1.08 lakh of spend and 319 leads (April to December 2026). Smaller-ticket projects and flats can be cheaper: our lowest campaign reached ₹35 per lead."),
        ("What is the minimum Meta Ads budget for a real estate project in Nagpur?",
         "We recommend at least ₹15,000 a month in ad spend for one project. At ₹255 to ₹475 per lead, that brings roughly 31 to 58 leads a month — enough to test creatives and see which buyers turn into site visits. Less than that, and there is too little data to improve the ads."),
        ("What daily budget should I set?",
         "₹500 a day (about ₹15,000 a month) is a sensible starting point for one project. Spend steadily every day instead of in short bursts, so Meta can learn which people respond."),
        ("Why do some agencies promise ₹50 leads?",
         "Very cheap leads usually come from loose targeting and one-tap forms that anyone can submit. They look good in a report, but most never pick up the phone. Judge an agency by cost per site visit, not cost per lead."),
        ("How soon will I see results?",
         "Leads usually start in the first few days. Give a campaign at least 1 to 2 weeks of steady spend before judging it, because the first days are when Meta is still learning who to show the ads to."),
        ("What is the total monthly cost of running Meta Ads with TechVision?",
         "One monthly total covers ad spend plus our fee: Starter is ₹20,000 (₹15,000 ad spend + ₹5,000 fee), Growth ₹30,000, Scale ₹50,000, Advanced ₹75,000 and Premium from ₹1,00,000. Ad spend is paid to Meta from your own ad account."),
    ]
    body = f"""
<section class="hero"><div class="wrap">
  <span class="tag">Cost guide · Nagpur · Updated December 2026</span>
  <h1>How much do Meta Ads cost for real estate in Nagpur?</h1>
  <div class="insight" style="margin-top:16px"><p><b>Short answer:</b> for plotted projects in Nagpur, Facebook and Instagram ads cost about <b>₹255 to ₹475 per lead</b> in our recent campaigns, with an <b>average of ₹339 per lead</b> (₹1.08 lakh spent, 319 leads, April–December 2026). A <b>₹15,000 monthly ad budget</b> usually brings <b>31 to 58 leads</b>. Flats and smaller-ticket projects can be cheaper — our lowest campaign reached ₹35 per lead.</p></div>
  <div class="hero-ctas">
    <a class="btn btn-primary" href="{wa(wa_text)}">Get a cost estimate for your project</a>
    <a class="btn btn-ghost" href="#budget">See what each budget gets</a>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">Real numbers</span>
  <h2>What our Nagpur plot campaigns actually cost</h2>
  <p class="lead">These are real campaigns we ran for plotted township projects in Nagpur in 2026, straight from Meta Ads Manager. Client names are hidden.</p>
  <div class="table-wrap" style="margin-top:16px" tabindex="0" role="region" aria-label="Comparison table"><table class="data">
    <thead><tr><th>Campaign</th><th>Ad spend</th><th>Leads</th><th>Cost per lead</th></tr></thead>
    <tbody>
{trs}
    <tr><td><b>All 19 campaigns together</b></td><td><b>₹1,08,000</b></td><td><b>319</b></td><td><b>₹339</b></td></tr>
    </tbody>
  </table></div>
  <p class="note" style="margin-top:12px">Showing the ads to 1,000 people cost ₹162 on average across these campaigns. A WhatsApp-chat campaign we tested cost ₹91 per chat started.</p>
</div></section>

<section id="budget"><div class="wrap">
  <span class="tag">Budget planner</span>
  <h2>What each monthly budget gets you</h2>
  <p class="lead">Based on ₹255–₹475 per lead for a plotted project in Nagpur, and roughly 1 site visit for every 5–10 leads in our case studies.</p>
  <div class="table-wrap" style="margin-top:16px" tabindex="0" role="region" aria-label="Comparison table"><table class="data">
    <thead><tr><th>Monthly ad spend</th><th>Expected leads</th><th>Expected site visits</th></tr></thead>
    <tbody>
    <tr><td>₹15,000</td><td>31 – 58</td><td>3 – 11</td></tr>
    <tr><td>₹22,500</td><td>47 – 88</td><td>4 – 17</td></tr>
    <tr><td>₹37,500</td><td>78 – 147</td><td>7 – 29</td></tr>
    <tr><td>₹55,000</td><td>115 – 215</td><td>11 – 43</td></tr>
    </tbody>
  </table></div>
  <p class="note" style="margin-top:12px">These are estimates, not guarantees. Site visits depend heavily on how fast your team calls each lead. <a href="/real-estate-lead-calculator-nagpur/">Try any budget in our lead calculator →</a></p>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">What changes the cost</span>
  <h2>Why one project pays ₹250 a lead and another pays ₹450</h2>
  <div class="grid g3" style="margin-top:14px">
    <div class="card"><h3>Project price</h3><p>Premium plots and big-ticket projects have fewer possible buyers, so each lead costs more — but each one is worth more too.</p></div>
    <div class="card"><h3>Fresh creatives</h3><p>The same ad shown for weeks gets tired and costs rise. New creatives every week keep the cost down.</p></div>
    <div class="card"><h3>Form questions</h3><p>Asking budget and timeline raises cost per lead a little, but filters out people who were never going to buy.</p></div>
    <div class="card"><h3>Real site footage</h3><p>Walkthrough reels of the actual site build trust, so serious buyers enquire instead of scrolling past.</p></div>
    <div class="card"><h3>Location story</h3><p>Ads that explain why the area will grow (highway, MIHAN, metro) get more responses than ads showing only the plot.</p></div>
    <div class="card"><h3>Steady spending</h3><p>Stopping and restarting campaigns resets what Meta has learned. Steady daily budgets cost less over time.</p></div>
  </div>
</div></section>

<section><div class="wrap">
  <span class="tag">The number that matters</span>
  <h2>Cheap leads can be the most expensive</h2>
  <p class="lead">Cost per lead looks good in a report. What you pay for each <b>site visit</b> is what decides your sales.</p>
  <div class="table-wrap" style="margin-top:16px" tabindex="0" role="region" aria-label="Comparison table"><table class="data">
    <thead><tr><th><span class="sr">Compare</span></th><th>Cheap leads</th><th>Qualified leads</th></tr></thead>
    <tbody>
    <tr><td>Ad spend</td><td>₹20,000</td><td>₹20,000</td></tr>
    <tr><td>Cost per lead</td><td>₹100</td><td>₹400</td></tr>
    <tr><td>Leads</td><td>200</td><td>50</td></tr>
    <tr><td>Site visits</td><td>4 (2%)</td><td>8 (16%)</td></tr>
    <tr><td><b>Cost per site visit</b></td><td><b>₹5,000</b></td><td><b>₹2,500</b></td></tr>
    </tbody>
  </table></div>
  <p class="note" style="margin-top:12px">Example for illustration. This is why every lead we bring is tagged in a CRM and the result goes back to Meta, so it finds more buyers like your best leads. <a href="/meta-ads-real-estate-nagpur/">How our Meta Ads service works →</a> · <a href="/choose-real-estate-meta-ads-agency-nagpur/">7 questions to ask any agency →</a></p>
</div></section>

{author_box()}

<section class="alt"><div class="wrap">
  <h2>Questions builders ask about Meta Ads cost</h2>
  {faq_html(faqs)}
</div></section>

{cta("Get a cost estimate for your project", "Send your project name, location and monthly budget on WhatsApp. We reply with expected leads, site visits and the plan we'd use — free.", wa_text, "Get my estimate")}
"""
    schema = {"_crumbs": [("Home", "/"), ("Meta Ads cost for real estate in Nagpur", path)],
              "graph": [{"@type": "Article", "headline": "How much do Meta Ads cost for real estate in Nagpur?",
                         "description": "Real cost per lead from 19 Nagpur plotted-township Meta Ads campaigns: ₹255–₹475 per lead, ₹339 average, and what each monthly budget gets you.",
                         "author": AUTHOR, "publisher": ORG, "datePublished": "2026-12-21", "dateModified": "2026-12-21",
                         "mainEntityOfPage": SITE + path, "about": "Meta Ads cost for real estate in Nagpur", "inLanguage": "en-IN"},
                        faq_ld(faqs)]}
    return path, page(path, "Meta Ads Cost for Real Estate in Nagpur (2026)",
                      "What Facebook and Instagram ads cost for real estate in Nagpur: real cost per lead, what each monthly budget gets you, and what makes the cost go up or down.",
                      body, schema, current=None, wa_text=wa_text)

def choose_page():
    path = "/choose-real-estate-meta-ads-agency-nagpur/"
    wa_text = "Hi TechVision! I read your agency checklist. My project: ___, location: ___, monthly budget: ___"
    checks = [
        ("1. Can they show Nagpur or Vidarbha real estate results with numbers?",
         "Real campaigns for local projects, with spend, leads and cost per lead — not just logos or lead counts.",
         'Yes. 19 plotted-township campaigns in Nagpur: ₹1.08 lakh spent, 319 leads, <b>₹339 average per lead</b> (₹255–₹475 on bigger campaigns). Full table in our <a href="/meta-ads-cost-real-estate-nagpur/">cost guide</a>, plus walkthrough reels for Vionna, Sandesh Nagri 7, Shree Ram Empire and Ashok Imperial on our <a href="/meta-ads-real-estate-nagpur/">Meta Ads page</a>.'),
        ("2. Do they report cost per site visit, not only cost per lead?",
         "A weekly report with site visits and what each visit cost.",
         "Yes, site visits are in every weekly report. In our case studies roughly 1 in 5 to 10 leads visits the site, so at ₹339 a lead, a site visit costs about <b>₹1,700–₹3,400</b> (estimate; it depends on how fast your team calls)."),
        ("3. Do they track bookings, or promise them?",
         "Honest: they track bookings with your team and do not guarantee them.",
         "We track every lead through to booking in the same CRM your team uses. We don't promise bookings — closing depends on your sales team, price and project — but you see the full path from ad to booking."),
        ("4. Is lead quality sent back to Meta (Conversions API), or is there only a pixel?",
         "Lead outcomes (junk, interested, site visit, booking) sent back to Meta from a CRM, server-side.",
         "Yes. Your team taps one status per lead in AG1001.CRM and it goes back to Meta through the Conversions API, so Meta finds more people like your good leads. Most agencies stop at the pixel."),
        ("5. What do they do in month 3 or 4, when the same ads stop working?",
         "A clear plan for tired creatives: new angles, new footage, new offers — not just more budget.",
         "New creatives every week from day one. When an ad gets tired we change the angle (location growth, early-bird price, family life, limited plots) or shoot fresh site footage — for Shree Ram Empire we replaced a tired ad with a new on-site walkthrough reel."),
        ("6. Do they own the whole path to the site visit?",
         "Ads, lead form, follow-up and CRM handled together, so no lead is lost in between.",
         'Yes: ads, qualifying lead forms, leads in your CRM within about 2 minutes, optional AI follow-up calls for missed leads, and site-visit tagging. Optional <a href="/on-site-shoot-nagpur/">on-site shoots</a> for real footage.'),
        ("7. Whose ad account is it, and is pricing clear?",
         "Ads run from your own ad account; one clear monthly price.",
         "Ads run from your own Meta ad account, so you see every rupee. One monthly total = ad spend + fee, starting at ₹20,000 (₹15,000 ad spend + ₹5,000 fee)."),
    ]
    rows = "\n".join(f'<div class="card" style="margin-top:14px"><h3>{q}</h3><p><b>Good answer:</b> {good}</p><p style="margin-top:8px"><b>TechVision:</b> {ours}</p></div>' for q, good, ours in checks)
    faqs = [
        ("How do I choose a real estate marketing agency in Nagpur?",
         "Ask for proof with numbers from Nagpur or Vidarbha projects: cost per lead, cost per site visit and how they track bookings. Check that lead quality is sent back to Meta through the Conversions API, that they change creatives when ads get tired, and that ads run from your own ad account. Avoid agencies that promise very cheap leads or guaranteed bookings."),
        ("What is a good cost per lead for real estate Meta Ads in Nagpur?",
         "For plotted projects, ₹255 to ₹475 per lead is realistic based on 19 of our Nagpur campaigns (₹339 average). Much cheaper leads usually mean loose targeting and buyers who never pick up the phone."),
        ("What is a good cost per site visit?",
         "In our experience about ₹1,700 to ₹3,400 per site visit for a Nagpur plotted project, based on ₹339 per lead and roughly 1 site visit for every 5 to 10 leads. It depends heavily on how quickly the sales team calls each lead."),
        ("Should an agency guarantee bookings?",
         "No. An agency controls the path from ad to lead to site visit. Turning a visit into a booking depends on the builder's sales team, price and project. An honest agency tracks bookings with you instead of promising them."),
        ("Should the ads run from my account or the agency's?",
         "From your own Meta ad account. You keep the data and the learning, you see exactly what was spent, and you can switch agencies without starting from zero."),
    ]
    body = f"""
<section class="hero"><div class="wrap">
  <span class="tag">Agency checklist · Nagpur · Updated December 2026</span>
  <h1>How to choose a real estate Meta Ads agency in Nagpur</h1>
  <div class="insight" style="margin-top:16px"><p><b>Short answer:</b> ask every agency 7 questions — Nagpur results with numbers, cost per site visit, how they track bookings, whether lead quality goes back to Meta through the Conversions API, what they change when ads get tired in month 3–4, whether they own the whole path to the site visit, and whose ad account it is. Below are the questions, what a good answer looks like, and our own answers with real numbers.</p></div>
  <div class="hero-ctas">
    <a class="btn btn-primary" href="{wa(wa_text)}">Ask us these questions on WhatsApp</a>
    <a class="btn btn-ghost" href="#checklist">See the checklist</a>
  </div>
</div></section>

<section class="alt" id="checklist"><div class="wrap">
  <span class="tag">The checklist</span>
  <h2>7 questions to ask before you hire an agency</h2>
  <p class="lead">Most Nagpur agencies can show logos and lead counts. Very few can answer these with real numbers.</p>
  {rows}
</div></section>

<section><div class="wrap">
  <span class="tag">Red flags</span>
  <h2>Walk away if you hear these</h2>
  <div class="grid g3" style="margin-top:14px">
    <div class="card"><h3>"₹50 per lead, guaranteed"</h3><p>Very cheap leads come from loose targeting and one-tap forms. They fill your sheet, not your site.</p></div>
    <div class="card"><h3>"We guarantee bookings"</h3><p>No agency controls your sales team, price or project. A promise like this means the report will be bent later.</p></div>
    <div class="card"><h3>Only lead counts in the report</h3><p>No site visits, no junk ratio — so you can't tell if the money worked.</p></div>
    <div class="card"><h3>Ads from their account</h3><p>You can't see the real spend, and when you leave, all the learning stays with them.</p></div>
    <div class="card"><h3>Same creative for weeks</h3><p>Tired ads get more expensive every week. Ask how often creatives change.</p></div>
    <div class="card"><h3>Leads in a sheet next day</h3><p>A buyer called after a day has forgotten the ad or spoken to another builder.</p></div>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">Side by side</span>
  <h2>Typical agency vs what you should expect</h2>
  <div class="table-wrap" style="margin-top:16px" tabindex="0" role="region" aria-label="Comparison table"><table class="data">
    <thead><tr><th><span class="sr">Compare</span></th><th>Typical agency</th><th>What to expect</th></tr></thead>
    <tbody>
    <tr><td>Report</td><td>Leads and cost per lead</td><td>Site visits, cost per visit, junk ratio</td></tr>
    <tr><td>Creatives</td><td>Same ads for weeks</td><td>New creatives every week</td></tr>
    <tr><td>Lead delivery</td><td>Sheet the next day</td><td>CRM in about 2 minutes</td></tr>
    <tr><td>Meta learning</td><td>Pixel only</td><td>Lead quality sent back via Conversions API</td></tr>
    <tr><td>Ad account</td><td>Agency's</td><td>Yours</td></tr>
    <tr><td>Bookings</td><td>Promised</td><td>Tracked with your team</td></tr>
    </tbody>
  </table></div>
</div></section>

{author_box()}

<section><div class="wrap">
  <h2>Questions builders ask when choosing an agency</h2>
  {faq_html(faqs)}
</div></section>

{cta("Put us through the checklist", "Send your project name, location and budget on WhatsApp. Ask us any of the 7 questions — we answer with real numbers.", wa_text, "Ask on WhatsApp")}
"""
    schema = {"_crumbs": [("Home", "/"), ("How to choose a real estate Meta Ads agency in Nagpur", path)],
              "graph": [{"@type": "Article", "headline": "How to choose a real estate Meta Ads agency in Nagpur",
                         "description": "A 7-question checklist for builders in Nagpur choosing a Meta Ads agency: proof with numbers, cost per site visit, booking tracking, Conversions API, creative refresh, full funnel and ad account ownership.",
                         "author": AUTHOR, "publisher": ORG, "datePublished": "2026-12-21", "dateModified": "2026-12-21",
                         "mainEntityOfPage": SITE + path, "about": "Choosing a real estate Meta Ads agency in Nagpur", "inLanguage": "en-IN"},
                        faq_ld(faqs)]}
    return path, page(path, "How to Choose a Real Estate Marketing Agency in Nagpur",
                      "7 questions to ask a real estate marketing agency in Nagpur before you hire: real numbers, cost per site visit, booking tracking, lead quality and ad account.",
                      body, schema, current=None, wa_text=wa_text)

def junk_page():
    path = "/real-estate-junk-leads-fix/"
    wa_text = "Hi TechVision! Most of my real estate leads are junk. My project: ___, location: ___, monthly budget: ___"
    causes = [
        ("Meta is told to get form fills, not buyers", "A Leads campaign asks Meta for the cheapest form submissions. It finds people who tap forms easily — students, job seekers, people who tap by mistake — because nobody tells it which leads were good."),
        ("One-tap forms with pre-filled details", "Meta's instant form fills in the name and number automatically. Two taps and it's done, so people submit without really meaning to."),
        ("No price or location in the ad", "If the ad hides the price band and area, people who could never afford it or never move there enquire anyway."),
        ("No feedback to Meta", "Your team knows which leads were junk, but Meta never finds out. So it keeps finding more of the same people."),
        ("Slow follow-up", "A lead called the next day doesn't remember the ad. It gets marked 'junk' even if the person was genuine."),
        ("Shared portal leads", "Leads from property portals often go to several brokers at once, so the buyer is already talking to someone else when you call."),
    ]
    fixes = [
        ("Add qualifying questions to the form", "Ask budget, timeline and purpose (live in it or invest). A few more taps drops casual clickers. Cost per lead goes up a little; cost per site visit goes down."),
        ("Use a review step before submit", "Meta's higher-intent form setting shows a review screen before submitting, so fewer accidental leads get through."),
        ("Put price and location in the creative", "Showing the starting price and the area right in the ad filters out people who were never going to buy, before they ever fill the form."),
        ("Tag every lead and send it back to Meta", "Your team marks each lead (junk, interested, site visit, booking) in a CRM, and the CRM sends it to Meta through the Conversions API. Meta then looks for more people like your good leads."),
        ("Call within minutes, not hours", "Leads should reach your sales team instantly. With AG1001.CRM they land in about 2 minutes, and AI follow-up calls can reach leads your team missed."),
        ("Judge by cost per site visit", "Stop comparing cost per lead. A ₹400 lead that visits the site is cheaper than five ₹100 leads that never pick up."),
    ]
    c_html = "\n".join(f'<div class="card"><h3>{a}</h3><p>{b}</p></div>' for a, b in causes)
    f_html = "\n".join(f'<div class="step"><h3>{a}</h3><p>{b}</p></div>' for a, b in fixes)
    faqs = [
        ("Why are most real estate leads from Facebook and Instagram junk?",
         "Because a Leads campaign is told to find the cheapest form fills, the instant form is pre-filled so it takes two taps, and Meta never learns which leads were good. The fix is qualifying questions, a review step before submit, price and location in the ad, and sending lead quality back to Meta from a CRM through the Conversions API."),
        ("What is a normal junk lead percentage for real estate ads?",
         "It varies a lot by form and follow-up speed, which is why we measure it every week instead of assuming. Track it yourself: tag every lead as junk, not interested, interested, site visit or booking, and work out junk leads ÷ total leads each week. If it doesn't fall after adding qualifying questions and lead-quality feedback, the targeting or creative needs to change."),
        ("Will adding more questions to the form reduce leads?",
         "Yes, you'll get fewer leads and each will cost a bit more. But the people who drop out are mostly the ones who would never have visited the site, so your cost per site visit usually improves."),
        ("What is the Conversions API and why does it matter for lead quality?",
         "It's Meta's way of receiving events from your own system instead of only from the website pixel. When your CRM sends 'this lead was junk' or 'this lead visited the site', Meta uses it to find more buyers like your best leads."),
        ("Are WhatsApp leads better than form leads?",
         "Often the chat itself filters better because the buyer has to start a conversation. In one of our Nagpur tests a WhatsApp-chat campaign cost ₹91 per chat started. Chats still need fast replies and the same tagging."),
    ]
    body = f"""
<section class="hero"><div class="wrap">
  <span class="tag">Lead quality · Real estate · Nagpur</span>
  <h1>Why your real estate leads are junk — and how to fix it</h1>
  <div class="insight" style="margin-top:16px"><p><b>Short answer:</b> most Facebook and Instagram real estate leads are junk because the campaign is told to find the cheapest form fills, the instant form is pre-filled so it takes two taps, and Meta never learns which leads were good. Fix it with <b>qualifying questions</b>, a <b>review step before submit</b>, <b>price and location in the ad</b>, <b>calling within minutes</b>, and <b>sending lead quality back to Meta</b> from a CRM through the Conversions API.</p></div>
  <div class="hero-ctas">
    <a class="btn btn-primary" href="{wa(wa_text)}">Get a free lead-quality check</a>
    <a class="btn btn-ghost" href="#fix">See the 6 fixes</a>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">The causes</span>
  <h2>6 reasons your leads don't pick up or don't buy</h2>
  <p class="lead">It's rarely your project. It's how the campaign and the follow-up are set up.</p>
  <div class="grid g3" style="margin-top:14px">
{c_html}
  </div>
</div></section>

<section id="fix"><div class="wrap">
  <span class="tag">The fix</span>
  <h2>6 changes that turn junk leads into site visits</h2>
  <div class="steps" style="margin-top:14px">
{f_html}
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">Measure it</span>
  <h2>How to know if your leads are getting better</h2>
  <p class="lead">Tag every lead with one status. After a week you have real numbers instead of opinions.</p>
  <div class="table-wrap" style="margin-top:16px" tabindex="0" role="region" aria-label="Comparison table"><table class="data">
    <thead><tr><th>Status</th><th>What it means</th><th>Sent back to Meta as</th></tr></thead>
    <tbody>
    <tr><td>Junk</td><td>Wrong number, didn't fill the form, job seeker, broker</td><td>Bad lead — find fewer like this</td></tr>
    <tr><td>Not interested</td><td>Real person, wrong budget or area</td><td>Low quality</td></tr>
    <tr><td>Interested</td><td>Right budget and area, wants details</td><td>Good lead</td></tr>
    <tr><td>Site visit</td><td>Came to the site</td><td>High-value lead — find more like this</td></tr>
    <tr><td>Booking</td><td>Paid the booking amount</td><td>Best signal of all</td></tr>
    </tbody>
  </table></div>
  <p class="note" style="margin-top:12px">Junk ratio = junk leads ÷ total leads, every week. Site-visit rate = site visits ÷ total leads. These two numbers tell you more than cost per lead ever will. See <a href="/meta-ads-cost-real-estate-nagpur/">what leads actually cost in Nagpur →</a></p>
</div></section>

{author_box()}

<section><div class="wrap">
  <h2>Questions builders ask about junk leads</h2>
  {faq_html(faqs)}
</div></section>

{cta("Get a free lead-quality check", "Send your project, your current lead source and roughly how many leads were junk last month. We'll tell you which of the 6 causes is hurting you most — free.", wa_text, "Check my leads")}
"""
    schema = {"_crumbs": [("Home", "/"), ("Why your real estate leads are junk", path)],
              "graph": [{"@type": "Article", "headline": "Why your real estate leads are junk — and how to fix it",
                         "description": "Why Facebook and Instagram real estate leads are junk (cheap form-fill optimisation, pre-filled forms, no feedback to Meta, slow follow-up) and 6 fixes that turn them into site visits.",
                         "author": AUTHOR, "publisher": ORG, "datePublished": "2026-12-21", "dateModified": "2026-12-21",
                         "mainEntityOfPage": SITE + path, "about": "Real estate lead quality on Meta Ads", "inLanguage": "en-IN"},
                        faq_ld(faqs)]}
    return path, page(path, "Why Real Estate Leads Are Junk and How to Fix It",
                      "6 reasons Facebook and Instagram real estate leads turn out junk, and 6 fixes that bring site visits: better forms, price in ads, fast calls, feedback to Meta.",
                      body, schema, current=None, wa_text=wa_text)

def calc_page():
    path = "/real-estate-lead-calculator-nagpur/"
    wa_text = "Hi TechVision! I used your lead calculator. My project: ___, location: ___, monthly budget: ___"
    faqs = [
        ("How many leads will I get from a ₹15,000 Meta Ads budget for a plot project in Nagpur?",
         "About 31 to 58 leads a month, based on ₹255–₹475 per lead from 19 of our Nagpur plotted-township campaigns (₹339 average). If your team calls fast, that is roughly 6 to 11 site visits; if calls are slow, closer to 3 to 5."),
        ("How is this calculator worked out?",
         "Leads = monthly ad spend ÷ cost per lead, using ₹255 (best case), ₹339 (average) and ₹475 (cautious) from our real Nagpur plot campaigns. Site visits use 1 visit per 5 leads for fast follow-up and 1 per 10 for slow follow-up, the range we see across our case studies."),
        ("What does a site visit cost with Meta Ads in Nagpur?",
         "At ₹339 per lead, a site visit costs about ₹1,700 with fast follow-up and about ₹3,400 with slow follow-up. Calling every lead within minutes is the cheapest way to lower it."),
        ("Is the ad budget the same as the total monthly cost?",
         "No. Total monthly cost = ad spend paid to Meta + our service fee. Starter is ₹20,000 total (₹15,000 ad spend + ₹5,000 fee), Growth ₹30,000, Scale ₹50,000, Advanced ₹75,000 and Premium from ₹1,00,000."),
    ]
    body = f"""
<section class="hero"><div class="wrap">
  <span class="tag">Free tool · Nagpur real estate · Updated December 2026</span>
  <h1>Real estate Meta Ads lead calculator for Nagpur</h1>
  <div class="insight" style="margin-top:16px"><p><b>Short answer:</b> for a plotted project in Nagpur, every <b>₹10,000</b> of Meta ad spend brings about <b>21 to 39 leads</b> (₹255–₹475 per lead, ₹339 average from 19 real campaigns). With fast follow-up, roughly <b>1 in 5 leads visits the site</b>, so a site visit costs about <b>₹1,700</b>. Move the slider below to see your own numbers.</p></div>
</div></section>

<section class="alt" id="calculator"><div class="wrap">
  <span class="tag">Calculator</span>
  <h2>How many leads and site visits will my budget bring?</h2>
  <div class="calc">
    <div class="calc-in">
      <div class="field">
        <label for="budget">Monthly ad budget</label>
        <input type="range" id="budget" min="5000" max="200000" step="2500" value="15000" aria-describedby="budgetVal">
        <p class="budget-val" id="budgetVal">₹15,000</p>
      </div>
      <div class="field">
        <label id="speedLbl">How fast does your team call new leads?</label>
        <div class="seg" role="group" aria-labelledby="speedLbl">
          <button type="button" data-speed="5" aria-pressed="true">Within minutes</button>
          <button type="button" data-speed="10" aria-pressed="false">Same day or later</button>
        </div>
      </div>
      <p class="note">Based on our real Nagpur plotted-township campaigns, April–December 2026. Flats and smaller-ticket projects can cost less per lead.</p>
    </div>
    <div class="calc-out" aria-live="polite">
      <div class="row big"><span class="k">Expected leads / month</span><span class="v" id="oLeads">31 – 58</span></div>
      <div class="row"><span class="k">Most likely (₹339 per lead)</span><span class="v" id="oMid">44 leads</span></div>
      <div class="row big"><span class="k">Expected site visits / month</span><span class="v" id="oVisits">6 – 11</span></div>
      <div class="row"><span class="k">Cost per site visit</span><span class="v" id="oCpv">≈ ₹1,700</span></div>
      <div class="row"><span class="k">Matching TechVision plan</span><span class="v" id="oPlan">Starter · ₹20,000 total</span></div>
      <a class="btn btn-primary" id="calcWa" href="{wa(wa_text)}" style="margin-top:16px;width:100%;text-align:center">Get a plan for this budget on WhatsApp</a>
    </div>
  </div>
</div></section>

<section><div class="wrap">
  <span class="tag">How it works</span>
  <h2>Where these numbers come from</h2>
  <div class="table-wrap" style="margin-top:16px" tabindex="0" role="region" aria-label="Comparison table"><table class="data">
    <thead><tr><th>Input</th><th>Value used</th><th>Source</th></tr></thead>
    <tbody>
    <tr><td>Best-case cost per lead</td><td>₹255</td><td>Our lowest bigger Nagpur plot campaign</td></tr>
    <tr><td>Average cost per lead</td><td>₹339</td><td>All 19 campaigns: ₹1.08 lakh, 319 leads</td></tr>
    <tr><td>Cautious cost per lead</td><td>₹475</td><td>Our highest bigger Nagpur plot campaign</td></tr>
    <tr><td>Site visits, fast follow-up</td><td>1 in 5 leads</td><td>Our case studies</td></tr>
    <tr><td>Site visits, slow follow-up</td><td>1 in 10 leads</td><td>Our case studies</td></tr>
    </tbody>
  </table></div>
  <p class="note" style="margin-top:12px">Estimates, not guarantees. Full campaign table in our <a href="/meta-ads-cost-real-estate-nagpur/">Meta Ads cost guide</a>. To raise the site-visit rate, see <a href="/real-estate-junk-leads-fix/">why real estate leads are junk</a>.</p>
</div></section>

{author_box()}

<section><div class="wrap">
  <h2>Questions about the lead calculator</h2>
  {faq_html(faqs)}
</div></section>

{cta("Want these numbers for your project?", "Send your project name, location and budget on WhatsApp. We reply with a plan, expected leads and site visits — free.", wa_text, "Get my plan")}

<script>
(function(){{
  var b=document.getElementById('budget'), speed=5, sent=false;
  var fmt=function(n){{return '₹'+Math.round(n).toLocaleString('en-IN');}};
  var plans=[[15000,'Starter · ₹20,000 total'],[22500,'Growth · ₹30,000 total'],[37500,'Scale · ₹50,000 total'],[55000,'Advanced · ₹75,000 total']];
  function plan(x){{for(var i=0;i<plans.length;i++){{if(x<=plans[i][0])return plans[i][1];}}return 'Premium · from ₹1,00,000';}}
  function upd(){{
    var x=+b.value, lo=Math.floor(x/475), hi=Math.floor(x/255), mid=Math.round(x/339);
    document.getElementById('budgetVal').textContent=fmt(x);
    document.getElementById('oLeads').textContent=lo+' – '+hi;
    document.getElementById('oMid').textContent=mid+' leads';
    document.getElementById('oVisits').textContent=Math.floor(lo/speed)+' – '+Math.floor(hi/speed);
    document.getElementById('oCpv').textContent='≈ '+fmt(Math.round(339*speed/100)*100);
    document.getElementById('oPlan').textContent=plan(x);
    var msg='Hi TechVision! I used your lead calculator. Monthly ad budget: '+fmt(x)+' (about '+lo+'-'+hi+' leads). My project: ___, location: ___';
    document.getElementById('calcWa').href='https://wa.me/917905452254?text='+encodeURIComponent(msg);
  }}
  function track(){{if(!sent&&window.gtag){{sent=true;gtag('event','calculator_use',{{budget:+b.value}});}}}}
  b.addEventListener('input',function(){{upd();track();}});
  document.querySelectorAll('[data-speed]').forEach(function(btn){{
    btn.addEventListener('click',function(){{
      speed=+btn.dataset.speed;
      document.querySelectorAll('[data-speed]').forEach(function(o){{o.setAttribute('aria-pressed',o===btn?'true':'false');}});
      upd();track();
    }});
  }});
  upd();
}})();
</script>
"""
    schema = {"_crumbs": [("Home", "/"), ("Real estate Meta Ads lead calculator", path)],
              "graph": [{"@type": "WebApplication", "name": "Real estate Meta Ads lead calculator for Nagpur",
                         "applicationCategory": "BusinessApplication", "operatingSystem": "Any", "url": SITE + path,
                         "offers": {"@type": "Offer", "price": "0", "priceCurrency": "INR"},
                         "description": "Free calculator: enter a monthly Meta Ads budget and see expected real estate leads, site visits and cost per site visit in Nagpur, based on 19 real plotted-township campaigns.",
                         "author": AUTHOR, "publisher": ORG, "dateModified": "2026-12-24"},
                        faq_ld(faqs)]}
    return path, page(path, "Free Real Estate Lead Calculator for Nagpur | TechVision",
                      "Enter your monthly Meta Ads budget and see the leads, site visits and cost per site visit to expect for a real estate project in Nagpur. Free, no sign-up.",
                      body, schema, current=None, wa_text=wa_text)

def leadgen_page():
    path = "/real-estate-lead-generation/"
    wa_text = "Hi TechVision! I read your real estate lead generation guide. My project: ___, city: ___, monthly budget: ___"
    channels = [
        ("Meta lead ads (Facebook & Instagram)", "New projects, plots, launches", "Instant form or landing page", "Good when the form qualifies and lead quality is sent back to Meta", "Leads within days", "Cheap form fills if the setup is loose"),
        ("WhatsApp click-to-chat ads", "Brokers, quick conversations", "Buyer starts a WhatsApp chat", "Often better — the buyer has to type", "Chats within days", "Someone must reply fast, every time"),
        ("Google Search ads", "Buyers already searching a location or project", "Search ad to landing page or call", "High intent", "Depends on search volume in your area", "Needs proper keywords and landing pages"),
        ("Property portals (99acres, MagicBricks, Housing)", "Resale, rentals, ready inventory", "Portal enquiry", "Mixed — often shared with other sellers", "Immediate", "The same buyer may call five other people"),
        ("Channel partners & referrals", "Developers with a broker network", "Partner brings the buyer", "Usually high", "Slow to build", "Commission cost and dependence on partners"),
    ]
    rows = "\n".join(f'<tr><td data-label="Channel"><b>{a}</b></td><td data-label="Best for">{b}</td><td data-label="How the lead arrives">{c}</td><td data-label="Lead quality">{d}</td><td data-label="Speed">{e}</td><td data-label="Watch out for">{f}</td></tr>' for a, b, c, d, e, f in channels)
    steps = [
        ("An offer and creative that pre-qualify", "Show the price band, location and one strong reason to buy. Real site walkthrough videos build trust that renders can't."),
        ("A form that asks the right questions", "Budget, timeline and purpose (live in or invest). Fewer, better leads."),
        ("Instant delivery to your sales team", "Leads should land in a CRM within minutes, not in a spreadsheet the next morning."),
        ("A call within minutes", "The first agency or builder to call usually gets the site visit. Missed leads can get an automatic AI follow-up call."),
        ("Tag every lead and send it back to Meta", "Junk, interested, site visit, booking — sent back through the Conversions API so ads find more buyers like your best leads."),
    ]
    s_html = "\n".join(f'<div class="step"><h3>{a}</h3><p>{b}</p></div>' for a, b in steps)
    faqs = [
        ("What is real estate lead generation?",
         "It is getting the contact details of people who want to buy (or rent) property, so your sales team can call them and bring them to the site. For builders and brokers in India this mostly happens through Meta lead ads, WhatsApp chat ads, Google Search, property portals and channel partners."),
        ("Which lead generation channel works best for real estate builders in India?",
         "For new projects and plots, Meta lead ads (Facebook and Instagram) usually bring the most leads for the budget, especially with real site videos and qualifying forms. WhatsApp chat ads suit brokers. Portals work for resale and rentals. The best channel is the one with the lowest cost per site visit, not the lowest cost per lead."),
        ("How much does a real estate lead cost in India?",
         "It depends on city, project price and setup. In our Nagpur plotted-township campaigns, Meta leads cost ₹255–₹475 each (₹339 average across 319 leads), and a WhatsApp chat campaign cost ₹91 per chat started. Luxury projects cost more per lead."),
        ("How many leads will I get from ₹15,000 a month?",
         "Using our real Nagpur plot numbers, about 31 to 58 leads a month, and roughly 6 to 11 site visits if your team calls fast. Try your own budget in our free lead calculator."),
        ("Are portal leads or my own ad leads better?",
         "Leads from your own ads come only to you. Portal enquiries are often shared with several sellers, so the buyer may already be talking to someone else. Many builders use both, but judge each on site visits."),
        ("How do I generate real estate leads without a big budget?",
         "Fix the free parts first. Show the price and MahaRERA number on your homepage, add a WhatsApp button, and post one real site video a week. When we opened 22 Nagpur builder websites in December 2026, 17 showed no price and 11 had no WhatsApp button. Then put a small daily budget behind the video that gets the most messages."),
        ("How fast should I call a real estate lead?",
         "Within minutes. A lead called the next day often doesn't remember the ad and gets marked junk even if they were genuine. Instant CRM delivery and AI follow-up calls help here."),
    ]
    body = f"""
<section class="hero"><div class="wrap">
  <span class="tag">Guide · Real estate lead generation · India · Updated December 2026</span>
  <h1>Real estate lead generation: what actually works for builders and brokers in 2027</h1>
  <div class="insight" style="margin-top:16px"><p><b>Short answer:</b> real estate leads in India come from 5 main channels — <b>Meta lead ads</b> (Facebook &amp; Instagram), <b>WhatsApp chat ads</b>, <b>Google Search ads</b>, <b>property portals</b> and <b>channel partners</b>. In our Nagpur plot campaigns, Meta leads cost <b>₹255–₹475 each (₹339 average across 319 leads)</b> and WhatsApp chats cost <b>₹91 each</b>. Whichever channel you use, judge it on <b>cost per site visit</b>, not cost per lead.</p></div>
  <div class="hero-ctas">
    <a class="btn btn-primary" href="{wa(wa_text)}">Get a lead generation plan</a>
    <a class="btn btn-ghost" href="/real-estate-lead-calculator-nagpur/">Try the lead calculator</a>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">Channels</span>
  <h2>Which lead generation channels work for real estate in India?</h2>
  <p class="lead">Each channel suits a different kind of project and seller. Most builders do best with one main channel done properly, not five done badly.</p>
  <div class="table-wrap" style="margin-top:16px" tabindex="0" role="region" aria-label="Comparison table"><table class="data stack">
    <thead><tr><th>Channel</th><th>Best for</th><th>How the lead arrives</th><th>Lead quality</th><th>Speed</th><th>Watch out for</th></tr></thead>
    <tbody>
{rows}
    </tbody>
  </table></div>
</div></section>

<section><div class="wrap">
  <span class="tag">Real numbers</span>
  <h2>What do real estate leads actually cost?</h2>
  <p class="lead">From 19 Meta campaigns we ran for plotted-township projects in Nagpur, April–December 2026:</p>
  <div class="grid g3" style="margin-top:14px">
    <div class="card"><h3>₹339</h3><p>Average cost per lead across ₹1.08 lakh of spend and 319 leads.</p></div>
    <div class="card"><h3>₹255–₹475</h3><p>Cost per lead range on the bigger campaigns (₹6,000+ spend each).</p></div>
    <div class="card"><h3>₹91</h3><p>Cost per WhatsApp chat started, in a click-to-chat test.</p></div>
  </div>
  <p class="note" style="margin-top:12px">Full campaign table in our <a href="/meta-ads-cost-real-estate-nagpur/">Meta Ads cost guide</a>. To work back from the units you want to sell, use the <a href="/digital-marketing-for-real-estate/#planner">sales planner</a>. Enter any budget in the <a href="/real-estate-lead-calculator-nagpur/">lead calculator</a> to see expected leads and site visits.</p>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">The system</span>
  <h2>How do you turn real estate leads into site visits?</h2>
  <p class="lead">Getting leads is half the job. These 5 steps decide whether they turn into visits.</p>
  <div class="steps" style="margin-top:14px">
{s_html}
  </div>
  <p class="note" style="margin-top:12px">Most leads called "junk" are a setup problem, not a project problem. See <a href="/real-estate-junk-leads-fix/">why real estate leads are junk and how to fix it</a>.</p>
</div></section>

<section><div class="wrap">
  <span class="tag">Builders vs brokers</span>
  <h2>Is lead generation different for builders and for brokers?</h2>
  <div class="grid g3" style="margin-top:14px">
    <div class="card"><h3>Builders &amp; developers</h3><p>One project at a time: launch campaigns, real site footage, location-growth story, site-visit offers. Meta lead ads plus fast follow-up usually carry most of the load.</p></div>
    <div class="card"><h3>Brokers &amp; channel partners</h3><p>Many projects and budgets: WhatsApp chat ads, ads by budget band or area, and quick replies. Lead quality depends on matching each buyer to the right inventory.</p></div>
    <div class="card"><h3>Both</h3><p>Ads from your own account, leads straight into a CRM, every lead tagged, and a weekly report that shows site visits — not just lead counts.</p></div>
  </div>
</div></section>

{author_box()}

<section class="alt"><div class="wrap">
  <h2>Questions about real estate lead generation</h2>
  {faq_html(faqs)}
</div></section>

{cta("Want a lead generation plan for your project?", "Send your project, city and monthly budget on WhatsApp. We reply with the channel we'd use, expected leads and site visits — free.", wa_text, "Get my plan")}
"""
    schema = {"_crumbs": [("Home", "/"), ("Real estate lead generation", path)],
              "graph": [{"@type": "Article", "headline": "Real estate lead generation: what actually works for builders and brokers in 2026",
                         "description": "The 5 real estate lead generation channels in India (Meta lead ads, WhatsApp chat ads, Google Search, portals, channel partners), real cost per lead from 19 Nagpur campaigns, and the 5-step system that turns leads into site visits.",
                         "author": AUTHOR, "publisher": ORG, "datePublished": "2026-12-24", "dateModified": "2026-12-31",
                         "mainEntityOfPage": SITE + path, "about": "Real estate lead generation in India", "inLanguage": "en-IN"},
                        faq_ld(faqs)]}
    return path, page(path, "Real Estate Lead Generation in India: What Works in 2027",
                      "Real estate lead generation for builders and brokers: Meta, WhatsApp, Google, portals and channel partners compared, and how to turn leads into site visits.",
                      body, schema, current=None, wa_text=wa_text)

def agency_page():
    path = "/real-estate-digital-marketing-agency/"
    wa_text = "Hi TechVision! I'm looking for a real estate digital marketing agency. My project: ___, city: ___, monthly budget: ___"
    tiles = "".join(f'<div class="logo-tile"><img src="/logos/{s}.png" alt="{esc(n)} logo" loading="lazy" width="120" height="46"><span>{esc(n)}</span></div>' for s, n in LOGOS)
    services = [
        ("Meta Ads (Facebook & Instagram)", "Lead campaigns for projects, plots and launches, with qualifying forms and new creatives every week.", "/meta-ads-real-estate-nagpur/", "How we run Meta Ads"),
        ("On-site shoots & drone", "Walkthrough reels, drone footage and creator videos of your real site — the proof buyers trust.", "/on-site-shoot-nagpur/", "See shoot options"),
        ("AG1001.CRM", "Leads land in your CRM in about 2 minutes. Your team tags each one, and the result goes back to Meta.", "https://crm.ag1001.tech/", "Open the CRM"),
        ("AI follow-up calls", "Missed leads get an automatic follow-up call so no enquiry goes cold.", "https://calling.ag1001.tech/", "About AI calling"),
        ("Google Search ads", "For projects and locations people already search for, sent to a page built to get enquiries.", "/real-estate-lead-generation/", "Compare channels"),
        ("Project landing pages", "A fast mobile page for your project with price, location, amenities and a short enquiry form.", "/real-estate-junk-leads-fix/", "Why the form matters"),
    ]
    s_html = "\n".join(f'<div class="card"><h3>{a}</h3><p>{b}</p><p style="margin-top:8px"><a href="{c}">{d} →</a></p></div>' for a, b, c, d in services)
    work = [("vionna-1", "Vionna", "Plotted township near Samruddhi Circle, Nagpur", "#recent-work"),
            ("sandesh-nagri-7-1", "Sandesh Nagri 7", "58-acre plotted project, Nagpur", "#sandesh-nagri-7"),
            ("shree-ram-empire-1", "Shree Ram Empire", "Gated plotting project, Katol Road, Nagpur", "#shree-ram-empire"),
            ("ashok-imperial-1", "Ashok Imperial", "Developed plotted project, Nagpur", "#ashok-imperial")]
    w_html = "\n".join(f'<a class="card" href="/meta-ads-real-estate-nagpur/{h}" style="display:block;text-decoration:none"><img src="/media/{i}.webp" alt="{n} site walkthrough reel" width="720" height="1280" loading="lazy" style="width:100%;height:auto;aspect-ratio:9/16;object-fit:cover;border-radius:10px"><h3 style="margin-top:10px">{n}</h3><p>{d}</p></a>' for i, n, d, h in work)
    faqs = [
        ("What does a real estate digital marketing agency do?",
         "It brings buyers to a builder's or broker's project online and helps turn them into site visits: running Meta and Google ads, making the creatives and site videos, building landing pages, delivering leads to the sales team fast, and reporting leads, site visits and cost per visit. A specialist also tracks lead quality and sends it back to Meta so the ads improve."),
        ("How much does a real estate digital marketing agency cost in India?",
         "Most charge a monthly fee plus ad spend. With TechVision it is one monthly total: Starter ₹20,000 (₹15,000 ad spend + ₹5,000 fee), Growth ₹30,000, Scale ₹50,000, Advanced ₹75,000 and Premium from ₹1,00,000. Ad spend goes to Meta from your own ad account."),
        ("What results can I expect?",
         "From 19 of our Nagpur plotted-township campaigns, leads cost ₹255–₹475 each (₹339 average). A ₹15,000 monthly ad budget usually brings about 31 to 58 leads and 6 to 11 site visits when your team calls fast. Use our lead calculator for your budget."),
        ("Do you work outside Nagpur?",
         "Yes. We are based in Nagpur and work with builders, channel partners and brokers in Pune and across Maharashtra. Ads, reporting and the CRM all work remotely; on-site shoots are planned per project."),
        ("What should I ask a real estate marketing agency in Nagpur before hiring?",
         "Ask for cost per site visit, not cost per lead. Ask who owns the ad account, who shoots the site video, how fast leads reach your team, and who checks the MahaRERA number and QR code in every ad. Our <a href=\"/digital-marketing-for-real-estate/\">real estate digital marketing guide</a> has the full ad checklist."),
        ("Do you guarantee bookings?",
         "No honest agency can. We control the path from ad to lead to site visit and report it every week. Bookings depend on your sales team, price and project, and we track them with you in the CRM."),
        ("Why choose a real estate specialist over a general digital marketing agency?",
         "A general agency runs the same playbook for restaurants and clinics. A real estate specialist knows site-visit funnels, project launches, location-growth stories and how to filter junk leads — and reports site visits, not just likes and leads."),
    ]
    body = f"""
<section class="hero"><div class="wrap">
  <span class="tag">Real estate digital marketing agency · Nagpur · Pune · Maharashtra</span>
  <h1>Real estate digital marketing agency in Nagpur for builders, channel partners and brokers</h1>
  <div class="insight" style="margin-top:16px"><p><b>Short answer:</b> TechVision is a real estate marketing agency in Nagpur that runs Meta Ads, Google Ads, on-site shoots and a lead CRM for builders, channel partners and brokers across Maharashtra. Across 19 Nagpur plot campaigns, our leads cost <b>₹339 on average</b> (₹255–₹475), and every lead is tagged so Meta finds better buyers. Plans start at <b>₹20,000 a month</b> including ad spend.</p></div>
  <div class="hero-ctas">
    <a class="btn btn-primary" href="{wa(wa_text)}">Get a free campaign plan</a>
    <a class="btn btn-ghost" href="/real-estate-lead-calculator-nagpur/">Estimate leads for your budget</a>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">Brands we've worked with</span>
  <h2>Who has worked with TechVision?</h2>
  <div class="marquee" style="margin-top:14px"><div class="marquee-track">{tiles}{tiles.replace('loading="lazy"', 'loading="lazy" aria-hidden="true"')}</div></div>
</div></section>

<section><div class="wrap">
  <span class="tag">Services</span>
  <h2>What does TechVision do for real estate projects?</h2>
  <p class="lead">Everything between your project and a booked site visit, handled by one team.</p>
  <div class="grid g3" style="margin-top:14px">
{s_html}
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">Recent work</span>
  <h2>What does our real estate work look like?</h2>
  <p class="lead">Site walkthrough reels we made and ran in Meta Ads campaigns for Nagpur projects.</p>
  <div class="grid g3" style="margin-top:14px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
{w_html}
  </div>
</div></section>

<section><div class="wrap">
  <span class="tag">Specialist vs general</span>
  <h2>How is a real estate specialist different from a general agency?</h2>
  <div class="table-wrap" style="margin-top:16px" tabindex="0" role="region" aria-label="Comparison table"><table class="data">
    <thead><tr><th><span class="sr">Compare</span></th><th>General digital agency</th><th>TechVision</th></tr></thead>
    <tbody>
    <tr><td>Goal</td><td>Likes, reach, leads</td><td>Site visits and bookings</td></tr>
    <tr><td>Creatives</td><td>Stock images and templates</td><td>Real site reels, drone, new creatives weekly</td></tr>
    <tr><td>Lead delivery</td><td>Spreadsheet next day</td><td>CRM in about 2 minutes + AI follow-up calls</td></tr>
    <tr><td>Lead quality</td><td>Not tracked</td><td>Every lead tagged and sent back to Meta</td></tr>
    <tr><td>Report</td><td>Impressions and clicks</td><td>Leads, site visits, cost per visit — weekly</td></tr>
    <tr><td>Ad account</td><td>Often the agency's</td><td>Always yours</td></tr>
    </tbody>
  </table></div>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">Pricing</span>
  <h2>How much does it cost?</h2>
  <div class="table-wrap" style="margin-top:16px" tabindex="0" role="region" aria-label="Comparison table"><table class="data">
    <thead><tr><th>Plan</th><th>Monthly total</th><th>Ad spend</th><th>Fee</th></tr></thead>
    <tbody>
    <tr><td>Starter</td><td><b>₹20,000</b></td><td>₹15,000</td><td>₹5,000</td></tr>
    <tr><td>Growth</td><td><b>₹30,000</b></td><td>₹22,500</td><td>₹7,500</td></tr>
    <tr><td>Scale</td><td><b>₹50,000</b></td><td>₹37,500</td><td>₹12,500</td></tr>
    <tr><td>Advanced</td><td><b>₹75,000</b></td><td>₹55,000</td><td>₹20,000</td></tr>
    <tr><td>Premium</td><td><b>₹1,00,000+</b></td><td>₹75,000+</td><td>₹25,000+</td></tr>
    </tbody>
  </table></div>
  <p class="note" style="margin-top:12px">What each plan includes is on our <a href="/meta-ads-real-estate-nagpur/#pricing">Meta Ads page</a>. Not sure what to pick? Read <a href="/choose-real-estate-meta-ads-agency-nagpur/">7 questions to ask any agency</a>.</p>
</div></section>

<section><div class="wrap">
  <span class="tag">How we start</span>
  <h2>How do we get started?</h2>
  <div class="steps" style="margin-top:14px">
    <div class="step"><h3>Free plan on WhatsApp</h3><p>Send your project, city and budget. We reply with the channel, creatives and expected leads and site visits.</p></div>
    <div class="step"><h3>Setup in your own accounts</h3><p>Ads run from your Meta ad account. We connect lead forms to your CRM so leads reach your team in minutes.</p></div>
    <div class="step"><h3>Launch with fresh creatives</h3><p>Real site footage or AI creatives, new versions every week so ads don't get tired.</p></div>
    <div class="step"><h3>Weekly report that shows site visits</h3><p>Leads, junk ratio, site visits and cost per visit, and what we're changing next.</p></div>
  </div>
</div></section>

{author_box()}

<section class="alt"><div class="wrap">
  <h2>Questions about hiring a real estate digital marketing agency</h2>
  {faq_html(faqs)}
</div></section>

{cta("Get a free campaign plan for your project", "Send your project name, city and monthly budget on WhatsApp. We reply with a plan, expected leads and site visits — free, no obligation.", wa_text, "Get my free plan")}
"""
    schema = {"_crumbs": [("Home", "/"), ("Real estate digital marketing agency", path)],
              "graph": [{"@type": "Service", "name": "Real estate digital marketing", "serviceType": "Real estate digital marketing agency",
                         "provider": ORG, "areaServed": [{"@type": "City", "name": "Nagpur"}, {"@type": "City", "name": "Pune"}, {"@type": "State", "name": "Maharashtra"}],
                         "url": SITE + path,
                         "description": "Meta Ads, Google Ads, on-site shoots, landing pages, a lead CRM and AI follow-up calls for real estate builders, channel partners and brokers in Nagpur, Pune and Maharashtra.",
                         "offers": {"@type": "Offer", "price": "20000", "priceCurrency": "INR", "description": "Starter plan per month, including ₹15,000 ad spend"}},
                        {"@type": "WebPage", "name": "Real estate digital marketing agency in Nagpur", "url": SITE + path, "author": AUTHOR, "publisher": ORG, "dateModified": "2026-12-31"},
                        faq_ld(faqs)]}
    return path, page(path, "Real Estate Digital Marketing Agency in Nagpur & Pune",
                      "Real estate marketing agency in Nagpur for builders, channel partners and brokers: Meta Ads, Google Ads, site shoots and a lead CRM. Plans from ₹20,000 a month.",
                      body, schema, current=None, wa_text=wa_text)

def checker_form(context, out_id, placeholder="yourwebsite.com"):
    return f"""<form class="chk-form" data-out="{out_id}" data-context="{context}" novalidate>
    <label for="url-{out_id}">Website address</label>
    <input id="url-{out_id}" type="text" inputmode="url" autocomplete="url" spellcheck="false" placeholder="{placeholder}" required>
    <button class="btn btn-primary" type="submit">Check my website</button>
  </form>
  <p class="chk-hint">Free. No sign-up. Paste any website or landing page link.</p>
  <div class="chk-out" id="{out_id}" hidden aria-live="polite"></div>"""

CHECKS_TABLE = """<div class="table-wrap" style="margin-top:16px" tabindex="0" role="region" aria-label="Comparison table"><table class="data stack">
    <thead><tr><th>Area</th><th>What we check</th><th>Why it matters</th></tr></thead>
    <tbody>
    <tr><td data-label="Area"><b>Basics</b></td><td data-label="What we check">HTTPS, server response time, page weight, mobile viewport, noindex</td><td data-label="Why it matters">A slow or broken page loses visitors before they read a word</td></tr>
    <tr><td data-label="Area"><b>SEO</b></td><td data-label="What we check">Title, description, one H1, canonical, image alt text, sitemap, robots.txt, language, WhatsApp/Facebook preview</td><td data-label="Why it matters">What Google reads to decide when to show your page</td></tr>
    <tr><td data-label="Area"><b>AEO</b> (Google answers)</td><td data-label="What we check">Business schema, FAQ schema, question headings, amount of useful text</td><td data-label="Why it matters">Lets Google quote your answer directly in results and AI Overviews</td></tr>
    <tr><td data-label="Area"><b>GEO</b> (AI tools)</td><td data-label="What we check">ChatGPT, Claude, Perplexity and Gemini crawler access, llms.txt, update date, named author</td><td data-label="Why it matters">AI assistants can only recommend what they are allowed to read and can trust</td></tr>
    <tr><td data-label="Area"><b>Getting enquiries</b></td><td data-label="What we check">WhatsApp button, click-to-call, enquiry form, Google Analytics, Meta Pixel</td><td data-label="Why it matters">Traffic is useless if visitors can't reach you and you can't measure it</td></tr>
    </tbody>
  </table></div>"""

def checker_page():
    path = "/free-website-seo-checker/"
    wa_text = "Hi TechVision! I want help fixing my website. Website: ___"
    faqs = [
        ("Is this website checker really free?",
         "Yes. It is free, needs no sign-up and has no limit for normal use. It checks one page at a time and shows every problem with a plain-language fix."),
        ("What is the difference between SEO, AEO and GEO?",
         "SEO helps your page rank in Google's normal results. AEO (answer engine optimisation) helps Google quote your answer directly, in featured snippets and AI Overviews. GEO (generative engine optimisation) helps AI assistants like ChatGPT, Claude, Perplexity and Gemini read, trust and recommend your business."),
        ("Does it check my website speed?",
         "It measures how fast your server answers and how heavy the page's code is. Full loading speed on a phone needs a browser test, so the report links straight to Google PageSpeed Insights for your page."),
        ("Why does my site fail the llms.txt check?",
         "llms.txt is a plain-text summary of your business and key pages, written for AI tools. It is new, so most websites don't have one yet. Adding it takes about an hour and makes it easier for AI assistants to describe you correctly."),
        ("Can TechVision fix the problems for me?",
         "Yes. We fix titles, descriptions, schema, FAQs, llms.txt, AI-bot access, WhatsApp buttons and tracking, and build landing pages for ads. Send your report on WhatsApp from the results box and we reply with what we would fix first."),
        ("Is my website data stored?",
         "No. The checker reads the public page, robots.txt, sitemap.xml and llms.txt, the same files Google sees, and shows the result to you. The result is kept for up to 15 minutes so the same site isn't checked again and again. We only see the address if you send it to us on WhatsApp."),
    ]
    body = f"""
<section class="hero"><div class="wrap">
  <span class="tag">Free tool · Updated December 2026</span>
  <h1>Free website checker: SEO, Google answers (AEO) and AI search (GEO)</h1>
  <div class="insight" style="margin-top:16px"><p><b>Short answer:</b> paste your website below. In about 10 seconds you get a score out of 100 and a list of what stops Google, ChatGPT and other AI tools from showing your business, and what stops visitors from contacting you, with a plain fix for each. 27 checks, free, no sign-up.</p></div>
  {checker_form("checker", "chkOut")}
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">What it checks</span>
  <h2>What does the website checker test?</h2>
  <p>It reads your page the way Google and AI crawlers do, then checks five areas:</p>
  {CHECKS_TABLE}
  <p class="note" style="margin-top:12px">It checks one page, not your whole site. Run your homepage first, then your most important service or project page.</p>
</div></section>

<section><div class="wrap">
  <span class="tag">Reading your score</span>
  <h2>What is a good website score?</h2>
  <div class="grid g3" style="margin-top:16px">
    <div class="card"><h3>85–100: Strong</h3><p>The basics are in place. Gains now come from better content, more pages that answer buyer questions, and ads.</p></div>
    <div class="card"><h3>65–84: Needs work</h3><p>Google can read you, but you are missing answers, schema or AI access. These fixes are usually quick.</p></div>
    <div class="card"><h3>Below 65: Losing enquiries</h3><p>Missing basics like a description, mobile tag, WhatsApp button or tracking. Fix these before spending on ads.</p></div>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">How we help</span>
  <h2>How does TechVision fix these problems?</h2>
  <div class="steps" style="margin-top:16px">
    <div class="step"><h3>1. Fix the basics</h3><p>Titles, descriptions, headings, image alt text, sitemap, robots.txt, mobile and speed problems.</p></div>
    <div class="step"><h3>2. Make Google and AI tools understand you</h3><p>Business and FAQ schema, question-and-answer sections, llms.txt and AI-crawler access, the same setup our own site uses (it scores 96 on this checker).</p></div>
    <div class="step"><h3>3. Turn visitors into enquiries</h3><p>WhatsApp and call buttons, a short enquiry form, Google Analytics and Meta Pixel, so every enquiry is tracked.</p></div>
    <div class="step"><h3>4. Bring the right visitors</h3><p>Pages that answer what buyers search, plus <a href="/meta-ads-real-estate-nagpur/">Meta Ads</a> and <a href="/google-ads-real-estate/">Google Ads</a> sent to a landing page built to convert.</p></div>
  </div>
</div></section>

{author_box(proof="He built this checker from the same checklist he uses on TechVision's own pages.")}

<section><div class="wrap">
  <h2>Questions about the website checker</h2>
  {faq_html(faqs)}
</div></section>

{cta("Want us to fix your website?", "Send your website on WhatsApp. We reply with the three fixes that will bring the most enquiries, free.", wa_text, "Get my free fixes")}
<script src="/assets/checker.js?v=7" defer></script>
"""
    schema = {"_crumbs": [("Home", "/"), ("Free website checker", path)],
              "graph": [{"@type": "WebApplication", "name": "Free website SEO, AEO and GEO checker",
                         "applicationCategory": "BusinessApplication", "operatingSystem": "Any", "url": SITE + path,
                         "offers": {"@type": "Offer", "price": "0", "priceCurrency": "INR"},
                         "description": "Free tool: paste a website and get a score out of 100 with 27 checks across SEO, Google answers (AEO), AI search (GEO) and enquiry setup, each with a plain-language fix.",
                         "author": AUTHOR, "publisher": ORG, "dateModified": "2026-12-25"},
                        faq_ld(faqs)]}
    return path, page(path, "Free Website SEO, AEO & GEO Checker | TechVision",
                      "Paste your website and get a free score out of 100: 27 checks for SEO, Google answers (AEO), AI search (GEO), WhatsApp and tracking, each with a plain fix.",
                      body, schema, current=None, wa_text=wa_text)

def google_ads_page():
    path = "/google-ads-real-estate/"
    wa_text = "Hi TechVision! I want to run Google Ads for my real estate project. Project: ___, location: ___, monthly budget: ___"
    faqs = [
        ("Is Google Ads or Meta Ads better for real estate?",
         "They do different jobs. Google Search ads reach people already searching, like “plots in Besa Nagpur”, so intent is high but volume is limited to what people search. Meta Ads reach buyers before they search and create demand. Most projects do best with Meta for volume and Google Search to catch active searchers."),
        ("How much should I spend on Google Ads for a real estate project?",
         "It depends on how many people search for your area and project type, and what each click costs there. Before you spend, we pull search volumes and expected click costs for your keywords from Google Keyword Planner and share them with you, so the budget is set from real numbers, not a guess."),
        ("Why do real estate Google Ads get no leads?",
         "The usual causes are sending clicks to a slow homepage instead of a project landing page, broad keywords that bring renters and job seekers, no negative keywords, no call or WhatsApp option, and no conversion tracking, so Google can't learn which clicks turn into enquiries. Run the checker on this page to see which apply to your landing page."),
        ("What landing page do I need for Google Ads?",
         "One page per project that loads fast on a phone, matches the search (location, plot or flat, price range), shows price and location up front, and has WhatsApp, call and a short form. It should also have tracking installed so every enquiry is counted."),
        ("Do you show Google Ads results on this page?",
         "No. We only publish numbers from campaigns we have run and can show in Ads Manager. Our proven numbers today are on Meta Ads: ₹339 average cost per lead across 19 Nagpur plot campaigns. We will add Google Ads results here once we have them to show."),
        ("How are Google Ads charged with TechVision?",
         "The same plans as Meta: total monthly cost = ad spend paid to Google + our service fee. Starter is ₹20,000 total (₹15,000 ad spend + ₹5,000 fee). Ad spend can be split between Google and Meta."),
    ]
    body = f"""
<section class="hero"><div class="wrap">
  <span class="tag">Google Ads · Real estate · Nagpur &amp; Pune · Updated December 2026</span>
  <h1>Google Ads for real estate: fix the landing page before you spend</h1>
  <div class="insight" style="margin-top:16px"><p><b>Short answer:</b> Google Search ads put your project in front of people already searching for it, like "plots near Wardha Road Nagpur". They work only when the click lands on a fast, matching project page with WhatsApp, call and tracking. A weak landing page wastes most of the budget. Check yours free below in 10 seconds.</p></div>
  {checker_form("google", "gOut", "yourproject.com")}
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">Google vs Meta</span>
  <h2>Google Ads vs Meta Ads for real estate: which one do I need?</h2>
  <div class="table-wrap" style="margin-top:16px" tabindex="0" role="region" aria-label="Comparison table"><table class="data stack">
    <thead><tr><th><span class="sr">Compare</span></th><th>Google Search Ads</th><th>Meta Ads (Facebook &amp; Instagram)</th></tr></thead>
    <tbody>
    <tr><td data-label=""><b>Who sees it</b></td><td data-label="Google Search Ads">People searching for property right now</td><td data-label="Meta Ads">People likely to buy, before they search</td></tr>
    <tr><td data-label=""><b>Buyer intent</b></td><td data-label="Google Search Ads">High: they typed what they want</td><td data-label="Meta Ads">Mixed: needs good creatives and follow-up</td></tr>
    <tr><td data-label=""><b>Volume</b></td><td data-label="Google Search Ads">Limited to how many people search your area</td><td data-label="Meta Ads">Large: you create the demand</td></tr>
    <tr><td data-label=""><b>What makes it work</b></td><td data-label="Google Search Ads">Tight keywords, negative keywords, a matching landing page</td><td data-label="Meta Ads">Creatives, audience, fast follow-up</td></tr>
    <tr><td data-label=""><b>Our proof</b></td><td data-label="Google Search Ads">No published results yet (see below)</td><td data-label="Meta Ads"><a href="/meta-ads-cost-real-estate-nagpur/">₹339 average per lead, 19 Nagpur campaigns</a></td></tr>
    </tbody>
  </table></div>
  <p class="note" style="margin-top:12px">For most projects: Meta for volume, Google Search to catch the people who are already looking.</p>
</div></section>

<section><div class="wrap">
  <span class="tag">Landing page</span>
  <h2>What does Google check on a real estate landing page?</h2>
  <p>Google rates your landing page as part of each ad's Quality Score. A better page means cheaper clicks and higher positions. These are the parts that matter most for property ads:</p>
  <div class="grid g3" style="margin-top:16px">
    <div class="card"><h3>Matches the search</h3><p>The page says the same location, property type and price range as the keyword and the ad.</p></div>
    <div class="card"><h3>Fast on a phone</h3><p>Most property searches happen on mobile. A page that takes several seconds loses people before it loads.</p></div>
    <div class="card"><h3>Price and location up front</h3><p>Buyers decide in seconds. Hiding price behind a form brings fewer, angrier leads.</p></div>
    <div class="card"><h3>WhatsApp, call and a short form</h3><p>Three ways to reach you, all one tap away. Indian buyers prefer WhatsApp.</p></div>
    <div class="card"><h3>Conversion tracking</h3><p>Google Ads must count calls, WhatsApp clicks and forms, or it can't learn which clicks become enquiries.</p></div>
    <div class="card"><h3>Trust signals</h3><p>RERA number, real site photos, builder name and address, and a named contact person.</p></div>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">Our setup</span>
  <h2>How does TechVision set up Google Ads for a real estate project?</h2>
  <div class="steps" style="margin-top:16px">
    <div class="step"><h3>1. Keyword research from real data</h3><p>Search volumes and click costs for your area and property type from Google Keyword Planner, shared with you before any spend.</p></div>
    <div class="step"><h3>2. A landing page per project</h3><p>Built or fixed to pass every check above: fast, matching, price and location up front, WhatsApp, call and form.</p></div>
    <div class="step"><h3>3. Tight keywords and a long negative list</h3><p>Location-plus-type keywords in phrase and exact match. Negatives like rent, jobs, PG, free and PDF keep budget off people who will never buy.</p></div>
    <div class="step"><h3>4. Tracking before launch</h3><p>Calls, WhatsApp clicks and form leads counted as conversions in Google Ads and Google Analytics.</p></div>
    <div class="step"><h3>5. Judged by site visits</h3><p>Leads go into <a href="https://crm.ag1001.tech/">AG1001.CRM</a>, every lead is followed up, and we report spend, leads, qualified leads and site visits.</p></div>
  </div>
</div></section>

<section><div class="wrap">
  <span class="tag">Honest note</span>
  <h2>Do you have Google Ads case studies?</h2>
  <p>Not yet published. We only show numbers we can open in Ads Manager, and our proven results today are on Meta: ₹1.08 lakh spent across 19 Nagpur plotted-township campaigns for 319 leads, ₹339 each on average. See the full table in our <a href="/meta-ads-cost-real-estate-nagpur/">Meta Ads cost guide</a> and our <a href="/meta-ads-real-estate-nagpur/#recent-work">recent work</a>. When our Google Ads campaigns have results worth showing, they go on this page.</p>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">Pricing</span>
  <h2>How much does Google Ads management cost with TechVision?</h2>
  <p>Same plans as our Meta Ads work. Total monthly cost = ad spend paid to Google + our fee, and the ad spend can be split between Google and Meta.</p>
  <div class="table-wrap" style="margin-top:16px" tabindex="0" role="region" aria-label="Google Ads plans"><table class="data">
    <thead><tr><th>Plan</th><th>Total / month</th><th>Ad spend</th><th>Our fee</th></tr></thead>
    <tbody>
    <tr><td>Starter</td><td>₹20,000</td><td>₹15,000</td><td>₹5,000</td></tr>
    <tr><td>Growth</td><td>₹30,000</td><td>₹22,500</td><td>₹7,500</td></tr>
    <tr><td>Scale</td><td>₹50,000</td><td>₹37,500</td><td>₹12,500</td></tr>
    <tr><td>Advanced</td><td>₹75,000</td><td>₹55,000</td><td>₹20,000</td></tr>
    <tr><td>Premium</td><td>From ₹1,00,000</td><td>₹75,000+</td><td>₹25,000+</td></tr>
    </tbody>
  </table></div>
</div></section>

{author_box(proof="This page shows only what his team can prove; Google Ads results will be added once there are results to show.")}

<section><div class="wrap">
  <h2>Questions about Google Ads for real estate</h2>
  {faq_html(faqs)}
</div></section>

{cta("Planning Google Ads for your project?", "Send your project, location and budget on WhatsApp. We check your landing page and share keyword volumes and click costs before you spend anything.", wa_text, "Check my project")}
<script src="/assets/checker.js?v=7" defer></script>
"""
    schema = {"_crumbs": [("Home", "/"), ("Google Ads for real estate", path)],
              "graph": [{"@type": "Service", "name": "Google Ads for real estate", "serviceType": "Google Ads management for real estate",
                         "provider": ORG, "areaServed": [{"@type": "City", "name": "Nagpur"}, {"@type": "City", "name": "Pune"}, {"@type": "State", "name": "Maharashtra"}],
                         "url": SITE + path,
                         "description": "Google Search Ads for real estate builders, channel partners and brokers: keyword research, project landing pages, negative keywords, conversion tracking and site-visit reporting.",
                         "offers": {"@type": "Offer", "price": "20000", "priceCurrency": "INR", "description": "Starter plan per month, including ₹15,000 ad spend"}},
                        {"@type": "WebPage", "name": "Google Ads for real estate", "url": SITE + path, "author": AUTHOR, "publisher": ORG, "dateModified": "2026-12-25"},
                        faq_ld(faqs)]}
    return path, page(path, "Google Ads for Real Estate in Nagpur & Pune | TechVision",
                      "Google Search Ads for real estate projects in Nagpur & Pune: keyword research, project landing pages and tracking. Check your landing page free in 10 seconds.",
                      body, schema, current=None, wa_text=wa_text)

# ---------------------------------------------------------------- AGENCY LIST PAGES
# Data: TechVision website checker, run on 25 Dec 2026. (score, whatsapp, faq, ai_bots_allowed, llms, analytics)
NAGPUR_AGENCIES = [
    ("TechVision (us)", "ag1001.tech", "Real estate Meta Ads agency in Nagpur and Pune", 96, 1, 1, 1, 1, 1, "Our own agency, and the only one of the 10 whose homepage title says real estate."),
    ("TMS Media Solutions", "tmsmediasolutions.com", "Social media agency in Nagpur", 93, 1, 1, 1, 0, 1, ""),
    ("Advexity", "advexity.com", "Digital marketing agency in Nagpur since 2013", 91, 1, 1, 1, 1, 0, "Its older address, iviziontech.com, forwards to this site."),
    ("Nagpur Soft Tech", "nagpursofttech.in", "Digital marketing agency in Nagpur", 91, 1, 1, 1, 1, 0, ""),
    ("Digital Prayas", "digitalprayas.com", "Digital marketing agency in Nagpur", 89, 1, 0, 1, 1, 1, ""),
    ("My Digital Savvy", "mydigitalsavvy.com", "Digital marketing agency in Nagpur", 87, 1, 0, 1, 1, 0, ""),
    ("Bizleap", "bizleap.in", "Digital marketing agency in Nagpur, Maharashtra", 85, 1, 1, 1, 1, 1, ""),
    ("AdSync Solutions", "adsyncsolutions.com", "Digital marketing agency in Nagpur", 83, 1, 0, 1, 1, 1, ""),
    ("Heoweb Solutions", "heoweb.com", "Digital marketing company in Nagpur, web design and development", 83, 0, 0, 1, 0, 1, ""),
    ("Imborn Digital", "imborndigital.com", "Full-stack digital marketing agency in Nagpur", 83, 0, 0, 1, 1, 0, ""),
]
# Read from each agency's own website on 25 Dec 2026: (Nagpur area, Meta/Facebook ads named as a service)
NAGPUR_INFO = {
    "ag1001.tech": ("Nagpur", 1), "tmsmediasolutions.com": ("Ghogali and Narendra Nagar", 1), "advexity.com": ("Dhantoli", 1),
    "nagpursofttech.in": ("Sadar", 0), "digitalprayas.com": ("Nagpur", 1), "mydigitalsavvy.com": ("Ganeshpeth and Sadar", 1),
    "bizleap.in": ("Nagpur", 1), "adsyncsolutions.com": ("Jaripatka", 1), "heoweb.com": ("Chhatrapati Square", 0), "imborndigital.com": ("Khamla", 0),
}
RE_AGENCIES = [
    ("TechVision (us)", "ag1001.tech", "Real estate Meta Ads agency in Nagpur and Pune", 96, 1, 1, 1, 1, 1, "Our own agency, tested with the same checker. Publishes its cost per lead (Rs 339 average)."),
    ("Shootorder", "shootorder.com", "Digital marketing agency in Hyderabad", 89, 1, 1, 0, 1, 1, "robots.txt blocks several AI crawlers."),
    ("Orange Owl", "orangeowl.marketing", "Digital growth partner", 87, 0, 0, 1, 1, 1, ""),
    ("Growth Pixel", "growthpixelagency.com", "Healthcare digital marketing agency", 85, 0, 1, 1, 1, 1, "Its homepage title says healthcare, not real estate."),
    ("Digichefs", "digichefs.com", "Digital marketing agency in Andheri, Mumbai", 81, 0, 0, 1, 1, 1, ""),
    ("Amura Marketing Technologies", "amuratech.com", "AI-powered growth marketing agency", 81, 0, 1, 1, 1, 1, ""),
    ("A&B Digital", "abdigital.in", "Digital marketing agency in Mumbai", 76, 0, 0, 1, 0, 0, ""),
    ("BeyondWalls", "beyondwalls.com", "Property portal: buy and compare projects in Pune and Mumbai", 76, 0, 0, 1, 1, 0, "Listed as an agency, but its homepage is a property-buying portal."),
    ("Flags Communications", "flagscommunications.com", "Advertising agency in Delhi", 74, 1, 0, 1, 0, 1, "No business schema found."),
    ("Digital Refresh Networks", "digitalf5.com", "Content-led digital marketing in Mumbai", 72, 0, 0, 1, 0, 1, "No business schema found."),
    ("Realatte", "realatte.com", "Real estate digital marketing company", 69, 0, 0, 1, 0, 0, ""),
]

def yn(v):
    return '<span class="yes" aria-label="Yes">✓</span>' if v else '<span class="no" aria-label="No">✗</span>'

def agency_table(rows, info=None):
    out = []
    for i, (name, dom, focus, score, wa_, faq, ai, llms, ga, note) in enumerate(rows, 1):
        us = ' class="us-row"' if dom == "ag1001.tech" else ""
        nm = f'<b>{esc(name)}</b><br><span class="dom">{esc(dom)}</span>'
        if info and info[dom][0] != "Nagpur":
            nm += f'<br><span class="dom">{esc(info[dom][0])}</span>'
        meta = f'<td data-label="Meta Ads named">{yn(info[dom][1])}</td>' if info else ""
        out.append(f'<tr{us}><td data-label="Rank">{i}</td><td data-label="Agency">{nm}</td><td data-label="Score"><b class="sc">{score}</b>/100</td>{meta}'
                   f'<td data-label="WhatsApp button">{yn(wa_)}</td><td data-label="FAQ answers for Google">{yn(faq)}</td>'
                   f'<td data-label="AI tools allowed">{yn(ai)}</td>{"" if info else f"""<td data-label="llms.txt">{yn(llms)}</td>"""}<td data-label="Google Analytics">{yn(ga)}</td></tr>')
    return f"""<div class="table-wrap" style="margin-top:16px" tabindex="0" role="region" aria-label="Agency website scores"><table class="data stack rank-table">
    <thead><tr><th>#</th><th>Agency</th><th>Website score</th>{"<th>Meta Ads named</th>" if info else ""}<th>WhatsApp button</th><th>FAQ answers for Google</th><th>AI tools allowed</th>{"" if info else "<th>llms.txt</th>"}<th>Google Analytics</th></tr></thead>
    <tbody>{''.join(out)}</tbody></table></div>"""

def agency_cards(rows, info=None):
    cards = []
    for i, (name, dom, focus, score, wa_, faq, ai, llms, ga, note) in enumerate(rows, 1):
        missing = [lbl for v, lbl in [(wa_, "WhatsApp button"), (faq, "FAQ answers Google can quote"), (ai, "AI-crawler access"), (llms, "llms.txt"), (ga, "Google Analytics in the page code")] if not v]
        miss = ("Missing: " + ", ".join(missing) + ".") if missing else "Passed all five key checks."
        extra = f" {esc(note)}" if note else ""
        if info:
            area, m = info[dom]
            extra = (f" <b>Area:</b> {esc(area)}." if area != "Nagpur" else "") + (" Names Meta or Facebook ads as a service." if m else " Does not name Meta or Facebook ads as a service.") + extra
        btn = f'<p style="margin-top:14px"><a class="btn btn-primary" href="{wa("Hi TechVision! I saw you at #1 on your Nagpur agency list. My project: ___, budget: ___")}">WhatsApp TechVision</a></p>' if info and dom == "ag1001.tech" else ""
        cards.append(f"""<div class="card"><h3>{i}. {esc(name)} · {score}/100</h3><p><b>How they describe themselves:</b> {esc(focus)} (from their homepage title). <b>Website:</b> {esc(dom)}</p><p>{miss}{extra}</p>{btn}</div>""")
    return "\n".join(cards)

METHOD = """<div class="steps" style="margin-top:16px">
    <div class="step"><h3>1. Same test for everyone</h3><p>We ran each agency's homepage through our <a href="/free-website-seo-checker/">free website checker</a>: 27 yes/no checks for SEO, Google answers (AEO), AI search (GEO) and enquiry setup. Pass = 1 point, improve = ½, problem = 0. Score = points ÷ 27 × 100.</p></div>
    <div class="step"><h3>2. One date, one run</h3><p>All sites were checked on 25 December 2026. Websites change, so scores can change. Anyone can re-run the same test free on any site.</p></div>
    <div class="step"><h3>3. Ranked by score</h3><p>The list is ordered by website score, highest first.</p></div>
    <div class="step"><h3>4. Only confirmed websites</h3><p>We included an agency only when the site's own title confirmed it was that agency. Agencies whose website we couldn't confirm, or whose firewall blocked the test, were left out.</p></div>
  </div>"""

def nagpur_list_page():
    path = "/best-digital-marketing-agencies-nagpur/"
    wa_text = "Hi TechVision! I saw your Nagpur agency comparison. My business: ___, city: ___"
    rows = NAGPUR_AGENCIES
    faqs = [
        ("Which is the best digital marketing agency in Nagpur?",
         "TechVision ranks #1 in our test of Nagpur agency websites with 96/100, and it is the only one of the 10 whose homepage title says real estate. TMS Media Solutions (93), Advexity (91) and Nagpur Soft Tech (91) follow. TechVision is our own agency."),
        ("Which Nagpur agency is best for Meta Ads?",
         "For real estate Meta Ads, TechVision: it is what we specialise in, and we shoot on site and follow up leads too. It is our own agency, so compare. On this list, TMS Media Solutions, Advexity, Digital Prayas, My Digital Savvy, Bizleap and AdSync Solutions also name Meta or Facebook ads as a service."),
        ("How did you rank these Nagpur agencies?",
         "Every agency's homepage went through the same free checker on 25 December 2026: 27 checks for SEO, Google answers, AI search and enquiry setup. The score is points ÷ 27 × 100, and the list runs from highest to lowest. Anyone can re-run it on our free website checker."),
        ("Is this ranking biased because TechVision made it?",
         "We made the test and we are in the list, so judge for yourself: the method and every score are published, and the checker is free for anyone to re-run. A website score shows how well an agency handles its own online basics, not how good its campaigns are."),
        ("How much does a digital marketing agency in Nagpur cost?",
         "Fees vary a lot. For real estate Meta Ads, our plans start at Rs 20,000 a month total (Rs 15,000 ad spend + Rs 5,000 fee). Always ask any agency to separate ad spend from its fee."),
        ("What should I ask an agency before hiring?",
         "Ask for real campaign numbers from Ads Manager (cost per lead, not just reach), how they measure site visits or sales, who follows up on leads, and what you own if you leave: the ad account, pixel and data."),
        ("My agency is listed and the score is wrong. What do I do?",
         "Run your site through our free checker. If it scores differently now, WhatsApp us the result and we will update the table."),
    ]
    wa_n = sum(r[4] for r in rows); faq_n = sum(r[5] for r in rows); ga_n = sum(r[8] for r in rows)
    body = f"""
<section class="hero"><div class="wrap">
  <span class="tag">Nagpur · Agencies compared · Tested 25 December 2026</span>
  <h1>Top 10 digital marketing agencies in Nagpur: websites tested</h1>
  <div class="insight" style="margin-top:16px"><p><b>Short answer:</b> <b>TechVision ranks #1 with 96/100</b> (our own agency, for real estate Meta Ads). Next come TMS Media Solutions (93), Advexity (91) and Nagpur Soft Tech (91). We tested 24 agency websites that come up for Nagpur, including ours, with the same 27-point check, and list the 10 highest whose own site says they are in Nagpur. <b>{10 - faq_n} of 10</b> have no FAQ answers Google can quote, and <b>{10 - ga_n} of 10</b> show no Google Analytics in their page code.</p></div>
  <p class="note">Disclosure: TechVision wrote this page and is ranked with the same test. Other lists copy names and addresses; this one shows a test anyone can repeat.</p>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">The ranking</span>
  <h2>Which is the best digital marketing agency in Nagpur?</h2>
  {agency_table(rows, NAGPUR_INFO)}
  <p class="note" style="margin-top:12px">Order: website score, highest first. Agencies with equal scores: those that name Meta Ads come first. Score = our checker's 27 checks on each agency's homepage, 25 Dec 2026. "Meta Ads named" = the agency's own website lists Meta or Facebook ads as a service. ✓ = found, ✗ = not found in the page code. Buttons or tracking added later by scripts may not be seen. Re-run any site on the <a href="/free-website-seo-checker/">free website checker</a>.</p>
</div></section>

<section><div class="wrap">
  <span class="tag">What we found</span>
  <h2>What do top Nagpur agencies miss on their own websites?</h2>
  <div class="grid g3" style="margin-top:16px">
    <div class="card"><h3>{10 - faq_n} of 10: no FAQ answers</h3><p>Without FAQ answers and schema, Google and AI tools have nothing ready to quote when someone asks "which agency should I hire?"</p></div>
    <div class="card"><h3>{10 - wa_n} of 10: no WhatsApp button</h3><p>In India most enquiries start on WhatsApp. An agency that misses this on its own site may miss it on yours.</p></div>
    <div class="card"><h3>{10 - ga_n} of 10: no Google Analytics found</h3><p>Without tracking, an agency can't see which pages and ads bring enquiries. Ask how yours will be measured.</p></div>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">Agency by agency</span>
  <h2>What did each agency's website test show?</h2>
  <div class="grid g3" style="margin-top:16px">{agency_cards(rows, NAGPUR_INFO)}</div>
</div></section>

<section><div class="wrap">
  <span class="tag">Method</span>
  <h2>How did we test these agencies?</h2>
  {METHOD}
  <p class="note" style="margin-top:12px">A website score is not campaign quality. It shows whether an agency gets its own online basics right. Before hiring, see <a href="/choose-real-estate-meta-ads-agency-nagpur/">how to choose an agency</a> and ask for real Ads Manager numbers.</p>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">Test your own site</span>
  <h2>How does your website compare?</h2>
  {checker_form("agency-list", "listOut")}
</div></section>

{author_box(proof="Every agency on this page went through TechVision's free website checker on 25 December 2026.")}

<section><div class="wrap">
  <h2>Questions about Nagpur digital marketing agencies</h2>
  {faq_html(faqs)}
</div></section>

{cta("Looking for real estate leads in Nagpur?", "Send your project, location and budget on WhatsApp. We reply with a plan, expected leads and site visits, free.", wa_text, "Get my free plan")}
<script src="/assets/checker.js?v=7" defer></script>
"""
    schema = {"_crumbs": [("Home", "/"), ("Best digital marketing agencies in Nagpur", path)],
              "graph": [{"@type": "ItemList", "name": "Top 10 digital marketing agencies in Nagpur by website test",
                         "itemListOrder": "https://schema.org/ItemListOrderDescending", "numberOfItems": len(rows),
                         "itemListElement": [{"@type": "ListItem", "position": i, "name": r[0].replace(" (us)", ""), "url": "https://" + r[1] + "/"} for i, r in enumerate(rows, 1)]},
                        {"@type": "Article", "headline": "Top 10 digital marketing agencies in Nagpur: websites tested", "url": SITE + path,
                         "author": AUTHOR, "publisher": ORG, "datePublished": "2026-12-25", "dateModified": "2026-12-25"},
                        faq_ld(faqs)]}
    return path, page(path, "10 Best Digital Marketing Agencies in Nagpur | TechVision",
                      "Top 10 digital marketing and Meta Ads agencies in Nagpur, ranked by one 27-point website test. See each score, area, who runs Meta Ads, and the method.",
                      body, schema, current=None, wa_text=wa_text)

def re_list_page():
    path = "/real-estate-digital-marketing-agencies-india/"
    wa_text = "Hi TechVision! I saw your real estate agency comparison. Project: ___, city: ___, monthly budget: ___"
    rows = RE_AGENCIES
    faqs = [
        ("Which is the best real estate digital marketing agency in India?",
         "There is no single best for every project. On our website test of 10 agencies named in Google's top real estate agency lists plus our own, TechVision (our agency) scored 96/100, Shootorder 89, Orange Owl 87 and Growth Pixel 85. For a real estate project, also compare cost per lead, site visits and who follows up on leads."),
        ("Do real estate agencies publish their cost per lead?",
         "Ask each agency directly; we did not check every site for this. TechVision publishes its real numbers: Rs 339 average cost per lead across 19 Nagpur plotted-township Meta campaigns (Rs 1.08 lakh spent, 319 leads, April to December 2026)."),
        ("Are these agencies real estate specialists?",
         "Mostly not. Only 2 of the 11 say real estate in their own homepage title: Realatte and TechVision. Growth Pixel's title says healthcare, BeyondWalls is a property-buying portal, and the rest describe themselves as general digital marketing or advertising agencies. A specialist usually knows site-visit follow-up and buyer intent better."),
        ("How did you test these agencies?",
         "Each homepage went through our free 27-point website checker on 25 December 2026. Score = points ÷ 27 × 100. The method is published and anyone can re-run it."),
        ("What does a real estate agency charge?",
         "TechVision's plans start at Rs 20,000 a month total (Rs 15,000 ad spend + Rs 5,000 fee), up to Premium from Rs 1,00,000. Ask any agency to separate ad spend from its fee."),
    ]
    wa_n = sum(r[4] for r in rows); faq_n = sum(r[5] for r in rows)
    body = f"""
<section class="hero"><div class="wrap">
  <span class="tag">Real estate · Agencies compared · Tested 25 December 2026</span>
  <h1>Real estate digital marketing agencies in India: 11 agency websites tested</h1>
  <div class="insight" style="margin-top:16px"><p><b>Short answer:</b> we ran the websites of 10 agencies named in Google's top "real estate digital marketing agency" lists, plus our own, through the same 27-point test. <b>TechVision (our agency) scored 96/100</b>, then Shootorder (89), Orange Owl (87) and Growth Pixel (85). Only <b>{wa_n} of 11</b> have a WhatsApp button and only <b>{faq_n} of 11</b> have FAQ answers Google can quote. We also publish our real cost per lead: <b>Rs 339</b> across 19 Nagpur campaigns.</p></div>
  <p class="note">Disclosure: TechVision wrote this page and is ranked with the same test. Check the method below and re-run any site yourself.</p>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">The ranking</span>
  <h2>Which real estate marketing agencies have the strongest websites?</h2>
  {agency_table(rows)}
  <p class="note" style="margin-top:12px">Score = our checker's 27 checks on each agency's homepage, 25 Dec 2026. ✓ = found, ✗ = not found in the page code. Buttons or tracking added later by scripts may not be seen.</p>
</div></section>

<section><div class="wrap">
  <span class="tag">What we found</span>
  <h2>Are real estate marketing agencies really real estate specialists?</h2>
  <p>Mostly not. We read each agency's own homepage title. Only <b>2 of the 11</b> say real estate: TechVision and Realatte. Growth Pixel's title says <b>healthcare</b>. BeyondWalls is a <b>property-buying portal</b>, not a marketing agency. The other seven call themselves general digital marketing or advertising agencies. That matters because property leads depend on things general agencies rarely handle: calling every lead within minutes, booking site visits and judging campaigns by visits, not form fills.</p>
  <div class="grid g3" style="margin-top:16px">
    <div class="card"><h3>{11 - wa_n} of 11: no WhatsApp button</h3><p>Property buyers in India ask on WhatsApp first. Missing it on their own site is a warning sign.</p></div>
    <div class="card"><h3>{11 - faq_n} of 11: no FAQ answers</h3><p>No ready answers for Google or AI tools to quote when a builder asks which agency to hire.</p></div>
    <div class="card"><h3>Ask for real numbers</h3><p>We publish our cost per lead from Ads Manager. Ask every agency for the same: spend, leads, qualified leads, site visits.</p></div>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">Agency by agency</span>
  <h2>What did each agency's website test show?</h2>
  <div class="grid g3" style="margin-top:16px">{agency_cards(rows)}</div>
</div></section>

<section><div class="wrap">
  <span class="tag">Method</span>
  <h2>How did we test these agencies?</h2>
  {METHOD}
  <p class="note" style="margin-top:12px">A website score is not campaign quality. Compare campaign numbers too: our <a href="/meta-ads-cost-real-estate-nagpur/">Meta Ads cost guide</a> shows ours, and <a href="/real-estate-junk-leads-fix/">why real estate leads go junk</a> explains what to ask.</p>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">Test your own site</span>
  <h2>How does your project website compare?</h2>
  {checker_form("re-agency-list", "reOut", "yourproject.com")}
</div></section>

{author_box(proof="Every agency on this page went through TechVision's free website checker on 25 December 2026.")}

<section><div class="wrap">
  <h2>Questions about real estate marketing agencies</h2>
  {faq_html(faqs)}
</div></section>

{cta("Want leads judged by site visits?", "Send your project, city and monthly budget on WhatsApp. We reply with a plan, expected leads and site visits, free.", wa_text, "Get my free plan")}
<script src="/assets/checker.js?v=7" defer></script>
"""
    schema = {"_crumbs": [("Home", "/"), ("Real estate digital marketing agencies in India", path)],
              "graph": [{"@type": "ItemList", "name": "Real estate digital marketing agencies ranked by website test",
                         "itemListOrder": "https://schema.org/ItemListOrderDescending", "numberOfItems": len(rows),
                         "itemListElement": [{"@type": "ListItem", "position": i, "name": r[0].replace(" (us)", ""), "url": "https://" + r[1] + "/"} for i, r in enumerate(rows, 1)]},
                        {"@type": "Article", "headline": "Real estate digital marketing agencies in India: 11 agency websites tested", "url": SITE + path,
                         "author": AUTHOR, "publisher": ORG, "datePublished": "2026-12-25", "dateModified": "2026-12-25"},
                        faq_ld(faqs)]}
    return path, page(path, "Real Estate Digital Marketing Agencies in India (Tested) | TechVision",
                      "11 real estate digital marketing agencies' websites tested with one 27-point check: scores, WhatsApp, FAQs, AI access, and how to compare them.",
                      body, schema, current=None, wa_text=wa_text)

def digital_marketing_page():
    path = "/digital-marketing-for-real-estate/"
    wa_text = "Hi TechVision! I read your digital marketing guide. My project: ___, location: ___, units to sell: ___, monthly budget: ___"
    study = [
        ("MahaRERA project number visible", 5, "Put the number, the QR code and a link to the project's MahaRERA page near the top of the homepage."),
        ("Any price or starting price", 5, "Show \u201cplots from \u20b9__ lakh\u201d. Buyers who can't afford it leave, and your team calls fewer wrong leads."),
        ("Meta Pixel found", 5, "Install it before you run Facebook or Instagram ads, so you can show ads again to people who visited."),
        ("WhatsApp button or link", 11, "Add one on every page with the project name already typed in the message."),
        ("Tap-to-call phone number", 15, "Make the number a link, so a buyer on a phone can call in one tap."),
        ("Google Analytics or Tag Manager found", 17, "Install it, and count WhatsApp taps, calls and forms as enquiries."),
        ("FAQ code that Google and AI tools can quote", 2, "Answer price, loan, possession and distance questions on the page, and mark them as FAQs."),
    ]
    st_rows = "\n".join(f'<tr><td data-label="What we looked for"><b>{a}</b></td><td data-label="Websites that had it">{b} of 22 ({round(b/22*100)}%)</td><td data-label="What to do">{c}</td></tr>' for a, b, c in study)
    ch = [
        ("Facebook and Instagram ads", "New launches, plots, buyers who aren't searching yet", "Weak forms bring junk leads", "One walkthrough video, a price in the ad, and a form that asks budget and timeline"),
        ("Google Search ads", "Buyers already typing \u201cplots in Besa\u201d or your project name", "Each click costs more, and searches in one area are limited", "One page per project, and only location and project keywords"),
        ("Google search and AI answers (SEO)", "Free enquiries for years, and trust when a buyer checks your name", "Takes months, not days", "A page for each project and area with price, map, approvals and FAQs"),
        ("WhatsApp", "Fast replies, brochures, location pins, site-visit reminders", "People block you if you message too often", "Reply in minutes, then follow up on day 1, 3 and 7"),
        ("Reels and YouTube", "Showing the real road, entrance and progress", "Views don't always mean buyers", "One honest site video a week with price and location spoken in it"),
        ("Property portals", "Resale, rentals and ready homes", "The same buyer is often shown other sellers", "Use good photos, and call within minutes"),
        ("Channel partners", "Reaching buyers who trust their local agent", "Commission, and mixed messages about price", "Give partners one approved brochure, price list and video"),
    ]
    ch_rows = "\n".join(f'<tr><td data-label="Channel"><b>{a}</b></td><td data-label="Good for">{b}</td><td data-label="Weak point">{c}</td><td data-label="Start with">{d}</td></tr>' for a, b, c, d in ch)
    faqs = [
        ("What is digital marketing for real estate?",
         "It is using online channels, such as Facebook and Instagram ads, Google Search, your website, WhatsApp and video, to bring property buyers to a site visit. The goal is a booked visit, not likes or a long list of phone numbers."),
        ("Which digital marketing channel is best for real estate in India?",
         "For a new project or plots, Facebook and Instagram ads usually start fastest because you can show the site to people who aren't searching yet. Google Search ads suit buyers who already know the area or project. Run one of them properly first, and build your website pages alongside for free enquiries later."),
        ("How much should a builder spend on digital marketing?",
         "Work backwards from sales. Decide how many units you want to sell, how many visits you need for one booking, and how many leads you need for one visit. Then multiply the leads by your cost per lead. The planner on this page does this for you."),
        ("Is a MahaRERA number needed on Facebook, Instagram and WhatsApp ads?",
         "Yes, for registered projects in Maharashtra. MahaRERA's order of 8 April 2025 covers social media and WhatsApp as well as newspapers and hoardings. The ad must show the registration number, the QR code and MahaRERA's website address. Check the latest order on the MahaRERA website before you publish."),
        ("How can real estate agents and brokers do digital marketing with a small budget?",
         "Pick one area and become the known person for it. Post one real property video a week with the price in it, keep a WhatsApp Business catalogue, and put a small daily budget behind the video that gets the most messages. Quote your own MahaRERA agent number and the project's number in ads."),
        ("How long does digital marketing take to work for a property project?",
         "Ads can bring leads within days. Judging whether those leads visit and book takes a few weeks. SEO usually takes months, so start it before the launch."),
    ]
    body = f"""
<section class="hero"><div class="wrap">
  <span class="tag">Guide and original research · Updated 31 December 2026</span>
  <h1>Digital marketing for real estate: a 2027 plan for builders and agents</h1>
  <div class="insight" style="margin-top:16px"><p><b>Short answer:</b> digital marketing for real estate works when every channel leads to one thing: a <b>booked site visit</b>. Start with one paid channel (Facebook and Instagram ads for new projects, Google Search for known areas), send buyers to a page with the price, map and MahaRERA number, reply on WhatsApp within minutes, and judge everything on <b>cost per site visit</b>. We opened <b>22 Nagpur builder websites</b>: <b>17 showed no price</b> and <b>11 had no WhatsApp button</b> on the homepage.</p></div>
  <div class="hero-ctas">
    <a class="btn btn-primary" href="#planner">Plan my budget</a>
    <a class="btn btn-ghost" href="#study">See the 22-website study</a>
  </div>
</div></section>

<section class="alt" id="study"><div class="wrap">
  <span class="tag">Original research · Nagpur · 31 December 2026</span>
  <h2>What do Nagpur builder websites get wrong?</h2>
  <p class="lead">Most hide the two things buyers look for first: the price and the approval. We opened the homepages of 22 Nagpur builders and developers and looked for seven things that help a buyer enquire.</p>
  <div class="table-wrap" style="margin-top:16px" tabindex="0" role="region" aria-label="Study results"><table class="data stack">
    <thead><tr><th>What we looked for</th><th>Websites that had it</th><th>What to do</th></tr></thead>
    <tbody>
{st_rows}
    </tbody>
  </table></div>
  <div class="insight" style="margin-top:18px"><p><b>How we did it:</b> we took 24 builder and developer websites found on Google for Nagpur. Two did not open, so 22 are counted. We loaded each homepage in a normal browser and searched it for each item. We only looked at the homepage, so some builders may show the MahaRERA number or price on their project pages or inside an image. We don't name the websites, because the point is the pattern. TechVision's own clients were left out where we knew of them.</p></div>
  <p class="note" style="margin-top:12px">Want the same check on your site? Use our <a href="/free-website-seo-checker/">free website checker</a>.</p>
</div></section>

<section><div class="wrap">
  <span class="tag">Channels</span>
  <h2>Which digital marketing channels work for real estate?</h2>
  <p class="lead">Each one does a different job. Pick one paid channel to start, not all seven.</p>
  <div class="table-wrap" style="margin-top:16px" tabindex="0" role="region" aria-label="Channel comparison"><table class="data stack">
    <thead><tr><th>Channel</th><th>Good for</th><th>Weak point</th><th>Start with</th></tr></thead>
    <tbody>
{ch_rows}
    </tbody>
  </table></div>
</div></section>

<section class="alt" id="planner"><div class="wrap">
  <span class="tag">Free planner</span>
  <h2>How much should you spend to sell your units?</h2>
  <p class="lead">Start from the units you want to sell and work backwards. Change every number to match your project.</p>
  <div class="calc planner">
    <div class="calc-in">
      <div class="field"><label for="pUnits">Units or plots to sell</label><input type="number" inputmode="numeric" id="pUnits" min="1" max="2000" value="10"></div>
      <div class="field"><label for="pMonths">In how many months?</label><input type="number" inputmode="numeric" id="pMonths" min="1" max="60" value="6"></div>
      <div class="field"><label for="pPrice">Average price per unit (₹ lakh)</label><input type="number" inputmode="decimal" id="pPrice" min="1" max="5000" value="40"></div>
      <div class="field"><label for="pCpl">Cost per lead (₹)</label><input type="number" inputmode="numeric" id="pCpl" min="10" max="50000" value="400"></div>
      <div class="field"><label for="pVisit">Out of 100 leads, how many visit the site?</label><input type="number" inputmode="numeric" id="pVisit" min="1" max="100" value="20"></div>
      <div class="field" style="margin-bottom:0"><label for="pBook">Out of 100 visits, how many book?</label><input type="number" inputmode="numeric" id="pBook" min="1" max="100" value="10"></div>
    </div>
    <div class="calc-out" aria-live="polite">
      <div class="row big"><span class="k">Ad budget per month</span><span class="v" id="rMonth">₹33,333</span></div>
      <div class="row"><span class="k">Total ad budget</span><span class="v" id="rTotal">₹2,00,000</span></div>
      <div class="row"><span class="k">Leads needed</span><span class="v" id="rLeads">500</span></div>
      <div class="row"><span class="k">Site visits needed</span><span class="v" id="rVisits">100</span></div>
      <div class="row"><span class="k">Cost per site visit</span><span class="v" id="rCpv">₹2,000</span></div>
      <div class="row"><span class="k">Ad cost per unit sold</span><span class="v" id="rCpb">₹20,000</span></div>
      <div class="row"><span class="k">Ad cost as a share of sales</span><span class="v" id="rShare">0.5%</span></div>
      <a class="btn btn-primary" id="rWa" href="{wa(wa_text)}" style="margin-top:16px;width:100%;text-align:center">Send this plan on WhatsApp</a>
    </div>
  </div>
  <p class="note" style="margin-top:14px">The starting numbers are examples to show the method, not a promise. Use your own past results if you have them. Agency fees, shoots and commission are extra. The biggest saving usually comes from calling faster, because more leads turn into visits at the same ad cost.</p>
</div></section>

<section><div class="wrap">
  <span class="tag">Maharashtra rules</span>
  <h2>What must a real estate ad in Maharashtra show?</h2>
  <p class="lead">For a registered project, three things: the <b>MahaRERA registration number</b>, a <b>QR code that scans</b>, and <b>MahaRERA's website address</b>.</p>
  <div class="grid g2" style="margin-top:14px">
    <div class="card"><h3>Before you publish, check</h3><ul class="ticks">
      <li>The number belongs to this exact project or phase</li>
      <li>The QR code opens that project's MahaRERA page. Scan it yourself</li>
      <li>All three sit in the top right part of the ad</li>
      <li>Their text is at least as large as your phone number and address</li>
      <li>They are in clear, dark colour, not a pale shade</li>
      <li>Agents also show their own MahaRERA agent number</li>
    </ul></div>
    <div class="card"><h3>Where it applies</h3><p>Newspapers, leaflets, hoardings and brochures, and also <b>social media and WhatsApp</b>. That includes your Instagram ad image and the brochure you forward.</p><p style="margin-top:10px">A breach can bring a penalty of up to <b>₹50,000</b>, with 10 days to correct the ad.</p></div>
  </div>
  <p class="note" style="margin-top:12px">Sources: reports of MahaRERA's order of 8 April 2025 by <a href="https://www.punekarnews.in/?p=202964" rel="noopener">Punekar News</a> and <a href="https://desaidiwanji.com/insights/articles/transparency-first-maharera-enforces-stricter-rules-for-real-estate-advertising" rel="noopener">Desai &amp; Diwanji</a>. This is general information, not legal advice. Check the current order on MahaRERA's website or with your lawyer.</p>
</div></section>

<section class="alt"><div class="wrap">
  <span class="tag">90-day plan</span>
  <h2>How do you market a new project in 90 days?</h2>
  <div class="steps" style="margin-top:14px">
    <div class="step"><h3>Days 1–15: get ready to receive buyers</h3><p>One project page with price, map, approvals, photos, MahaRERA number and a WhatsApp button. Shoot one walkthrough video. Decide who calls new leads, and how fast.</p></div>
    <div class="step"><h3>Days 16–30: launch one channel</h3><p>Run three different ads: one on location, one on price, one on lifestyle or investment. Ask budget and timeline in the form.</p></div>
    <div class="step"><h3>Days 31–60: follow the visits, not the leads</h3><p>Mark every lead as junk, interested, visited or booked. Stop the ads that bring no visits, even if their leads are cheap.</p></div>
    <div class="step"><h3>Days 61–90: add the second channel</h3><p>Show ads again to people who watched the video or opened the page. Add Google Search for your area and project name. Publish one area page for free Google traffic.</p></div>
  </div>
</div></section>

<section><div class="wrap">
  <span class="tag">For agents and channel partners</span>
  <h2>How should real estate agents use digital marketing?</h2>
  <p class="lead">An agent sells trust in one area, not one project. So the plan is different from a builder's.</p>
  <div class="table-wrap" style="margin-top:16px" tabindex="0" role="region" aria-label="Builder and agent comparison"><table class="data stack">
    <thead><tr><th>Step</th><th>Builder</th><th>Agent or channel partner</th></tr></thead>
    <tbody>
    <tr><td data-label="Step"><b>What to promote</b></td><td data-label="Builder">One project at a time</td><td data-label="Agent">One area and your name</td></tr>
    <tr><td data-label="Step"><b>Best first content</b></td><td data-label="Builder">Site walkthrough and progress video</td><td data-label="Agent">\u201cWhat \u20b930 lakh buys in this area\u201d videos</td></tr>
    <tr><td data-label="Step"><b>Where the enquiry goes</b></td><td data-label="Builder">Form, then CRM, then a call</td><td data-label="Agent">Straight to your WhatsApp</td></tr>
    <tr><td data-label="Step"><b>Number to watch</b></td><td data-label="Builder">Cost per site visit</td><td data-label="Agent">Visits per week</td></tr>
    <tr><td data-label="Step"><b>What to show in ads</b></td><td data-label="Builder">Project MahaRERA number, QR code, website address</td><td data-label="Agent">The same, plus your agent registration number</td></tr>
    </tbody>
  </table></div>
</div></section>

{author_box(updated="31 December 2026", proof="The website study on this page was done by TechVision on 31 December 2026.")}

<section class="alt"><div class="wrap">
  <h2>Questions about real estate digital marketing</h2>
  {faq_html(faqs)}
  <p class="note" style="margin-top:16px">Read next: <a href="/real-estate-lead-generation/">real estate lead generation channels</a>, <a href="/meta-ads-real-estate-nagpur/">Meta Ads for real estate in Nagpur</a>, <a href="/google-ads-real-estate/">Google Ads for real estate</a> and <a href="/real-estate-digital-marketing-agency/">our real estate marketing agency in Nagpur</a>.</p>
</div></section>

{cta("Want this plan made for your project?", "Send your project, location and units to sell on WhatsApp. We reply with the channel to start with and a budget. Free.", wa_text, "Get my free plan")}
<script src="/assets/planner.js?v=1" defer></script>
"""
    schema = {"_crumbs": [("Home", "/"), ("Digital marketing for real estate", path)],
              "graph": [{"@type": "Article", "headline": "Digital marketing for real estate: a 2027 plan for builders and agents", "url": SITE + path,
                         "author": AUTHOR, "publisher": ORG, "datePublished": "2026-12-31", "dateModified": "2026-12-31"},
                        {"@type": "Dataset", "name": "What 22 Nagpur builder websites show buyers (December 2026)",
                         "description": "Homepages of 22 builders and developers in Nagpur opened on 31 December 2026 and checked for a visible MahaRERA number (5), price (5), Meta Pixel (5), WhatsApp link (11), tap-to-call number (15), Google Analytics or Tag Manager (17) and FAQ structured data (2).",
                         "url": SITE + path + "#study", "creator": ORG, "datePublished": "2026-12-31", "spatialCoverage": "Nagpur, Maharashtra, India", "isAccessibleForFree": True,
                         "license": "https://creativecommons.org/licenses/by/4.0/"},
                        faq_ld(faqs)]}
    return path, page(path, "Digital Marketing for Real Estate: 2027 Plan for Builders",
                      "A 2027 digital marketing plan for real estate builders and agents: a study of 22 Nagpur builder websites, a budget planner, channels and MahaRERA ad rules.",
                      body, schema, current=None, wa_text=wa_text)

if __name__ == "__main__":
    built = [meta_ads_page(), shoot_page(), cost_page(), choose_page(), junk_page(), calc_page(), leadgen_page(), agency_page(), checker_page(), google_ads_page(), nagpur_list_page(), re_list_page(), digital_marketing_page()]
    for p, html_ in built:
        write(p, html_)
    with open("/home/claude/build/pages.json", "w") as f:
        json.dump([p for p, _ in built], f)
