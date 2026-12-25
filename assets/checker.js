/* TechVision free website checker — front end. Talks to the Cloudflare Worker. */
(function () {
  var API = 'https://techvision-site-checker.techvision-ag1001.workers.dev/check?url=';
  var WA = '917905452254';
  var ORDER = ['Basics', 'SEO', 'AEO (Google answers)', 'GEO (AI tools)', 'Getting enquiries'];
  var SHORT = { 'AEO (Google answers)': 'AEO · Google answers', 'GEO (AI tools)': 'GEO · AI tools' };

  // Why each problem costs enquiries, and how TechVision fixes it.
  var INFO = {
    https: ['Chrome shows "Not secure" next to your address, and many visitors leave.', 'We set up a free SSL certificate and force every page to open on https.'],
    speed_server: ['A slow server makes every page wait before it even starts loading.', 'We move the site to faster hosting or add caching and a CDN.'],
    weight: ['Heavy code loads slowly on mobile data, where most buyers are.', 'We remove unused code and shrink images so the page loads fast on 4G.'],
    mobile: ['Without it the site shows tiny on phones, and Google ranks it lower on mobile.', 'We make the site fully mobile-friendly and test it on real phone sizes.'],
    indexable: ['A noindex tag tells Google not to show this page at all.', 'We remove the tag and request indexing in Google Search Console.'],
    firewall: ['If your protection blocks tools, it may also block Google, Bing or AI crawlers.', 'We set the firewall so real crawlers get in and only spam bots are blocked.'],
    title: ['The title is the blue headline in Google. A missing or weak one gets fewer clicks.', 'We write titles from what buyers actually search, with your service and city.'],
    desc: ['Without a description, Google picks random text, so fewer people click.', 'We write a clear description that says what you offer, where, and why to click.'],
    h1: ['Google and AI tools use the main heading to understand what the page is about.', 'We fix the headings so each page has one clear main heading.'],
    canonical: ['Without it, Google may split your ranking across duplicate versions of the page.', 'We add canonical tags across the site.'],
    alt: ['Google cannot see images, so pictures without descriptions bring no search traffic.', 'We add short, useful descriptions to every image.'],
    sitemap: ['Google may miss pages it cannot find in a sitemap.', 'We create a sitemap and submit it in Google Search Console and Bing.'],
    robots: ['Search engines expect this file to know what to crawl.', 'We add a correct robots.txt that points to your sitemap.'],
    lang: ['Google may show the page to the wrong audience.', 'We set the right language for India (en-IN).'],
    og: ['Links shared on WhatsApp show a blank box instead of a photo and title.', 'We set a proper preview image and title for WhatsApp and Facebook shares.'],
    schema: ['Google and AI tools cannot reliably read your name, address, phone and services.', 'We add business schema code so Google and AI tools know exactly who you are.'],
    faq: ['Google cannot show your answers directly in results or AI Overviews.', 'We write FAQs from real buyer questions and add FAQ schema.'],
    qheads: ['AI tools quote pages whose headings match the questions people ask.', 'We rewrite headings as buyer questions with the answer right below.'],
    words: ['Thin pages rarely rank, and AI tools have nothing to quote.', 'We add useful content: prices, process, locations, results and FAQs.'],
    aibots: ['ChatGPT, Claude, Perplexity and Gemini cannot read or recommend you.', 'We open your robots.txt to AI crawlers and check they can read every page.'],
    llms: ['AI tools have no simple summary of your business to rely on.', 'We write an llms.txt that describes you, your services and key pages.'],
    dated: ['AI tools and Google prefer information that is clearly current.', 'We add visible "Updated" dates and keep key pages fresh.'],
    author: ['Buyers and AI tools trust pages that show a real person behind them.', 'We add a founder or team section with a short, real bio.'],
    wa: ['In India, most enquiries start on WhatsApp. No button means lost leads.', 'We add a WhatsApp button with a pre-filled message on every page.'],
    tel: ['Mobile visitors cannot call you in one tap.', 'We make every phone number tappable.'],
    form: ['Visitors who will not call have no easy way to leave their number.', 'We add a short enquiry form that sends leads straight to you or your CRM.'],
    ga: ['You cannot see how many people visit or which pages bring enquiries.', 'We install Google Analytics with enquiry tracking.'],
    pixel: ['Facebook and Instagram ads cannot retarget your visitors.', 'We install the Meta Pixel so ads can find people like your visitors.']
  };

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function verdict(s) {
    if (s >= 85) return ['Strong', 'good'];
    if (s >= 65) return ['Needs work', 'mid'];
    return ['Losing enquiries', 'bad'];
  }
  function track(name, params) { try { if (window.gtag) gtag('event', name, params || {}); } catch (e) {} }
  function waLink(text) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text); }

  function scoreCard(data) {
    var v = data.partial ? ['Partial check: not scored', 'part'] : verdict(data.score);
    var card = el('div', 'chk-score');
    var main = el('div', 'chk-score-main');
    var ring = el('div', 'chk-ring ' + v[1]);
    ring.style.setProperty('--p', data.partial ? 0 : data.score);
    var rin = el('div', 'chk-ring-in');
    rin.appendChild(el('b', null, data.partial ? '–' : String(data.score)));
    rin.appendChild(el('span', null, data.partial ? 'not scored' : 'out of 100'));
    ring.appendChild(rin);
    main.appendChild(ring);
    var sum = el('div', 'chk-sum');
    sum.appendChild(el('p', 'chk-verdict ' + v[1], v[0]));
    var host = data.url; try { host = new URL(data.url).hostname; } catch (e) {}
    sum.appendChild(el('p', 'chk-url', host));
    var counts = el('div', 'chk-counts');
    [['fail', data.counts.fail, 'problems'], ['warn', data.counts.warn, 'to improve'], ['pass', data.counts.pass, 'passed']].forEach(function (x) {
      var c = el('span', 'chk-count ' + x[0]); c.appendChild(el('b', null, String(x[1]))); c.appendChild(document.createTextNode(' ' + x[2])); counts.appendChild(c);
    });
    sum.appendChild(counts);
    main.appendChild(sum);
    card.appendChild(main);
    var tiles = el('div', 'chk-tiles');
    ORDER.forEach(function (g) {
      if (data.groupScores[g] == null) return;
      var s = data.groupScores[g], vv = verdict(s);
      var t = el('div', 'chk-tile ' + vv[1]);
      t.appendChild(el('span', 'k', SHORT[g] || g));
      t.appendChild(el('b', null, String(s)));
      var bar = el('span', 'bar'); var i = el('i'); i.style.width = s + '%'; bar.appendChild(i); t.appendChild(bar);
      tiles.appendChild(t);
    });
    if (!data.partial) card.appendChild(tiles);
    return card;
  }

  function issueCard(c) {
    var info = INFO[c.id] || ['This lowers how Google, AI tools or visitors see your site.', 'We fix this as part of our website and SEO setup.'];
    var li = el('li', 'chk-issue ' + c.status);
    var head = el('div', 'chk-issue-head');
    head.appendChild(el('span', 'chk-badge ' + c.status, c.status === 'fail' ? 'Problem' : 'Improve'));
    head.appendChild(el('h4', null, c.label));
    head.appendChild(el('span', 'chk-group', c.group));
    li.appendChild(head);
    var cols = el('div', 'chk-cols');
    var b1 = el('div', 'chk-box prob');
    b1.appendChild(el('span', 'chk-box-k', '1 · Problem'));
    b1.appendChild(el('p', 'chk-found', 'Found: ' + c.found));
    b1.appendChild(el('p', null, info[0]));
    var b2 = el('div', 'chk-box sol');
    b2.appendChild(el('span', 'chk-box-k', '2 · Solution'));
    b2.appendChild(el('p', null, c.fix));
    var b3 = el('div', 'chk-box tv');
    b3.appendChild(el('span', 'chk-box-k', '3 · How TechVision fixes it'));
    b3.appendChild(el('p', null, info[1]));
    cols.appendChild(b1); cols.appendChild(b2); cols.appendChild(b3);
    li.appendChild(cols);
    return li;
  }

  function render(box, data, context) {
    box.innerHTML = '';
    var problems = data.checks.filter(function (c) { return c.status !== 'pass'; });
    problems.sort(function (a, b) { return (a.status === 'fail' ? 0 : 1) - (b.status === 'fail' ? 0 : 1); });

    box.appendChild(scoreCard(data));

    if (data.partial) {
      var pb = el('div', 'chk-partial');
      pb.appendChild(el('b', null, 'Partial report: '));
      pb.appendChild(document.createTextNode('this website blocked our checker, so we could check only ' + data.checks.length + ' of 27 items and we do not give it a score. Send it on WhatsApp and we will check it by hand.'));
      box.appendChild(pb);
    }

    if (problems.length) {
      box.appendChild(el('h3', 'chk-h', 'What to fix first'));
      var list = el('ol', 'chk-list');
      problems.forEach(function (c, i) { var li = issueCard(c); if (i >= 5) li.hidden = true; list.appendChild(li); });
      box.appendChild(list);
      if (problems.length > 5) {
        var more = el('button', 'btn btn-ghost chk-more', 'Show all ' + problems.length + ' issues');
        more.type = 'button';
        more.addEventListener('click', function () {
          list.querySelectorAll('li[hidden]').forEach(function (x) { x.hidden = false; });
          more.remove();
          track('site_check_show_all', { page_context: context });
        });
        box.appendChild(more);
      }
    } else {
      box.appendChild(el('p', 'chk-allgood', 'No problems found in these checks. Next step: content and ads that bring buyers.'));
    }

    var passed = data.checks.filter(function (c) { return c.status === 'pass'; });
    if (passed.length) {
      var d = el('details', 'chk-passed');
      d.appendChild(el('summary', null, 'Show the ' + passed.length + ' checks this site passed'));
      var ul = el('ul');
      passed.forEach(function (c) { ul.appendChild(el('li', null, c.label + ' — ' + c.found)); });
      d.appendChild(ul);
      box.appendChild(d);
    }

    var note = el('p', 'note chk-note');
    note.appendChild(document.createTextNode('This reads the code of one page the way crawlers do, so buttons or tracking added later by scripts may show as missing. For loading speed on a real phone, also run '));
    var a = el('a', null, 'Google PageSpeed Insights');
    a.href = 'https://pagespeed.web.dev/analysis?url=' + encodeURIComponent(data.url);
    a.target = '_blank'; a.rel = 'noopener';
    note.appendChild(a);
    note.appendChild(document.createTextNode('.'));
    box.appendChild(note);

    var helpTxt = context === 'google'
      ? 'Before you spend on Google Ads, these problems cost you clicks and enquiries. We fix the page, build the landing page and set up the campaign.'
      : 'We fix all of these for you and build pages that bring enquiries from Google, AI tools and ads.';
    var help = el('div', 'chk-help');
    var hl = el('div');
    hl.appendChild(el('h3', null, problems.length ? 'Want TechVision to fix these ' + problems.length + ' issues?' : 'Want more enquiries from this website?'));
    hl.appendChild(el('p', null, helpTxt));
    help.appendChild(hl);
    var btn = el('a', 'btn btn-primary', 'Send me this report on WhatsApp');
    btn.href = waLink('Hi TechVision! I checked ' + data.url + ' on your free website checker. Score: ' + data.score + '/100, ' + data.counts.fail + ' problems, ' + data.counts.warn + ' to improve. Please help me fix them.');
    btn.addEventListener('click', function () { track('site_check_whatsapp', { score: data.score, page_context: context }); });
    help.appendChild(btn);
    box.appendChild(help);
  }

  function showError(box, msg, url) {
    box.innerHTML = '';
    box.appendChild(el('p', 'chk-error', msg));
    var eb = el('a', 'btn btn-ghost', 'Check it by hand on WhatsApp');
    eb.href = waLink('Hi TechVision! Your free checker could not read ' + url + '. Please check this website for me.');
    eb.style.marginTop = '12px';
    box.appendChild(eb);
  }

  function init(form) {
    var input = form.querySelector('input');
    var button = form.querySelector('button');
    var box = document.getElementById(form.getAttribute('data-out'));
    var context = form.getAttribute('data-context') || 'checker';
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var url = (input.value || '').trim();
      if (!url) { input.focus(); return; }
      button.disabled = true; button.textContent = 'Checking…';
      box.hidden = false; box.innerHTML = '';
      box.appendChild(el('p', 'chk-loading', 'Reading the page, robots.txt, sitemap and llms.txt… this takes 5–20 seconds.'));
      box.setAttribute('aria-busy', 'true');
      fetch(API + encodeURIComponent(url), { cache: 'no-store' })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (data.error) {
            showError(box, data.parked ? data.error + ' Check that you typed the right address.' : data.error + ' Check the address and try again, or send it to us and we will check it by hand.', url);
            track(data.parked ? 'site_check_parked' : 'site_check_error', { page_context: context });
            return;
          }
          render(box, data, context);
          track('site_check', { score: data.score, page_context: context, partial: !!data.partial });
          box.scrollIntoView({ behavior: 'smooth', block: 'start' });
        })
        .catch(function () {
          showError(box, 'The checker could not be reached right now. Please try again in a minute.', url);
        })
        .then(function () { button.disabled = false; button.textContent = 'Check my website'; box.removeAttribute('aria-busy'); });
    });
  }

  document.querySelectorAll('form.chk-form').forEach(init);
})();
