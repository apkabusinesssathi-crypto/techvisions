/* New Year on the homepage: a rocket writes "2027" over the top of the page, then a small card invites people to
   make a wish with their name (/new-year/) or play the fireworks game. Loaded by /assets/festive.js only on its dates. */
(function () {
  'use strict';
  if (document.getElementById('tv-newyear')) return;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, day = new Date(Date.now() + 19800000).toISOString().slice(0, 10), ask = /festive=/.test(location.search);
  function get(s, k) { try { return s.getItem(k); } catch (e) { return null; } } function put(s, k, v) { try { s.setItem(k, v); } catch (e) {} }
  function track(n, p) { if (window.gtag) gtag('event', n, Object.assign({ festival: 'newyear' }, p || {})); }
  var rnd = function (a, b) { return a + Math.random() * (b - a); };
  var host = document.createElement('div'); host.id = 'tv-newyear'; var root = host.attachShadow({ mode: 'open' });
  root.innerHTML = '<style>' +
    ':host{all:initial;position:fixed;inset:0;z-index:900;pointer-events:none;font-family:"Plus Jakarta Sans","Inter",system-ui,sans-serif}*{box-sizing:border-box;margin:0}[hidden]{display:none!important}' +
    'canvas{position:absolute;inset:0;width:100%;height:100%}button,a{font:inherit;color:inherit;cursor:pointer;border:0;background:none;text-decoration:none;-webkit-tap-highlight-color:transparent}' +
    ':focus-visible{outline:3px solid #FFC83D;outline-offset:3px}' +
    '.night{position:absolute;inset:0;pointer-events:auto;cursor:pointer;background:linear-gradient(#050817f5,#0C1440f2 45%,#2B2766f0 78%,#6E3F78ee);opacity:0;transition:opacity .5s}.night.on{opacity:1}.night p{position:absolute;left:0;right:0;top:calc(min(40%,330px) + min(18vw,142px));text-align:center;color:#FFF1C2;font-size:clamp(21px,5.6vw,34px);font-weight:800;letter-spacing:-.02em;opacity:0;transform:translateY(24px) scale(.9);transition:opacity .5s,transform .6s cubic-bezier(.2,1.5,.4,1)}.night.say p{opacity:1;transform:none}' +
    '.box{position:absolute;right:88px;bottom:22px;pointer-events:auto;color:#F4F1E8}' +
    '.card{position:relative;width:min(340px,calc(100vw - 28px));border-radius:22px;overflow:hidden;background:linear-gradient(#070B1E,#1B1F5C 62%,#6E3F78);padding:18px 16px 16px;box-shadow:0 24px 60px -12px rgba(10,14,40,.6);animation:in .6s cubic-bezier(.2,1.3,.4,1) both;transform-origin:50% 100%}@keyframes in{from{transform:translateY(40px) scale(.7);opacity:0}}' +
    '.sky{position:absolute;right:-58px;top:-58px;width:180px;height:180px}.sky path{stroke-linecap:round;fill:none;stroke-width:3;stroke-dasharray:44;animation:fw 2.4s ease-out infinite}@keyframes fw{0%{stroke-dashoffset:44;opacity:1}45%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:-44;opacity:0}}' +
    '.when{font-size:14px;font-weight:700;color:#FFC83D;font-variant-numeric:tabular-nums}.card h2{position:relative;font-size:21px;line-height:1.22;font-weight:800;letter-spacing:-.02em;margin:5px 58px 5px 0}.card p{position:relative;font-size:14.500px;line-height:1.45;color:#D5DAF5}' +
    '.go{display:grid;grid-template-columns:1.250fr 1fr;gap:9px;margin-top:13px;position:relative}.go a{display:grid;place-items:center;min-height:48px;border-radius:13px;font-size:15.500px;font-weight:800;text-align:center;padding:4px 8px}.a{background:#FFC83D;color:#221500}.b{background:rgba(255,255,255,.16);color:#fff}.go a:hover{filter:brightness(1.080)}' +
    '.x{position:absolute;right:8px;top:8px;width:40px;height:40px;border-radius:50%;background:rgba(5,8,23,.6);color:#fff;display:grid;place-items:center;z-index:2;padding:0}' +
    '.pill{display:flex;align-items:center;gap:8px;min-height:48px;padding:0 16px 0 11px;border-radius:99px;background:#0C1440;font-size:14.500px;font-weight:800;box-shadow:0 10px 26px -6px rgba(10,14,40,.55);font-variant-numeric:tabular-nums;animation:in .45s cubic-bezier(.2,1.3,.4,1) both}.pill svg{width:26px;height:26px}' +
    '@media(max-width:900px){.box{right:auto;left:14px;bottom:88px}}@media(max-height:480px){.card p{display:none}.box{bottom:14px}}@media(prefers-reduced-motion:reduce){*{animation:none!important}.sky path{stroke-dasharray:none}}' +
    '</style><div class="night" hidden><p>Happy New Year from TechVision</p></div><canvas hidden></canvas><div class="box"></div>';
  document.body.appendChild(host);
  var box = root.querySelector('.box'), cv = root.querySelector('canvas');

  /* countdown to midnight, India time */
  var T = Date.UTC(2026, 11, 31, 18, 30);
  function left() { var s = Math.floor((T - Date.now()) / 1000); if (s <= 0) return null; var d = s / 86400 | 0, h = s % 86400 / 3600 | 0, m = s % 3600 / 60 | 0, z = function (n) { return (n < 10 ? '0' : '') + n; }; return d ? d + 'd ' + h + 'h ' + z(m) + 'm' : z(h) + ':' + z(m) + ':' + z(s % 60); }
  function clock() { var l = left(), w = root.querySelector('[data-t]'); if (w) w.textContent = w.dataset.t === 'long' ? (l ? '2027 starts in ' + l : 'Happy New Year 2027') : (l ? '2027 in ' + l : 'Happy New Year'); }
  setInterval(clock, 1000);
  var rays = ''; for (var i = 0; i < 14; i++) { var a = i / 14 * 6.283; rays += '<path stroke="' + ['#FFC83D', '#FF6B4A', '#FFB7D2'][i % 3] + '" d="M' + (85 + Math.cos(a) * 18).toFixed(1) + ' ' + (85 + Math.sin(a) * 18).toFixed(1) + 'L' + (85 + Math.cos(a) * 60).toFixed(1) + ' ' + (85 + Math.sin(a) * 60).toFixed(1) + '"/>'; }
  var X = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>';
  function card() {
    box.innerHTML = '<div class="card" role="region" aria-label="New Year from TechVision"><svg class="sky" viewBox="0 0 170 170" aria-hidden="true">' + rays + '</svg><button class="x" type="button" aria-label="Close">' + X + '</button><div class="when" data-t="long"></div><h2>Write your name in New Year fireworks</h2><p>Send it on WhatsApp with your name or your shop name.</p><div class="go"><a class="a" href="/new-year/#make=1">Make my wish</a><a class="b" href="/new-year/#play=1">Play the game</a></div></div>';
    box.querySelector('.x').onclick = function () { put(localStorage, 'tvny-hide', day); track('festive_dismiss'); pill(); };
    box.querySelector('.a').onclick = function () { track('festive_open', { what: 'wish' }); }; box.querySelector('.b').onclick = function () { track('festive_open', { what: 'game' }); }; clock();
  }
  function pill() {
    box.innerHTML = '<button class="pill" type="button" aria-label="Open the New Year wish and game"><svg viewBox="0 0 26 26" aria-hidden="true"><path d="M13 2c3 3 4 5 4 8H9c0-3 1-5 4-8Z" fill="#F4F1E8"/><path d="M9 10h8v9H9z" fill="#FF6B4A"/><path d="M9 13h8v3H9z" fill="#FFC83D"/><path d="M13 19v6" stroke="#C48B52" stroke-width="2" stroke-linecap="round"/></svg><span data-t="short"></span></button>';
    box.querySelector('.pill').onclick = card; clock();
  }

  /* the sky show: one rocket, "2027" in sparks, a few bursts. Drawn over the page, touches nothing. */
  function sky(done) {
    cv.hidden = false; var W = innerWidth, H = innerHeight, D = Math.min(devicePixelRatio || 1, 2), c = cv.getContext('2d'), P = [], t0 = performance.now(), last = t0, blown = 0, ended = false, nt = root.querySelector('.night');
    nt.hidden = false; void nt.offsetWidth; nt.classList.add('on'); host.style.zIndex = 9400;
    function finish() { if (ended) return; ended = true; nt.classList.remove('on', 'say'); cv.style.transition = 'opacity .5s'; cv.style.opacity = 0; setTimeout(function () { nt.remove(); cv.remove(); host.style.zIndex = ''; done(); }, 520); }
    nt.onclick = finish; addEventListener('wheel', finish, { passive: true, once: true }); addEventListener('touchmove', finish, { passive: true, once: true }); addEventListener('keydown', finish, { once: true });
    setTimeout(function () { nt.classList.add('say'); }, 1600); setTimeout(finish, 3900);
    cv.width = W * D; cv.height = H * D; c.scale(D, D); c.lineCap = 'round';
    var C = ['#FFC83D', '#FF7A55', '#FF7FB4', '#6CCBFF'], cx = W / 2, cy = Math.min(H * .4, 330), k = Math.min(W * .82, 640);
    var o = document.createElement('canvas'), x = o.getContext('2d', { willReadFrequently: true }); o.width = k; o.height = k * .42; x.font = '800 ' + k * .4 + 'px "Plus Jakarta Sans",system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('2027', k / 2, k * .22);
    var dt = x.getImageData(0, 0, o.width, o.height).data, pts = [], st = Math.max(4, k / 95 | 0), i, j; for (j = 0; j < o.height; j += st) for (i = 0; i < o.width; i += st) if (dt[(j * o.width + i) * 4 + 3] > 120) pts.push([cx - k / 2 + i, cy - k * .21 + j]);
    function ball(bx, by, s, n, col) { for (var q = 0; q < n; q++) { var a = rnd(0, 6.283), z = rnd(-1, 1), m = Math.sqrt(1 - z * z) * s; P.push({ x: bx, y: by, vx: Math.cos(a) * m, vy: z * s, t: 0, l: rnd(.8, 1.4), c: col, w: 2.4 }); } }
    function f(now) {
      var d = Math.min(.04, (now - last) / 1000), T1 = (now - t0) / 1000; last = now; c.globalCompositeOperation = 'destination-out'; c.fillStyle = 'rgba(0,0,0,' + (Math.round(now / 16) % 8 ? .17 : .42) + ')'; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over';
      if (T1 < .95) { var e = 1 - Math.pow(1 - T1 / .95, 2), ry = H + 20 - (H + 20 - cy) * e; c.globalAlpha = 1; c.strokeStyle = C[1]; c.lineWidth = 5; c.beginPath(); c.moveTo(cx, ry + 16); c.lineTo(cx, ry); c.stroke(); P.push({ x: cx, y: ry + 14, vx: rnd(-30, 30), vy: rnd(40, 130), t: 0, l: .5, c: C[0], w: 2.4 }); }
      else if (!blown) { blown = 1; pts.forEach(function (p, q) { var a = rnd(0, 6.283), v = rnd(120, 520); P.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, l: rnd(3.900, 4.400), c: C[Math.min(3, (p[0] - cx + k / 2) / k * 4 | 0)], w: st * .62, X: p[0], Y: p[1] }); }); ball(cx, cy, 330, 70, C[0]); }
      if (blown < 5 && T1 > 1.2 + blown * .45) { blown++; ball(blown % 2 ? W * rnd(.08, .24) : W * rnd(.76, .92), H * rnd(.16, .5), 200, 56, C[blown % 4]); }
      for (var q = P.length - 1; q >= 0; q--) { var p = P[q]; p.t += d; var u = p.t / p.l, ox = p.x, oy = p.y; if (u >= 1) { P[q] = P[P.length - 1]; P.pop(); continue; }
        if (p.X !== undefined && p.t > .3 && u < .86) { var g = 1 - Math.exp(-d * 7); p.x += (p.X - p.x) * g; p.y += (p.Y - p.y) * g; } else { var r = 1 - 2 * d; p.vx *= r; p.vy = p.vy * r + 110 * d; if (p.X !== undefined && u >= .86) { p.vx = rnd(-60, 60); p.vy += 260 * d; } p.x += p.vx * d; p.y += p.vy * d; }
        c.globalAlpha = u < .7 ? 1 : (1 - u) / .3; c.strokeStyle = p.c; c.lineWidth = p.w; c.beginPath(); c.moveTo(ox, oy); c.lineTo(p.x + .01, p.y); c.stroke(); }
      if (!ended || cv.isConnected) requestAnimationFrame(f); 
    }
    requestAnimationFrame(f);
  }
  function start() {
    track('festive_shown'); var hid = get(localStorage, 'tvny-hide') === day && !ask, seen = get(sessionStorage, 'tvny-sky') && !ask; put(sessionStorage, 'tvny-sky', '1');
    if (hid) return pill(); if (seen) return pill(); if (calm || scrollY > 40) return card(); sky(card);
  }
  if (document.hidden) document.addEventListener('visibilitychange', function v() { document.removeEventListener('visibilitychange', v); start(); }); else start();
})();
