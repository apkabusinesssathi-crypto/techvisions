/* Shared script for TechVision inner pages: GA4, lead-click events, mobile menu.
   Same GA4 property and event names as the homepage. */
(function () {
  var GA_ID = 'G-9WZXVV1ZJE';
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { dataLayer.push(arguments); };
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  gtag('js', new Date());
  gtag('config', GA_ID);

  function send(name, p) { window.gtag('event', name, p || {}); }
  function sec(el) {
    if (!el || !el.closest) return '';
    var s = el.closest('section[id]') || el.closest('header, footer, [id]');
    return s ? (s.id || s.tagName.toLowerCase()) : '';
  }
  function label(el) { return el ? (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60) : ''; }
  var page = location.pathname;

  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('a') : null;
    if (!el) return;
    var h = el.getAttribute('href') || '';
    if (h.indexOf('wa.me/') !== -1) {
      var t = ''; try { t = decodeURIComponent((h.split('text=')[1] || '').replace(/\+/g, ' ')); } catch (x) {}
      var m = t.match(/in the (\w+) plan/i);
      var p = { section: sec(el), plan: m ? m[1] : '', link_text: label(el), page: page };
      send('whatsapp_click', p);
      send('generate_lead', { method: 'whatsapp', section: p.section, plan: p.plan, page: page });
    } else if (h.indexOf('tel:') === 0) {
      send('phone_click', { section: sec(el), page: page });
      send('generate_lead', { method: 'phone', section: sec(el), page: page });
    } else if (h.indexOf('mailto:') === 0) {
      send('email_click', { section: sec(el), page: page });
    } else if (h.indexOf('crm.ag1001.tech') !== -1) {
      send('crm_click', { section: sec(el), link_text: label(el), page: page });
    } else if (h.indexOf('calling.ag1001.tech') !== -1) {
      send('ai_calling_click', { section: sec(el), link_text: label(el), page: page });
    }
  }, true);

  var played = {};
  document.addEventListener('play', function (e) {
    var v = e.target; if (!v || v.tagName !== 'VIDEO') return;
    var src = (v.currentSrc || '').split('/').pop();
    if (played[src]) return; played[src] = 1;
    send('video_start', { video_title: src, section: sec(v), page: page });
  }, true);

  document.addEventListener('DOMContentLoaded', function () {
    var b = document.getElementById('burger'), n = document.getElementById('headNav');
    if (b && n) b.addEventListener('click', function () {
      var open = n.classList.toggle('open');
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
})();
