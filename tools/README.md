# tools/

`gen_pages.py` builds the inner pages of ag1001.tech (Meta Ads page, shoot page, cost guide, agency checklist, junk-leads guide, lead calculator).

Run from the repo root:

    python3 tools/gen_pages.py .

It rewrites each page's `index.html`. The homepage (`index.html` at the root) is not touched.

## Free website checker (Cloudflare Worker)

- `site-checker-worker.js` is the code behind /free-website-seo-checker/ and /google-ads-real-estate/.
- Live at `https://techvision-site-checker.techvision-ag1001.workers.dev/check?url=example.com`
  (Cloudflare account indiasolu@gmail.com, Worker name `techvision-site-checker`, free plan).
- Only ag1001.tech may call it from a browser (CORS). Results are cached for 1 hour per URL.
- The front end is `assets/checker.js`; it sends GA4 events `site_check`, `site_check_whatsapp`, `site_check_show_all`, `site_check_error`.
- To change the checks: edit the file, then redeploy it to the same Worker name (Cloudflare dashboard → Workers → techvision-site-checker → Edit code, paste, Deploy).

## Analytics

GA4 is loaded by `assets/pages.js` on every inner page. Do not add the GA4 snippet to the page template as well: it would load twice.

## Festival surprises

`assets/festive.js` holds the festival calendar (India dates) and loads `assets/festive/<festival>.js` on those days only. Off-season it loads nothing else.

- Preview any time: `https://ag1001.tech/?festive=christmas`
- Switch everything off: set `ON` to `false` in `assets/festive.js`
- Christmas runs 24 to 26 December every year
