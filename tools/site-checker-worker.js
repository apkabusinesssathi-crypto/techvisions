// TechVision free website checker — Cloudflare Worker
// GET /check?url=https://example.com  ->  JSON report (SEO, AEO, GEO, conversion)
// Deployed to the indiasolu@gmail.com Cloudflare account as "techvision-site-checker".

const ALLOWED_ORIGINS = ["https://ag1001.tech", "https://www.ag1001.tech", "http://localhost:8765"];
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const AI_BOTS = ["GPTBot", "ChatGPT-User", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended", "CCBot"];
const MAX_BYTES = 1500000;

function cors(origin) {
  const o = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return { "Access-Control-Allow-Origin": o, "Access-Control-Allow-Methods": "GET, OPTIONS", "Vary": "Origin" };
}

function json(data, status, origin, extra = {}) {
  return new Response(JSON.stringify(data), {
    status, headers: { "Content-Type": "application/json; charset=utf-8", ...cors(origin), ...extra },
  });
}

function badHost(h) {
  h = h.toLowerCase();
  if (h === "localhost" || h.endsWith(".localhost") || h.endsWith(".local") || h.endsWith(".internal")) return true;
  if (/^\d+\.\d+\.\d+\.\d+$/.test(h)) {
    const [a, b] = h.split(".").map(Number);
    if (a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || a >= 224) return true;
  }
  if (h.includes(":")) return true; // raw IPv6
  if (!h.includes(".")) return true;
  return false;
}

function normalise(raw) {
  raw = (raw || "").trim();
  if (!raw) return null;
  if (!/^https?:\/\//i.test(raw)) raw = "https://" + raw;
  let u;
  try { u = new URL(raw); } catch { return null; }
  if (!["http:", "https:"].includes(u.protocol)) return null;
  if (u.port && !["80", "443"].includes(u.port)) return null;
  if (u.username || u.password) return null;
  if (badHost(u.hostname)) return null;
  u.hash = "";
  return u;
}

async function get(url, ms = 10000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  const start = Date.now();
  try {
    const r = await fetch(url, { headers: { "User-Agent": UA, "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "Accept-Language": "en-IN,en;q=0.9" }, redirect: "follow", signal: ctrl.signal });
    const reader = r.body ? r.body.getReader() : null;
    let size = 0, chunks = [];
    if (reader) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.length;
        if (size > MAX_BYTES) { chunks.push(value.slice(0, value.length - (size - MAX_BYTES))); size = MAX_BYTES; reader.cancel(); break; }
        chunks.push(value);
      }
    }
    const buf = new Uint8Array(size); let off = 0;
    for (const c of chunks) { buf.set(c, off); off += c.length; }
    return { ok: r.ok, status: r.status, url: r.url, ms: Date.now() - start, type: r.headers.get("content-type") || "", text: new TextDecoder().decode(buf), bytes: size };
  } catch (e) {
    return { ok: false, status: 0, error: String(e && e.name === "AbortError" ? "timeout" : e), ms: Date.now() - start, text: "", bytes: 0 };
  } finally { clearTimeout(t); }
}

const strip = (s) => s.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const attr = (tag, name) => { const m = tag.match(new RegExp("[\\s<]" + name + "\\s*=\\s*(?:([\"'])(.*?)\\1|([^\\s\"'>]+))", "i")); return m ? (m[2] != null ? m[2] : m[3]) : null; };
function metaContent(html, key, val) {
  const re = new RegExp("<meta[^>]+" + key + "\\s*=\\s*[\"']?" + val + "(?:[\"']|(?=[\\s/>]))[^>]*>", "i");
  const m = html.match(re); return m ? attr(m[0], "content") : null;
}

function robotsBlocks(robots, agent) {
  // true if robots.txt disallows "/" for this agent (specific group wins over *)
  if (!robots) return false;
  const lines = robots.split(/\r?\n/).map((l) => l.replace(/#.*/, "").trim()).filter(Boolean);
  const groups = []; let cur = null, lastWasUA = false;
  for (const l of lines) {
    const [k, ...rest] = l.split(":"); const v = rest.join(":").trim(); const key = k.trim().toLowerCase();
    if (key === "user-agent") { if (!cur || !lastWasUA) { cur = { agents: [], rules: [] }; groups.push(cur); } cur.agents.push(v.toLowerCase()); lastWasUA = true; }
    else { lastWasUA = false; if (cur && (key === "disallow" || key === "allow")) cur.rules.push([key, v]); }
  }
  const pick = groups.find((g) => g.agents.includes(agent.toLowerCase())) || groups.find((g) => g.agents.includes("*"));
  if (!pick) return false;
  const dis = pick.rules.some(([k, v]) => k === "disallow" && v === "/");
  const allowRoot = pick.rules.some(([k, v]) => k === "allow" && (v === "/" || v === ""));
  return dis && !allowRoot;
}

function check(id, group, label, status, found, fix) { return { id, group, label, status, found, fix }; }

function realText(p) { return p.ok && /text\/(plain|markdown)/i.test(p.type) && !/<html|<body|<!doctype/i.test(p.text) && !BOT_RE.test(p.text.slice(0, 3000)); }

const PARKED_RE = /parked free|domain (?:name )?(?:is |may be )?for sale|get this domain|buy this domain|make an offer on this domain|sedoparking|parkingcrew|bodis\.com|afternic|domain parking|this domain has expired|courtesy of godaddy/i;

function isParked(p) {
  try { if (/^\/lander\/?$/i.test(new URL(p.url).pathname)) return true; } catch (e) {}
  const h = (p.text || "").slice(0, 30000);
  return PARKED_RE.test(h) || /location(?:\.href)?\s*=\s*["'][^"']*\/lander|wsimg\.com\/parking|parking-lander|["']\/lander["']/i.test(h);
}

function isBlocked(p) { return [401, 403, 429, 503].includes(p.status); }

const BOT_RE = /captcha|robot check|not a robot|automated access|verify you are human|are you a human|unusual traffic|access denied|just a moment|checking your browser|enable javascript and cookies|attention required/i;

function looksLikeBotWall(html) {
  const t = strip(html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " "));
  const words = t ? t.split(" ").length : 0;
  if (words > 400) return false;
  return BOT_RE.test(t) || (words < 40 && !/<title[^>]*>[^<]{3,}/i.test(html));
}

async function fetchPage(u) {
  const tries = [u.toString()];
  const bust = new URL(u.toString()); bust.searchParams.set("_tv", String(Date.now() % 100000)); tries.push(bust.toString());
  const alt = new URL(u.toString()); alt.hostname = alt.hostname.startsWith("www.") ? alt.hostname.slice(4) : "www." + alt.hostname; tries.push(alt.toString());
  let page;
  for (let i = 0; i < tries.length; i++) {
    page = await get(tries[i]);
    if (!isBlocked(page) && page.status !== 0) return page;
    if (page.status === 0 && i >= 1) break;
    await new Promise((r) => setTimeout(r, 900));
  }
  return page;
}

async function partialReport(u, status) {
  const origin = u.origin;
  const [robots, llms, sitemap] = await Promise.all([get(origin + "/robots.txt", 6000), get(origin + "/llms.txt", 6000), get(origin + "/sitemap.xml", 6000)]);
  const robotsTxt = realText(robots) ? robots.text : "";
  const sitemapInRobots = /sitemap:\s*\S+/i.test(robotsTxt);
  const smOk = sitemap.ok && /<urlset|<sitemapindex/i.test(sitemap.text);
  const blocked = AI_BOTS.filter((b) => robotsBlocks(robotsTxt, b));
  const c = [];
  c.push(check("https", "Basics", "Secure connection (HTTPS)", u.protocol === "https:" ? "pass" : "fail", u.protocol === "https:" ? "Yes" : "No — site loads over http", "Install an SSL certificate so the site opens on https://. Browsers mark http sites 'Not secure', and Google ranks them lower."));
  c.push(check("sitemap", "SEO", "Sitemap", smOk || sitemapInRobots ? "pass" : "warn", smOk ? "Found" : sitemapInRobots ? "Listed in robots.txt" : "Could not confirm (firewall or missing)", "Create a sitemap.xml listing all pages and submit it in Google Search Console."));
  c.push(check("robots", "SEO", "robots.txt file", robotsTxt ? "pass" : "warn", robotsTxt ? "Found" : "Not found", "Add a robots.txt that allows search engines and points to your sitemap."));
  c.push(check("aibots", "GEO (AI tools)", "AI tools allowed to read the site", !robotsTxt ? "warn" : blocked.length === 0 ? "pass" : blocked.length < 3 ? "warn" : "fail", !robotsTxt ? "Could not read robots.txt (firewall)" : blocked.length ? ("Blocked: " + blocked.join(", ")) : "ChatGPT, Claude, Perplexity and Gemini crawlers allowed", "Allow AI crawlers in robots.txt so ChatGPT, Claude, Perplexity and Gemini can read and recommend you."));
  c.push(check("llms", "GEO (AI tools)", "llms.txt (summary for AI tools)", realText(llms) && llms.text.trim().length > 50 ? "pass" : "fail", realText(llms) ? "Found" : "Not found", "Add an llms.txt file: a plain summary of who you are, what you offer and your key pages, written for AI tools."));
  c.push(check("firewall", "Basics", "Readable by tools and crawlers", "warn", "The page refused our checker (" + (typeof status === "number" ? "status " + status : status) + ")", "Make sure your firewall or bot protection still lets Google, Bing and AI crawlers in. Over-strict protection can hide a site from search and AI tools."));
  return summarise(u.toString(), c, { partial: true, blockedStatus: status });
}

function summarise(url, c, extra) {
  const w = { pass: 1, warn: 0.5, fail: 0 };
  const groups = {};
  for (const x of c) { (groups[x.group] = groups[x.group] || []).push(x); }
  const groupScores = Object.fromEntries(Object.entries(groups).map(([g, xs]) => [g, Math.round(100 * xs.reduce((s, x) => s + w[x.status], 0) / xs.length)]));
  const score = Math.round(100 * c.reduce((s, x) => s + w[x.status], 0) / c.length);
  return Object.assign({ url, checkedAt: new Date().toISOString(), score, groupScores, checks: c, counts: { pass: c.filter((x) => x.status === "pass").length, warn: c.filter((x) => x.status === "warn").length, fail: c.filter((x) => x.status === "fail").length } }, extra || {});
}

async function analyse(u) {
  const page = await fetchPage(u);
  if (page.ok && isParked(page)) return { parked: true, error: "This domain has no website. It is a parked or for-sale domain page, so there is nothing to check." };
  if (isBlocked(page)) return partialReport(u, page.status);
  if (page.ok && looksLikeBotWall(page.text)) return partialReport(u, "robot-check page");
  if (!page.ok || !/html/i.test(page.type)) {
    return { error: page.status ? ("The website answered with status " + (page.status) + (page.type && !/html/i.test(page.type) ? " (not a web page)" : "") + ".") : ("Could not reach the website (" + (page.error || "no response") + ")."), status: page.status };
  }
  const html = page.text;
  const final = new URL(page.url || u.toString());
  const origin = final.origin;
  const [robots, llms, sitemap] = await Promise.all([get(origin + "/robots.txt", 6000), get(origin + "/llms.txt", 6000), get(origin + "/sitemap.xml", 6000)]);
  const robotsTxt = realText(robots) ? robots.text : "";
  const sitemapInRobots = /sitemap:\s*\S+/i.test(robotsTxt);

  const head = (html.match(/<head[\s\S]*?<\/head>/i) || [html])[0];
  const body = (html.match(/<body[\s\S]*<\/body>/i) || [html])[0].replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<noscript[\s\S]*?<\/noscript>/gi, " ");
  const title = strip((head.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [, ""])[1]);
  const desc = metaContent(head, "name", "description") || "";
  const viewport = metaContent(head, "name", "viewport");
  const robotsMeta = (metaContent(head, "name", "robots") || "").toLowerCase();
  const canonical = (head.match(/<link[^>]+rel\s*=\s*["']?canonical\b[^>]*>/i) || [null])[0];
  const lang = attr((html.match(/<html[^>]*>/i) || [""])[0], "lang");
  const ogTitle = metaContent(head, "property", "og:title");
  const ogImage = metaContent(head, "property", "og:image");
  const h1s = [...body.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => strip(m[1])).filter(Boolean);
  const heads = [...body.matchAll(/<h([23])[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => strip(m[2])).filter(Boolean);
  const qHeads = heads.filter((h) => /\?\s*$/.test(h) || /^(what|how|why|which|when|who|is|are|can|do|does|should|kya|kaise|kyun)\b/i.test(h));
  const imgs = [...body.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  const noAlt = imgs.filter((t) => { const a = attr(t, "alt"); return a === null; }).length;
  const text = strip(body);
  const words = text ? text.split(" ").length : 0;
  const ldBlocks = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const types = new Set();
  const walk = (o) => { if (!o || typeof o !== "object") return; if (Array.isArray(o)) return o.forEach(walk); const t = o["@type"]; if (t) (Array.isArray(t) ? t : [t]).forEach((x) => types.add(String(x))); Object.values(o).forEach(walk); };
  for (const b of ldBlocks) { try { walk(JSON.parse(b.trim())); } catch { /* invalid JSON-LD */ } }
  const typeList = [...types];
  const hasOrg = typeList.some((t) => /Organization|LocalBusiness|ProfessionalService|RealEstateAgent|Corporation|Store|Restaurant|MedicalBusiness|EducationalOrganization/i.test(t));
  const hasFaq = typeList.includes("FAQPage");
  const dated = /dateModified|datePublished|article:modified_time|article:published_time/i.test(html) || /\b(updated|last updated)\b[^<]{0,40}20\d\d/i.test(text);
  const author = typeList.includes("Person") || /<meta[^>]+name\s*=\s*["']?author\b/i.test(head) || /\b(written by|author)\b/i.test(text.slice(0, 20000));
  const wa = /wa\.me\/|api\.whatsapp\.com|whatsapp:\/\//i.test(html);
  const tel = /href\s*=\s*["']?tel:/i.test(html);
  const form = /<form\b/i.test(html) || /<input[^>]+type=["']?(email|tel)/i.test(html);
  const ga = /googletagmanager\.com\/(gtag|gtm)|google-analytics\.com|gtag\(/i.test(html);
  const pixel = /connect\.facebook\.net\/[^"']*fbevents|fbq\(/i.test(html);
  const blocked = AI_BOTS.filter((b) => robotsBlocks(robotsTxt, b));
  const kb = Math.round(page.bytes / 1024);

  const c = [];
  // Basics
  c.push(check("https", "Basics", "Secure connection (HTTPS)", final.protocol === "https:" ? "pass" : "fail", final.protocol === "https:" ? "Yes" : "No — site loads over http", "Install an SSL certificate so the site opens on https://. Browsers mark http sites 'Not secure', and Google ranks them lower."));
  c.push(check("speed_server", "Basics", "Server response time", page.ms < 800 ? "pass" : page.ms < 2000 ? "warn" : "fail", ((page.ms) + " ms"), "The server is slow to answer. Better hosting, caching or a CDN usually fixes it."));
  c.push(check("weight", "Basics", "Page size (HTML)", kb < 300 ? "pass" : kb < 800 ? "warn" : "fail", ((kb) + " KB"), "The page's code is heavy. Remove unused code and inline images to load faster on mobile data."));
  c.push(check("mobile", "Basics", "Works on mobile (viewport tag)", viewport ? "pass" : "fail", viewport ? "Yes" : "Missing", "Add a mobile viewport tag. Without it the site shows tiny on phones, where most buyers are."));
  c.push(check("indexable", "Basics", "Google is allowed to show this page", robotsMeta.includes("noindex") ? "fail" : "pass", robotsMeta.includes("noindex") ? "Page says 'noindex' — hidden from Google" : "Yes", "Remove the noindex tag so Google can show the page."));
  // SEO
  c.push(check("title", "SEO", "Page title", !title ? "fail" : title.length < 25 || title.length > 70 ? "warn" : "pass", title ? ("\"" + (title.slice(0, 90)) + "\" (" + (title.length) + " characters)") : "Missing", "Write a 30–60 character title with your main service and city, e.g. 'Real Estate Marketing Agency in Nagpur | Brand'."));
  c.push(check("desc", "SEO", "Description shown in Google", !desc ? "fail" : desc.length < 70 || desc.length > 170 ? "warn" : "pass", desc ? ((desc.length) + " characters") : "Missing", "Add a 120–160 character description that says what you offer, where, and why someone should click."));
  c.push(check("h1", "SEO", "One main heading (H1)", h1s.length === 1 ? "pass" : h1s.length === 0 ? "fail" : "warn", h1s.length ? ((h1s.length) + " found: \"" + (h1s[0].slice(0, 70)) + "\"") : "None", "Use exactly one H1 that states what the page is about."));
  c.push(check("canonical", "SEO", "Canonical tag", canonical ? "pass" : "warn", canonical ? "Yes" : "Missing", "Add a canonical tag so Google knows the main version of the page and doesn't split ranking across duplicates."));
  c.push(check("alt", "SEO", "Images described for Google (alt text)", imgs.length === 0 ? "pass" : noAlt === 0 ? "pass" : noAlt <= 3 ? "warn" : "fail", imgs.length ? ((noAlt) + " of " + (imgs.length) + " images missing") : "No images", "Add short descriptions (alt text) to images so Google and screen readers understand them."));
  c.push(check("sitemap", "SEO", "Sitemap", sitemap.ok && /<urlset|<sitemapindex/i.test(sitemap.text) ? "pass" : sitemapInRobots ? "pass" : "fail", sitemap.ok ? "Found" : sitemapInRobots ? "Listed in robots.txt" : "Not found at /sitemap.xml", "Create a sitemap.xml listing all pages and submit it in Google Search Console."));
  c.push(check("robots", "SEO", "robots.txt file", robotsTxt ? "pass" : "warn", robotsTxt ? "Found" : "Not found", "Add a robots.txt that allows search engines and points to your sitemap."));
  c.push(check("lang", "SEO", "Language set", lang ? "pass" : "warn", lang || "Missing", "Set the page language (e.g. lang=\"en-IN\") so Google shows it to the right audience."));
  c.push(check("og", "SEO", "Preview when shared on WhatsApp/Facebook", ogTitle && ogImage ? "pass" : ogTitle || ogImage ? "warn" : "fail", ogTitle && ogImage ? "Title and image set" : ogTitle ? "Image missing" : ogImage ? "Title missing" : "Missing", "Add Open Graph tags so links shared on WhatsApp show a proper title and image instead of a blank box."));
  // AEO
  c.push(check("schema", "AEO (Google answers)", "Business details for Google (schema)", hasOrg ? "pass" : typeList.length ? "warn" : "fail", typeList.length ? typeList.slice(0, 8).join(", ") : "None", "Add Organization / LocalBusiness schema with name, address, phone and services so Google and AI tools understand your business."));
  c.push(check("faq", "AEO (Google answers)", "FAQ answers Google can quote", hasFaq ? "pass" : "fail", hasFaq ? "FAQ schema found" : "No FAQ schema", "Add an FAQ section answering real customer questions, with FAQ schema, so Google can show your answers directly."));
  c.push(check("qheads", "AEO (Google answers)", "Questions as headings", qHeads.length >= 3 ? "pass" : qHeads.length ? "warn" : "fail", ((qHeads.length) + " question headings"), "Write some headings as the questions customers ask (\"How much does … cost?\"), with the answer right below."));
  c.push(check("words", "AEO (Google answers)", "Enough useful text", words >= 600 ? "pass" : words >= 300 ? "warn" : "fail", ((words) + " words"), "Thin pages rarely rank or get quoted. Add real detail: prices, process, results, FAQs."));
  // GEO
  c.push(check("aibots", "GEO (AI tools)", "AI tools allowed to read the site", blocked.length === 0 ? "pass" : blocked.length < 3 ? "warn" : "fail", blocked.length ? ("Blocked: " + (blocked.join(", "))) : "ChatGPT, Claude, Perplexity and Gemini crawlers allowed", "Allow AI crawlers in robots.txt so ChatGPT, Claude, Perplexity and Gemini can read and recommend you."));
  c.push(check("llms", "GEO (AI tools)", "llms.txt (summary for AI tools)", realText(llms) && llms.text.trim().length > 50 ? "pass" : "fail", realText(llms) ? "Found" : "Not found", "Add an llms.txt file: a plain summary of who you are, what you offer and your key pages, written for AI tools."));
  c.push(check("dated", "GEO (AI tools)", "Shows when it was updated", dated ? "pass" : "warn", dated ? "Date found" : "No date found", "Show an 'Updated <month year>' line and keep it fresh. AI tools and Google prefer current information."));
  c.push(check("author", "GEO (AI tools)", "Real person or author shown", author ? "pass" : "warn", author ? "Yes" : "Not found", "Show who is behind the business (founder name, short bio). It builds trust with buyers and AI tools."));
  // Conversion
  c.push(check("wa", "Getting enquiries", "WhatsApp button", wa ? "pass" : "fail", wa ? "Yes" : "Missing", "Add a WhatsApp button with a pre-filled message. In India it's the easiest way for a visitor to enquire."));
  c.push(check("tel", "Getting enquiries", "Click-to-call link", tel ? "pass" : "warn", tel ? "Yes" : "Missing", "Make the phone number tappable (tel: link) so mobile visitors can call in one tap."));
  c.push(check("form", "Getting enquiries", "Enquiry form", form ? "pass" : "warn", form ? "Yes" : "Not found", "Add a short enquiry form (name, phone, one qualifying question) for visitors who won't call."));
  c.push(check("ga", "Getting enquiries", "Visitor tracking (Google Analytics)", ga ? "pass" : "fail", ga ? "Yes" : "Not found", "Install Google Analytics so you know how many people visit and which pages bring enquiries."));
  c.push(check("pixel", "Getting enquiries", "Meta Pixel (for Facebook/Instagram ads)", pixel ? "pass" : "warn", pixel ? "Yes" : "Not found", "Install the Meta Pixel so Facebook and Instagram ads can retarget visitors and find similar buyers."));

  const fu = new URL(final.toString()); fu.searchParams.delete("_tv");
  return summarise(fu.toString(), c);
}

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
    const url = new URL(request.url);
    if (url.pathname === "/" ) return json({ ok: true, service: "TechVision website checker", use: "/check?url=example.com" }, 200, origin);
    if (url.pathname !== "/check" || request.method !== "GET") return json({ error: "Not found" }, 404, origin);
    const target = normalise(url.searchParams.get("url"));
    if (!target) return json({ error: "Please enter a valid public website address, like example.com" }, 400, origin);

    const cacheKey = new Request("https://cache.techvision/v4/check?u=" + encodeURIComponent(target.toString()));
    const cache = caches.default;
    const hit = await cache.match(cacheKey);
    if (hit) { const body = await hit.text(); return new Response(body, { headers: { "Content-Type": "application/json; charset=utf-8", "X-Cache": "HIT", ...cors(origin) } }); }

    let report;
    try { report = await analyse(target); } catch (e) { report = { error: "Something went wrong while checking this website. Please try again." }; }
    const status = report.error ? 422 : 200;
    const res = json(report, status, origin, { "Cache-Control": status === 200 ? "public, max-age=900" : "no-store" });
    if (status === 200) ctx.waitUntil(cache.put(cacheKey, res.clone()));
    return res;
  },
};
