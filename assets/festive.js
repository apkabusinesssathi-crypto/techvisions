/* TechVision festival calendar.
   Runs on the homepage. Outside the dates below it does nothing and loads nothing.
   Dates are India time (IST), month-day. Preview any time with ?festive=christmas
   To switch everything off: set ON to false. */
(function () {
  'use strict';
  var ON = true;
  var FESTIVALS = [
    { id: 'christmas', from: '12-24', to: '12-26' },
    { id: 'newyear', from: '12-30', to: '01-03' }            // runs over the end of the year
  ];
  if (!ON) return;
  var ist = new Date(Date.now() + 19800000).toISOString().slice(5, 10);
  var ask = (/[?&]festive=([a-z-]+)/.exec(location.search) || [])[1];
  var f = FESTIVALS.filter(function (x) { return ask ? x.id === ask : x.from <= x.to ? ist >= x.from && ist <= x.to : ist >= x.from || ist <= x.to; })[0];
  if (!f) return;
  function load() {
    var s = document.createElement('script');
    s.src = '/assets/festive/' + f.id + '.js?v=1';
    s.async = true;
    document.head.appendChild(s);
  }
  // Wait until the page itself has finished, so the site is never slowed down.
  // and until the opening scene has finished.
  var seen = 0;
  function later() { if (/intro-|site-/.test(document.documentElement.className)) { seen = 1; setTimeout(later, 200); } else setTimeout(load, seen ? 250 : 1200); }
  if (document.readyState === 'complete') later(); else window.addEventListener('load', later);
})();
