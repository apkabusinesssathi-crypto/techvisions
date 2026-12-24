# tools/

`gen_pages.py` builds the inner pages of ag1001.tech (Meta Ads page, shoot page, cost guide, agency checklist, junk-leads guide, lead calculator).

Run from the repo root:

    python3 tools/gen_pages.py .

It rewrites each page's `index.html`. The homepage (`index.html` at the root) is not touched.
