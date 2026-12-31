/* Sales planner: from units to sell, back to visits, leads and ad budget. */
(function () {
  var $ = function (i) { return document.getElementById(i); };
  if (!$('pUnits')) return;
  function num(i, d) { var e = $(i), v = parseFloat(e.value), lo = +e.min, hi = +e.max; return isFinite(v) && v > 0 ? Math.min(hi, Math.max(lo, v)) : d; }
  function rs(n) { return '\u20b9' + Math.round(n).toLocaleString('en-IN'); }
  var used = false;
  function run() {
    var u = num('pUnits', 10), m = num('pMonths', 6), p = num('pPrice', 40) * 100000, c = num('pCpl', 400), v = num('pVisit', 20) / 100, b = num('pBook', 10) / 100;
    var visits = Math.ceil(u / b - 1e-9), leads = Math.ceil(visits / v - 1e-9), total = leads * c, share = total / (u * p) * 100;
    $('rMonth').textContent = rs(total / m); $('rTotal').textContent = rs(total); $('rLeads').textContent = leads.toLocaleString('en-IN'); $('rVisits').textContent = visits.toLocaleString('en-IN');
    $('rCpv').textContent = rs(c / v); $('rCpb').textContent = rs(total / u); $('rShare').textContent = (share < 0.1 ? share.toFixed(2) : share.toFixed(1)) + '%';
    $('rWa').href = 'https://wa.me/917905452254?text=' + encodeURIComponent('Hi TechVision! I used your planner. I want to sell ' + u + ' units in ' + m + ' months at about ' + rs(p) + ' each. It shows ' + rs(total / m) + ' ad budget a month, ' + leads + ' leads and ' + visits + ' site visits. My project and location: ___');
  }
  ['pUnits', 'pMonths', 'pPrice', 'pCpl', 'pVisit', 'pBook'].forEach(function (i) { $(i).addEventListener('input', function () { run(); if (!used && window.gtag) { used = true; gtag('event', 'planner_used'); } }); });
  run();
})();
