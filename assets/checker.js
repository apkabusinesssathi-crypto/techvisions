/* TechVision free website checker — front end. Talks to the Cloudflare Worker. */
(function () {
  var API = 'https://techvision-site-checker.techvision-ag1001.workers.dev/check?url=';
  var WA = '917905452254';
  var ORDER = ['Basics', 'SEO', 'AEO (Google answers)', 'GEO (AI tools)', 'Getting enquiries'];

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

  function render(box, data, context) {
    box.innerHTML = '';
    var v = verdict(data.score);
    var problems = data.checks.filter(function (c) { return c.status !== 'pass'; });
    problems.sort(function (a, b) { return (a.status === 'fail' ? 0 : 1) - (b.status === 'fail' ? 0 : 1); });

    // Summary
    var top = el('div', 'chk-top');
    var ring = el('div', 'chk-ring ' + v[1]);
    ring.style.setProperty('--p', data.score);
    var rin = el('div', 'chk-ring-in');
    rin.appendChild(el('b', null, String(data.score)));
    rin.appendChild(el('span', null, 'out of 100'));
    ring.appendChild(rin);
    top.appendChild(ring);
    var sum = el('div', 'chk-sum');
    sum.appendChild(el('p', 'chk-verdict ' + v[1], v[0]));
    var host = data.url; try { host = new URL(data.url).hostname; } catch (e) {}
    sum.appendChild(el('p', 'chk-url', host));
    sum.appendChild(el('p', 'chk-counts', data.counts.fail + ' problems · ' + data.counts.warn + ' to improve · ' + data.counts.pass + ' passed'));
    var bars = el('div', 'chk-bars');
    ORDER.forEach(function (g) {
      if (data.groupScores[g] == null) return;
      var row = el('div', 'chk-bar');
      row.appendChild(el('span', 'k', g));
      var track_ = el('span', 't'); var fill = el('i', verdict(data.groupScores[g])[1]); fill.style.width = data.groupScores[g] + '%'; track_.appendChild(fill);
      row.appendChild(track_);
      row.appendChild(el('span', 'v', data.groupScores[g]));
      bars.appendChild(row);
    });
    sum.appendChild(bars);
    top.appendChild(sum);
    box.appendChild(top);

    // Problems
    if (problems.length) {
      box.appendChild(el('h3', 'chk-h', 'What to fix first'));
      var list = el('ol', 'chk-list');
      problems.forEach(function (c, i) {
        var li = el('li', 'chk-item ' + c.status);
        var head = el('div', 'chk-item-head');
        head.appendChild(el('span', 'chk-badge ' + c.status, c.status === 'fail' ? 'Problem' : 'Improve'));
        head.appendChild(el('b', null, c.label));
        head.appendChild(el('span', 'chk-group', c.group));
        li.appendChild(head);
        li.appendChild(el('p', 'chk-found', 'Found: ' + c.found));
        li.appendChild(el('p', 'chk-fix', 'How to fix: ' + c.fix));
        if (i >= 6) li.hidden = true;
        list.appendChild(li);
      });
      box.appendChild(list);
      if (problems.length > 6) {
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
      box.appendChild(el('p', 'chk-allgood', 'No problems found in these checks. Next step: real content and ads that bring buyers.'));
    }

    // Passed
    var passed = data.checks.filter(function (c) { return c.status === 'pass'; });
    if (passed.length) {
      var d = el('details', 'chk-passed');
      d.appendChild(el('summary', null, 'Show the ' + passed.length + ' checks this page passed'));
      var ul = el('ul');
      passed.forEach(function (c) { ul.appendChild(el('li', null, c.label + ' — ' + c.found)); });
      d.appendChild(ul);
      box.appendChild(d);
    }

    // Speed note
    var note = el('p', 'note chk-note');
    note.appendChild(document.createTextNode('This checks one page as Google and AI tools read it. For full loading speed on a phone, also run '));
    var a = el('a', null, 'Google PageSpeed Insights');
    a.href = 'https://pagespeed.web.dev/analysis?url=' + encodeURIComponent(data.url);
    a.target = '_blank'; a.rel = 'noopener';
    note.appendChild(a);
    note.appendChild(document.createTextNode('.'));
    box.appendChild(note);

    // Help CTA
    var helpTxt = context === 'google'
      ? 'Before you spend on Google Ads, these problems cost you clicks and enquiries. We fix the page, build the landing page and set up the campaign.'
      : 'We fix these for you: titles, schema, FAQs, llms.txt, AI-bot access, WhatsApp and tracking — and build pages that bring enquiries.';
    var help = el('div', 'chk-help');
    var hl = el('div');
    hl.appendChild(el('h3', null, problems.length ? 'Want TechVision to fix these ' + problems.length + ' issues?' : 'Want more enquiries from this website?'));
    hl.appendChild(el('p', null, helpTxt));
    help.appendChild(hl);
    var btn = el('a', 'btn btn-primary', 'Send me this report on WhatsApp');
    var msg = 'Hi TechVision! I checked ' + data.url + ' on your free website checker. Score: ' + data.score + '/100, ' + data.counts.fail + ' problems, ' + data.counts.warn + ' to improve. Please help me fix them.';
    btn.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
    btn.addEventListener('click', function () { track('site_check_whatsapp', { score: data.score, page_context: context }); });
    help.appendChild(btn);
    box.appendChild(help);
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
      box.appendChild(el('p', 'chk-loading', 'Reading the page, robots.txt, sitemap and llms.txt… this takes 5–15 seconds.'));
      box.setAttribute('aria-busy', 'true');
      fetch(API + encodeURIComponent(url), { cache: 'no-store' })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (data.error) {
            box.innerHTML = '';
            box.appendChild(el('p', 'chk-error', data.blocked ? data.error + ' Try your own website or a competitor\'s, or send this one to us and we will check it by hand.' : data.error + ' Check the address and try again, or send it to us on WhatsApp and we will check it by hand.'));
            var eb = el('a', 'btn btn-ghost', 'Check it by hand on WhatsApp');
            eb.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent('Hi TechVision! Your free checker could not read ' + url + '. Please check this website for me.');
            eb.style.marginTop = '12px';
            box.appendChild(eb);
            track('site_check_error', { page_context: context });
            return;
          }
          render(box, data, context);
          track('site_check', { score: data.score, page_context: context });
          box.scrollIntoView({ behavior: 'smooth', block: 'start' });
        })
        .catch(function () {
          box.innerHTML = '';
          box.appendChild(el('p', 'chk-error', 'The checker could not be reached right now. Please try again in a minute.'));
        })
        .then(function () { button.disabled = false; button.textContent = 'Check my website'; box.removeAttribute('aria-busy'); });
    });
  }

  document.querySelectorAll('form.chk-form').forEach(init);
})();
