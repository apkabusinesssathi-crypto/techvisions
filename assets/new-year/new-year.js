/* TechVision New Year 2027: a wish written in fireworks, and a 30-second fireworks game.
   Links look like /new-year/#n=Name&l=en&s=120  (n = sender, l = en|hi|mr, s = game score to beat). Nothing is stored on a server. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); }, U = 'https://ag1001.tech/new-year/';
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rnd = function (a, b) { return a + Math.random() * (b - a); }, pick = function (a) { return a[Math.random() * a.length | 0]; }, clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function track(n, p) { try { gtag('event', n, p || {}); } catch (e) {} }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } } function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  // letters, marks, digits and simple punctuation only: no links, no phone numbers
  function clean(s) { return String(s || '').normalize('NFC').replace(/[^\p{L}\p{M}\p{N} .&'’\-\u200c\u200d]/gu, ' ').replace(/(www|https?)\b/gi, '').replace(/\.(?=\S)/g, '. ').replace(/(\d[ -]?){5,}/g, '').replace(/\s+/g, ' ').trim().slice(0, 24).trim(); }
  var h = new URLSearchParams(location.hash.slice(1)), LANG = { en: 1, hi: 1, mr: 1 };
  var from = clean(h.get('n')), lang = LANG[h.get('l')] ? h.get('l') : 'en', dare = clamp(parseInt(h.get('s'), 10) || 0, 0, 9999), me = clean(get('tv-ny-name')), sent = false;
  var T = {
    en: { a: 'Happy New Year', b: function (n) { return 'from ' + n; }, msg: 'I made a New Year surprise for you \u{1F386}\nTap to light it:', dare: function (s) { return 'I scored ' + s + ' in the New Year fireworks game \u{1F386}\nCan you beat me?'; } },
    hi: { a: 'नव वर्ष की हार्दिक शुभकामनाएँ', b: function (n) { return n + ' की ओर से'; }, msg: 'मैंने आपके लिए नए साल का एक सरप्राइज़ बनाया है \u{1F386}\nखोलने के लिए टैप करें:', dare: function (s) { return 'नए साल के पटाखा गेम में मेरा स्कोर ' + s + ' है \u{1F386}\nक्या आप मुझे हरा सकते हैं?'; } },
    mr: { a: 'नवीन वर्षाच्या हार्दिक शुभेच्छा', b: function (n) { return n + ' यांच्याकडून'; }, msg: 'मी तुमच्यासाठी नवीन वर्षाचं एक सरप्राइज बनवलं आहे \u{1F386}\nउघडण्यासाठी टॅप करा:', dare: function (s) { return 'नवीन वर्षाच्या फटाका गेममध्ये माझा स्कोअर ' + s + ' आहे \u{1F386}\nतुम्ही मला हरवू शकता का?'; } }
  };
  var FONT = '"Baloo 2","Noto Sans Devanagari",system-ui,sans-serif';

  /* ------------------------------------------------------------ sound: made in the browser, only after a tap */
  var ac = null, out, mute = get('tv-ny-mute') === '1', nb;
  function wake() { try { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createDynamicsCompressor(); out.connect(ac.destination); nb = ac.createBuffer(1, ac.sampleRate * 1.6, ac.sampleRate); var d = nb.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } ac.resume(); } catch (e) {} }
  function noise(f0, f1, len, vol, at, type) { if (mute || !ac) return; var t = ac.currentTime + (at || 0), s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; f.type = type || 'lowpass'; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + len); s.connect(f).connect(g).connect(out); s.start(t, Math.random() * .3); s.stop(t + len); }
  function tone(a, b, len, vol, at, type) { if (mute || !ac) return; var t = ac.currentTime + (at || 0), o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + len); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(out); o.start(t); o.stop(t + len + .02); }
  function boom(big) { noise(big ? 900 : 1500, 60, big ? 1.3 : .7, big ? .9 : .38); tone(big ? 95 : 130, 34, big ? .8 : .4, big ? .7 : .28); for (var i = 0; i < (big ? 14 : 5); i++) noise(5200, 2600, .05, .07, .18 + Math.random() * .7, 'highpass'); }
  function whistle(len) { tone(520, 1900, len, .035); noise(1400, 3200, len, .03, 0, 'bandpass'); }
  function chime(s) { [523, 659, 784, 1047].slice(0, s).forEach(function (f, i) { tone(f, f, .5, .1, i * .09, 'triangle'); }); }
  function icon() { $('snd').innerHTML = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500Z" fill="currentColor"/>' + (mute ? '<path d="M16 9.500l5 5M21 9.500l-5 5"/>' : '<path d="M15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>') + '</svg>'; $('snd').setAttribute('aria-label', mute ? 'Turn sound on' : 'Turn sound off'); }
  $('snd').onclick = function () { mute = !mute; put('tv-ny-mute', mute ? '1' : '0'); icon(); if (!mute) { wake(); chime(2); } }; icon();

  /* ------------------------------------------------------------ the city */
  var W, H, D, cityH, panelH = 0, windows = [], lit = 0;
  var sky = $('sky'), fx = $('fx'), txt = $('txt'), box = $('cityBox'), F = fx.getContext('2d'), M;
  function size(c, w, hh, d) { c.width = Math.round(w * d); c.height = Math.round(hh * d); var x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); return x; }
  function seeded(s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  function drawCity(c, w, hh, glow) {
    var r = seeded(2027), u = hh / 150, wins = [], x;
    function rect(a, b, cw, ch, f) { c.fillStyle = f; c.fillRect(a, b, cw, ch); }
    if (!glow) for (x = -10 * u; x < w;) { var bw = (26 + r() * 34) * u, bh = (62 + r() * 62) * u; rect(x, hh - bh, bw + 1, bh, '#232C63'); if (r() > .6) rect(x + bw * .4, hh - bh - 14 * u, 2 * u, 14 * u, '#232C63'); x += bw + r() * 5 * u; }
    var A = glow ? '#FFB98A' : '#101742', B = glow ? '#FF9C74' : '#141C4E', n = 0;
    for (x = -6 * u; x < w;) {
      var k = r(), g = (3 + r() * 7) * u;
      if (n % 7 === 3) {                                                                   // a building going up, with its crane
        var cw = 46 * u, ch = 84 * u, y0 = hh - ch, col = A; for (var fl = 0; fl <= 5; fl++) rect(x, y0 + fl * ch / 5 - (fl === 5 ? 2 * u : 0), cw, 3 * u, col); for (var p = 0; p < 4; p++) rect(x + p * (cw - 3 * u) / 3, y0, 3 * u, ch, col);
        rect(x + cw + 7 * u, hh - 128 * u, 3 * u, 128 * u, col); rect(x + cw - 28 * u, hh - 124 * u, 58 * u, 2.600 * u, col); rect(x + cw - 22 * u, hh - 124 * u, 1 * u, 22 * u, col); c.fillStyle = col; c.beginPath(); c.moveTo(x + cw + 8.500 * u, hh - 138 * u); c.lineTo(x + cw - 20 * u, hh - 123 * u); c.lineTo(x + cw + 26 * u, hh - 123 * u); c.fill();
        for (var q = 0; q < 6; q++) wins.push([x + (5 + (q % 3) * 14) * u, y0 + (2.300 + (q / 3 | 0)) * ch / 5 + 3 * u, 7 * u, 6 * u]);
        x += cw + 34 * u;
      } else if (k < .64) {                                                                 // flats, with the black water tank on the roof
        var fw = (34 + r() * 20) * u, fh = (58 + r() * 50) * u, top = hh - fh; rect(x, top, fw, fh, A); rect(x - 1.500 * u, top, fw + 3 * u, 3 * u, B);
        c.fillStyle = B; c.beginPath(); c.roundRect(x + fw * .18, top - 11 * u, 12 * u, 11 * u, [4 * u, 4 * u, 0, 0]); c.fill(); if (r() > .5) rect(x + fw * .75, top - 16 * u, 1.400 * u, 16 * u, B);
        var cols = Math.max(3, fw / (11 * u) | 0), rows = fh / (15 * u) | 0, sp = fw / cols; for (var i = 0; i < rows - 1; i++) for (var j = 0; j < cols; j++) wins.push([x + sp * (j + .5) - 2.800 * u, top + 8 * u + i * 14 * u, 5.600 * u, 7.500 * u]);
        x += fw + g;
      } else {                                                                             // a home with a sloping roof
        var sw = (36 + r() * 14) * u, sh = (24 + r() * 10) * u, t2 = hh - sh; rect(x, t2, sw, sh, B); c.fillStyle = A; c.beginPath(); c.moveTo(x - 4 * u, t2 + 1); c.lineTo(x + sw * .5, t2 - 16 * u); c.lineTo(x + sw + 4 * u, t2 + 1); c.fill();
        wins.push([x + sw * .18, t2 + 7 * u, 7 * u, 8 * u], [x + sw * .64, t2 + 7 * u, 7 * u, 8 * u]); rect(x + sw * .43, hh - 14 * u, 6 * u, 14 * u, A); x += sw;
        c.fillStyle = A; [[9, 13, 8], [15, 19, 7], [5, 20, 6]].forEach(function (t) { c.beginPath(); c.arc(x + t[0] * u, hh - t[1] * u, t[2] * u, 0, 7); c.fill(); }); rect(x + 9 * u, hh - 14 * u, 2.500 * u, 14 * u, A); x += 22 * u + g * .5;
      }
      n++;
    }
    return wins;
  }
  function win(c, a, on) { c.fillStyle = on ? pick(['#FFD98A', '#FFC25C', '#FFE9B8']) : '#27316B'; if (on) { c.shadowColor = '#FFB347'; c.shadowBlur = 7; } c.fillRect(a[0], a[1], a[2], a[3]); c.shadowBlur = 0; }
  var wc;
  function build() {
    W = innerWidth; H = innerHeight; D = Q < 1 ? 1 : Math.min(devicePixelRatio || 1, 2); cityH = clamp(H * .19, 78, 190);
    var s = size(sky, W, H, 1), r = seeded(77), i; for (i = 0; i < W * H / 4200; i++) { s.fillStyle = 'rgba(255,255,255,' + (.18 + r() * .6) + ')'; var z = r() * 1.3 + .4; s.fillRect(r() * W, r() * H * .62, z, z); }
    size(fx, W, H, D); M = size($('mk'), W, H, D); box.style.height = cityH + 'px';
    windows = drawCity(size($('city'), W, cityH, D), W, cityH).filter(function (a) { return a[0] > 2 && a[0] < W - 6; }).map(function (a) { a.on = false; return a; }); drawCity(size($('glow'), W, cityH, 1), W, cityH, true);
    wc = size($('win'), W, cityH, D); windows.forEach(function (a) { win(wc, a); }); var keep = lit; lit = 0; lightUp(keep, W / 2);
    place();
  }
  function lightUp(n, x) { var off = windows.filter(function (a) { return !a.on; }).sort(function (a, b) { return Math.abs(a[0] - x) - Math.abs(b[0] - x); }); for (var i = 0; i < n && off.length; i++) { var a = off.splice(Math.random() * Math.min(off.length, n * 2) | 0, 1)[0]; a.on = true; win(wc, a, true); lit++; } }
  function dark() { lit = 0; wc.clearRect(0, 0, W, cityH); windows.forEach(function (a) { a.on = false; win(wc, a); }); }
  function skyBottom() { return H - panelH - cityH; }
  function place() { panelH = $('panel').offsetHeight; box.style.bottom = panelH - 1 + 'px'; if ($('rocket')) $('rocket').style.bottom = panelH + cityH * .34 + 'px'; fit(); }

  /* ------------------------------------------------------------ fireworks */
  var P = [], R = [], glowV = 0, shake = 0, G = 90, last = 0, mode = 'idle', fr = 0, Q = 1, slow = 0;
  var SETS = [['#FFC83D', '#FFF1C2'], ['#FF6B4A', '#FFD0A8'], ['#FF5FA2', '#FFD3E6'], ['#5AC8FF', '#DDF4FF'], ['#7CF0B1', '#E9FFF2'], ['#B48CFF', '#EDE2FF']];
  function add(o) { if (P.length < 1900) P.push(o); }
  function burst(x, y, o) {
    o = o || {}; var set = o.set || pick(SETS), kind = o.kind || pick(['ball', 'ball', 'willow', 'ring', 'crackle']), s = (o.s || 1) * clamp(Math.min(W, H) / 420, .85, 1.7), n = Math.round((kind === 'ring' ? 46 : 92) * (o.n || 1) * Q), i, tilt = rnd(.25, .8), spin = rnd(0, 3);
    for (i = 0; i < n; i++) {
      var a = rnd(0, 6.283), z = rnd(-1, 1), k = Math.sqrt(1 - z * z), vx, vy, v = 235 * s * rnd(.93, 1.05), life = rnd(.9, 1.5);
      if (kind === 'ring') { a = i / n * 6.283; var ex = Math.cos(a), ey = Math.sin(a) * tilt; vx = (ex * Math.cos(spin) - ey * Math.sin(spin)) * v; vy = (ex * Math.sin(spin) + ey * Math.cos(spin)) * v; }
      else { vx = Math.cos(a) * k * v; vy = z * v; }
      if (kind === 'willow') { vx *= .8; vy *= .8; life = rnd(1.5, 2.4); }
      add({ x: x, y: y, px: x, py: y, vx: vx, vy: vy, t: 0, life: life, c: i % 5 ? set[0] : set[1], w: kind === 'willow' ? 1.5 : 2.1, d: kind === 'willow' ? 1.5 : 2.1, k: kind === 'crackle' && i % 3 === 0 });
    }
    if (kind === 'ball' || kind === 'ring') for (i = 0; i < 26 * (o.n || 1); i++) { var b = rnd(0, 6.283), q = rnd(30, 95) * s; add({ x: x, y: y, px: x, py: y, vx: Math.cos(b) * q, vy: Math.sin(b) * q, t: 0, life: rnd(.7, 1.2), c: set[1], w: 1.8, d: 1.8 }); }
    var g = F.createRadialGradient(x, y, 0, x, y, 120 * s); g.addColorStop(0, 'rgba(255,250,230,.95)'); g.addColorStop(.18, set[0] + 'AA'); g.addColorStop(1, set[0] + '00'); F.globalCompositeOperation = 'lighter'; F.fillStyle = g; F.fillRect(x - 130 * s, y - 130 * s, 260 * s, 260 * s);
    glowV = Math.min(1, glowV + (o.big ? 1 : .5)); boom(o.big);
  }
  // a rocket: rises for T seconds to height y1, then falls
  function rocket(x, y1, sec, o) { var y0 = skyBottom() + cityH * .5, hgt = y0 - y1, r = { x: x, y: y0, px: x, py: y0, vx: rnd(-14, 14), v: 2 * hgt / sec, g: 2 * hgt / (sec * sec), sec: sec, t: 0 }; for (var k in o) r[k] = o[k]; R.push(r); if (!o || !o.quiet) whistle(sec * .8); return r; }
  function tick(now) {
    var dt = Math.min(.04, (now - last) / 1000 || .016); last = now; var i, p;
    // slower phone: fewer sparks and a lighter canvas, so it stays smooth
    if (Q === 1 && !document.hidden) { slow = dt > .026 ? slow + 1 : Math.max(0, slow - 1); if (slow > 24) { Q = .5; D = 1; size(fx, W, H, D); M = size($('mk'), W, H, D); } }
    F.globalCompositeOperation = 'destination-out'; F.fillStyle = 'rgba(0,0,0,' + (++fr % 9 ? Math.min(.5, dt * 8.500) : .42) + ')'; F.fillRect(0, 0, W, H);
    if (!P.length && !R.length && mode !== 'game') F.clearRect(0, 0, W, H);
    F.globalCompositeOperation = 'lighter'; F.lineCap = 'round';
    for (i = P.length - 1; i >= 0; i--) {
      p = P[i]; p.t += dt; var f = p.t / p.life;
      if (f >= 1) { if (p.k) { for (var c = 0; c < 4; c++) { var ca = rnd(0, 6.283); add({ x: p.x, y: p.y, px: p.x, py: p.y, vx: Math.cos(ca) * 60, vy: Math.sin(ca) * 60, t: 0, life: .22, c: '#FFF6DA', w: 1.6, d: 3 }); } } P[i] = P[P.length - 1]; P.pop(); continue; }
      p.px = p.x; p.py = p.y;
      if (p.tx !== undefined) { var e = 1 - Math.exp(-dt * (p.t < .25 ? 2.2 : 6.500)); if (p.t < .32) { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 1 - 2.5 * dt; p.vy *= 1 - 2.5 * dt; } else { p.x += (p.tx - p.x) * e; p.y += (p.ty - p.y) * e; } F.globalAlpha = f > .8 ? (1 - f) * 5 : .55 + .45 * Math.sin(p.t * 22 + p.tx); }
      else { var dr = 1 - p.d * dt; p.vx *= dr; p.vy = p.vy * dr + G * dt; p.x += p.vx * dt; p.y += p.vy * dt; F.globalAlpha = f < .55 ? 1 : (1 - f) / .45; if (f > .5 && Math.random() < .3) F.globalAlpha *= .3; }
      F.strokeStyle = p.c; F.lineWidth = p.w; F.beginPath(); F.moveTo(p.px, p.py); F.lineTo(p.x + .01, p.y); F.stroke();
    }
    M.clearRect(0, 0, W, H);
    for (i = R.length - 1; i >= 0; i--) {
      p = R[i]; p.t += dt; p.px = p.x; p.py = p.y; p.x += p.vx * dt; p.v -= p.g * dt; p.y -= p.v * dt;
      F.globalAlpha = 1; F.strokeStyle = p.gold ? '#FFD75E' : '#FFE9C9'; F.lineWidth = p.gold ? 5 : 3.200; F.beginPath(); F.moveTo(p.px, p.py); F.lineTo(p.x + .01, p.y); F.stroke();
      if (Math.random() < .7 * Q) add({ x: p.x, y: p.y + 6, px: p.x, py: p.y + 6, vx: rnd(-16, 16), vy: rnd(20, 70), t: 0, life: rnd(.25, .55), c: p.gold ? '#FFC83D' : '#FF9A5A', w: 1.5, d: 1 });
      if (p.game) {
        var near = Math.abs(p.t - p.sec) < .34, rad = (p.gold ? 20 : 15) * clamp(W / 700, 1, 1.5);
        M.save(); M.translate(p.x, p.y); M.rotate(p.vx * .012 + (p.t > p.sec ? (p.t - p.sec) * 2.200 * (p.vx < 0 ? -1 : 1) : 0)); M.scale(rad / 15, rad / 15);
        M.fillStyle = '#B9804A'; M.fillRect(-1.200, 6, 2.400, 20); M.fillStyle = p.gold ? '#FFC83D' : '#FF6B4A'; M.fillRect(-6, -8, 12, 18); M.fillStyle = p.gold ? '#FFF1C2' : '#FFC83D'; M.fillRect(-6, -3, 12, 4); M.fillRect(-6, 5, 12, 3); M.fillStyle = '#F4F1E8'; M.beginPath(); M.moveTo(0, -19); M.lineTo(8, -8); M.lineTo(-8, -8); M.fill(); M.restore();
        if (near) { M.lineWidth = 4; M.strokeStyle = '#FFD75E'; M.beginPath(); M.arc(p.x, p.y, rad * 1.9 + Math.sin(now / 45) * 3, 0, 7); M.stroke(); }
        if (p.t > p.sec + .62) { R.splice(i, 1); fizz(p); }
      } else if (p.t >= p.sec * .97) { R.splice(i, 1); p.done ? p.done(p) : burst(p.x, p.y, p.o); if (!p.done) lightUp(4, p.x); }
    }
    F.globalAlpha = 1; glowV *= Math.exp(-dt * 2.600); $('glow').style.opacity = (glowV * .5).toFixed(3); $('flash').style.opacity = (glowV * .55).toFixed(3);
    if (mode === 'game') play(dt); else if (mode === 'show') ambient(dt);
    requestAnimationFrame(tick);
  }
  var next = 1; function ambient(dt) { if (calm) return; next -= dt; if (next < 0 && !document.hidden) { next = rnd(1.3, 2.6); var side = Math.random() < .5; rocket(side ? rnd(W * .06, W * .26) : rnd(W * .74, W * .94), rnd(70, Math.max(90, skyBottom() * .5)), 1.3, { quiet: true, o: { s: .62, n: .6 } }); } }

  /* ------------------------------------------------------------ writing in the sky */
  var textH = 0, textW = 0;
  function lines(c, name, l, max) {                                  // sizes for the three lines, each fitted to the width
    function f(s, big, w) { var z = big; do { c.font = w + ' ' + z + 'px ' + FONT; if (c.measureText(s).width <= max) break; z -= 1; } while (z > 12); return z; }
    var k = max / 340, L = [{ s: T[l].a, z: f(T[l].a, 44 * k, 700), w: 700, c: ['#FFF3D0', '#FFE3A1'] }, { s: '2027', z: f('2027', 150 * k, 800), w: 800, c: ['#FFE27A', '#FF9D3C'] }];
    if (name) { var s = T[l].b(name); L.push({ s: s, z: f(s, 44 * k, 700), w: 700, c: ['#FFB7A2', '#FF7F9E'] }); }
    var y = 0; L.forEach(function (o, i) { o.h = o.z * (i === 1 ? .78 : l === 'en' || i === 2 && /^[\x00-\x7F]*$/.test(o.s) ? 1.080 : 1.3); y += o.h; o.y = y - o.z * (i === 1 ? .08 : .27); }); L.h = y + 8; return L;
  }
  function paint(c, L, cx, y0, glow) { c.textAlign = 'center'; c.textBaseline = 'alphabetic'; L.forEach(function (o) { c.font = o.w + ' ' + o.z + 'px ' + FONT; var g = c.createLinearGradient(0, y0 + o.y - o.z * .7, 0, y0 + o.y); g.addColorStop(0, o.c[0]); g.addColorStop(1, o.c[1]); c.fillStyle = g; c.shadowColor = o.c[1]; c.shadowBlur = glow; c.fillText(o.s, cx, y0 + o.y); c.shadowBlur = 0; }); }
  function region() { var top = 58, b = skyBottom() + cityH * .12; return { top: top, h: Math.max(60, b - top) }; }
  function fit() { if (!textH) return; var g = region(), s = Math.min(1, g.h / (textH + 6), (W - 20) / textW); txt.style.top = g.top + g.h / 2 + 'px'; txt.style.transform = 'translate(-50%,-50%) scale(' + s.toFixed(3) + ')'; }
  function write(name, l, done) {
    var max = Math.min(W - 40, 560, H * .82), pad = 26, m = document.createElement('canvas').getContext('2d'), L = lines(m, name, l, max); textW = max + pad * 2; textH = L.h + pad;
    txt.classList.remove('on'); var c = size(txt, textW, textH, D); txt.style.width = textW + 'px'; txt.style.height = textH + 'px'; paint(c, L, textW / 2, pad / 2, 16 * D); fit();
    if (calm) { txt.classList.add('on'); done(); return; }
    var o = document.createElement('canvas'), oc = size(o, textW, textH, 1); paint(oc, L, textW / 2, pad / 2, 0);
    var g = region(), s = Math.min(1, g.h / (textH + 6), (W - 20) / textW), left = W / 2 - textW * s / 2, top = g.top + g.h / 2 - textH * s / 2, cx = W / 2, cy = g.top + g.h * .45;
    var data = oc.getImageData(0, 0, o.width, o.height).data, pts = [], step = 3, x, y; for (y = 0; y < o.height; y += step) for (x = 0; x < o.width; x += step) { var i = (y * o.width + x) * 4; if (data[i + 3] > 140) pts.push([x, y, 'rgb(' + data[i] + ',' + data[i + 1] + ',' + data[i + 2] + ')']); }
    for (i = pts.length - 1; i > 0; i--) { var j = Math.random() * (i + 1) | 0, q = pts[i]; pts[i] = pts[j]; pts[j] = q; }
    burst(cx, cy, { kind: 'ball', set: SETS[0], s: 1.5, n: 1.1, big: true }); setTimeout(function () { burst(cx - W * .28, cy + 20, { set: SETS[2], s: .7, n: .6 }); burst(cx + W * .28, cy - 20, { set: SETS[3], s: .7, n: .6 }); }, 260);
    pts.slice(0, 1150 * (Q < 1 ? .6 : 1)).forEach(function (p) { var a = rnd(0, 6.283), v = rnd(120, 520); add({ x: cx, y: cy, px: cx, py: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: rnd(1.7, 2.3), c: p[2], w: 2.4, d: 1, tx: left + p[0] * s, ty: top + p[1] * s }); });
    lightUp(windows.length * .35 | 0, W / 2);
    setTimeout(function () { txt.classList.add('on'); }, 1150); setTimeout(done, 2500);
  }

  /* ------------------------------------------------------------ panels */
  var panes = ['tap', 'beat', 'make', 'send', 'how', 'game', 'end'];
  function show(id) { panes.forEach(function (p) { $('p-' + p).hidden = p !== id; }); place(); }
  function link(n, s) { return U + '#' + new URLSearchParams(Object.assign({ n: n }, lang !== 'en' ? { l: lang } : {}, s ? { s: s } : {})).toString(); }
  function wa(t) { return 'https://api.whatsapp.com/send?text=' + encodeURIComponent(t); }
  function maker(first) { mode = 'show'; $('makeT').textContent = first ? 'Write your name in the sky' : from ? 'Now send yours' : 'Write your name in the sky'; $('name').value = me; langs(); show('make'); }
  function langs() { [].forEach.call(document.querySelectorAll('[data-l]'), function (b) { b.setAttribute('aria-pressed', b.dataset.l === lang); }); }
  [].forEach.call(document.querySelectorAll('[data-l]'), function (b) { b.onclick = function () { lang = b.dataset.l; langs(); }; });

  /* arrival */
  $('hello').innerHTML = ''; (function () { var e = document.createElement('em'), t = $('hello'); if (from) { e.textContent = from; t.append(e, { en: dare ? ' challenged you this New Year' : ' sent you a New Year surprise', hi: dare ? ' ने आपको नए साल का चैलेंज दिया है' : ' ने आपके लिए नए साल का सरप्राइज़ भेजा है', mr: dare ? ' यांनी तुम्हाला नवीन वर्षाचं चॅलेंज दिलं आहे' : ' यांनी तुमच्यासाठी नवीन वर्षाचं सरप्राइज पाठवलं आहे' }[lang]); $('tapBtn').textContent = { en: 'Light the rocket', hi: 'रॉकेट जलाएँ', mr: 'रॉकेट पेटवा' }[lang]; } else t.append('A New Year surprise is waiting for you'); })();
  var lighted = false;
  function light() {
    if (lighted) return; lighted = true; wake(); track('ny_open', { from: dare ? 'challenge' : from ? 'wish' : 'direct' });
    var rk = $('rocket'), up = calm ? 0 : 1; rk.classList.add('lit'); $('arrive').style.opacity = 0; $('p-tap').style.visibility = 'hidden'; noise(6000, 3000, .8, .08, 0, 'highpass');
    setTimeout(function () {
      whistle(1); var b = rk.getBoundingClientRect(), g = region(), dy = b.top - (g.top + g.h * .4);
      var fin = function () { rk.remove(); $('arrive').remove(); mode = 'show'; if (navigator.vibrate) try { navigator.vibrate(60); } catch (e) {} write(from, lang, function () { if (dare && from) { $('beatT').textContent = from + ' scored ' + dare + '. Can you beat it?'; show('beat'); } else maker(!from); }); };
      if (!up || !rk.animate) return fin();
      var t0 = performance.now(); (function trail(n) { if (!rk.isConnected) return; var r = rk.getBoundingClientRect(); for (var i = 0; i < 4; i++) add({ x: r.left + r.width / 2, y: r.bottom - 8, px: r.left + r.width / 2, py: r.bottom - 8, vx: rnd(-40, 40), vy: rnd(40, 190), t: 0, life: rnd(.3, .8), c: pick(['#FFC83D', '#FF9A5A', '#FFF1C2']), w: 2.2, d: 1.5 }); if (n - t0 < 1400) requestAnimationFrame(trail); })(t0);
      rk.animate([{ transform: 'none' }, { transform: 'translateY(' + -dy + 'px) scale(.32)' }], { duration: 900, easing: 'cubic-bezier(.5,0,.6,1)', fill: 'forwards' }).onfinish = fin;
    }, up ? 750 : 50);
  }
  $('rocket').onclick = $('tapBtn').onclick = light;

  /* maker */
  $('p-make').onsubmit = function (e) {
    e.preventDefault(); var n = clean($('name').value); if (!n) { $('hint').textContent = 'Please write a name first'; $('hint').className = 'err'; $('name').focus(); return; }
    $('hint').textContent = 'Your name or shop name'; $('hint').className = ''; me = n; put('tv-ny-name', n); $('name').blur(); wake(); track('ny_make', { lang: lang });
    show('game'); $('tip').textContent = 'Look up'; txt.classList.remove('on');
    var go = function () { write(n, lang, function () { ready(); show('send'); }); };
    if (calm) go(); else setTimeout(function () { var g = region(); rocket(W / 2, g.top + g.h * .45, 1.1, { gold: true, done: go }); }, 350);
  };
  function ready() { $('waBtn').href = wa(T[lang].msg + '\n' + link(me)); $('copyBtn').textContent = 'Copy link'; }
  $('waBtn').onclick = function () { track('ny_share', { via: 'whatsapp', what: 'wish' }); };
  $('copyBtn').onclick = function () { var b = this, u = link(me), ok = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy link'; }, 2200); }; track('ny_share', { via: 'copy', what: 'wish' }); (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(ok, function () { var t = document.createElement('textarea'); t.value = u; document.body.append(t); t.select(); try { document.execCommand('copy'); ok(); } catch (e) {} t.remove(); }); };
  $('againBtn').onclick = function () { maker(true); }; $('wishBtn').onclick = $('beatMake').onclick = function () { mode = 'show'; txt.classList.add('on'); maker(true); };
  $('playBtn').onclick = $('beatPlay').onclick = how; $('reBtn').onclick = function () { start(); };

  /* status picture, 1080 x 1920 */
  function still(c, x, y, r, set) { c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; for (var i = 0; i < 90; i++) { var a = rnd(0, 6.283), z = rnd(.55, 1), e = r * z, g = c.createLinearGradient(x, y, x + Math.cos(a) * e, y + Math.sin(a) * e); g.addColorStop(0, set[0] + '00'); g.addColorStop(.6, set[0] + '66'); g.addColorStop(1, set[1]); c.strokeStyle = g; c.lineWidth = r / 75; c.beginPath(); c.moveTo(x + Math.cos(a) * r * .1, y + Math.sin(a) * r * .1); c.quadraticCurveTo(x + Math.cos(a) * e * .7, y + Math.sin(a) * e * .66, x + Math.cos(a) * e, y + Math.sin(a) * e + r * .09); c.stroke(); } c.restore(); }
  function scene(w, hh, name, l, o) {
    var k = document.createElement('canvas'), c = size(k, w, hh, 1), g = c.createLinearGradient(0, 0, 0, hh * .9), i; [['#050817', 0], ['#0C1440', .38], ['#2B2766', .66], ['#6E3F78', .84], ['#C8655E', 1]].forEach(function (s) { g.addColorStop(s[1], s[0]); }); c.fillStyle = g; c.fillRect(0, 0, w, hh);
    for (i = 0; i < 260; i++) { c.fillStyle = 'rgba(255,255,255,' + rnd(.2, .7) + ')'; var z = rnd(1, 3.2); c.fillRect(rnd(0, w), rnd(0, hh * .6), z, z); }
    o.b.forEach(function (b) { still(c, b[0] * w, b[1] * hh, b[2] * w, SETS[b[3]]); });
    var ch = o.city * hh, cy = hh - o.ground * hh - ch; c.save(); c.translate(0, cy); drawCity(c, w, ch).forEach(function (a) { win(c, a, Math.random() < .62); }); c.restore(); c.fillStyle = '#0A0F26'; c.fillRect(0, cy + ch - 1, w, hh);
    var L = lines(c, name, l, o.max * w); paint(c, L, w * o.x, o.y * hh - L.h / 2, 34); return { k: k, c: c };
  }
  window.TVNY = { scene: scene };
  $('picBtn').onclick = function () {
    track('ny_picture'); var r = scene(1080, 1920, me, lang, { b: [[.2, .13, .24, 2], [.82, .17, .27, 3], [.5, .08, .16, 0], [.12, .58, .15, 5], [.9, .57, .17, 1]], city: .17, ground: .13, max: .84, x: .5, y: .37 }), c = r.c;
    c.textAlign = 'center'; c.fillStyle = '#FFC83D'; c.font = '800 50px ' + FONT; c.fillText('Write your name in fireworks, free', 540, 1772); c.fillStyle = '#F4F1E8'; c.font = '700 46px ' + FONT; c.fillText('ag1001.tech/new-year', 540, 1838);
    r.k.toBlob(function (b) { var u = URL.createObjectURL(b), file = null; try { file = new File([b], 'New Year 2027.jpg', { type: 'image/jpeg' }); } catch (e) {} $('picImg').src = u; $('pic').hidden = false; $('picShare').focus();
      $('picShare').onclick = function () { track('ny_share', { via: 'picture', what: 'wish' }); if (file && navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file] }).catch(function () {}); else { var a = document.createElement('a'); a.href = u; a.download = 'New Year 2027.jpg'; document.body.append(a); a.click(); a.remove(); } };
    }, 'image/jpeg', .9);
  };
  $('picClose').onclick = function () { $('pic').hidden = true; $('picBtn').focus(); }; addEventListener('keydown', function (e) { if (e.key === 'Escape') $('pic').hidden = true; if (mode === 'game' && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); var b = R.filter(function (r) { return r.game; }).sort(function (a, c) { return Math.abs(a.t - a.sec) - Math.abs(c.t - c.sec); })[0]; if (b) hit(b.x, b.y); } });

  /* ------------------------------------------------------------ the game */
  var S;
  function how() { wake(); mode = 'show'; R = []; txt.classList.remove('on'); show('how'); }
  $('goBtn').onclick = start;
  function start() {
    wake(); mode = 'count'; R = []; txt.classList.remove('on'); dark(); show('game'); $('tip').textContent = 'Wait for the gold ring, then tap'; track('ny_game_start');
    S = { t: 30, score: 0, combo: 0, best: 0, next: .1, full: false, hits: 0, lamp: 0 }; hud(); $('hud').hidden = false; var n = 3, c = $('count'); c.hidden = false;
    (function step() { if (!n) { c.hidden = true; mode = 'game'; return; } c.innerHTML = '<span>' + n + '</span>'; tone(440, 440, .15, .12); n--; setTimeout(step, 700); })();
  }
  function hud() { $('hs').textContent = S.score; $('hc').textContent = S.combo >= 5 ? 'Combo x' + mult() : 'Score'; var t = Math.ceil(S.t); $('ht').textContent = t; $('ht').className = t <= 5 ? 'low' : ''; $('hl').textContent = 'City lit ' + Math.round(lit / windows.length * 100) + '%'; }
  function mult() { return S.combo >= 12 ? 3 : S.combo >= 5 ? 2 : 1; }
  function play(dt) {
    S.t -= dt; var pr = 1 - S.t / 30; S.next -= dt;
    if (S.next < 0 && S.t > .9) {
      var n = pr > .3 && Math.random() < .16 ? 3 : pr > .12 && Math.random() < .3 ? 2 : 1, i, base = rnd(W * .14, W * .86), top = 128, bot = Math.max(top + 40, skyBottom() * .62);
      for (i = 0; i < n; i++) rocket(clamp(n > 1 ? base + (i - (n - 1) / 2) * 84 : base, 34, W - 34), rnd(top, bot), rnd(1.5, 1.8) - pr * .45, { game: true, gold: Math.random() < .12, quiet: i > 0 });
      S.next = (.95 - pr * .42) * (n > 1 ? 1.35 : 1);
    }
    hud(); if (S.t <= 0) over();
  }
  function fizz(p) { S.combo = 0; for (var i = 0; i < 12; i++) add({ x: p.x, y: p.y, px: p.x, py: p.y, vx: rnd(-30, 30), vy: rnd(-20, 40), t: 0, life: rnd(.3, .6), c: '#7F88B8', w: 1.6, d: 1 }); }
  function pop(x, y, t, col) { var e = document.createElement('div'); e.className = 'pop'; e.textContent = t; e.style.cssText = 'left:' + clamp(x, 60, W - 60) + 'px;top:' + y + 'px;color:' + col; document.body.append(e); setTimeout(function () { e.remove(); }, 850); }
  function hit(x, y) {
    var b = null, bd = 62; R.forEach(function (r) { if (!r.game) return; var d = Math.hypot(r.x - x, r.y - y); if (d < bd) { bd = d; b = r; } });
    if (!b) { S.combo = 0; add({ x: x, y: y, px: x, py: y, vx: 0, vy: -20, t: 0, life: .3, c: '#8E99CC', w: 5, d: 1 }); return; }
    var perfect = Math.abs(b.t - b.sec) < .34, pts = (b.gold ? 5 : 1) + (perfect ? (b.gold ? 3 : 2) : 0); S.combo++; S.hits++; pts *= mult(); R.splice(R.indexOf(b), 1);
    var near = R.filter(function (r) { return r.game && Math.hypot(r.x - b.x, r.y - b.y) < 104; }); near.forEach(function (r) { R.splice(R.indexOf(r), 1); pts += 3; S.combo++; setTimeout(function () { burst(r.x, r.y, { s: .7, n: .55 }); }, 90); });
    burst(b.x, b.y, { s: b.gold ? 1.050 : perfect ? .85 : .62, n: b.gold ? .9 : .65, set: b.gold ? SETS[0] : undefined, big: b.gold }); S.score += pts; S.lamp += windows.length * ((b.gold ? .04 : perfect ? .022 : .012) + near.length * .02); lightUp(S.lamp | 0, b.x); S.lamp %= 1;
    pop(b.x, b.y - 20, near.length ? 'Chain +' + pts : perfect ? 'Perfect +' + pts : '+' + pts, perfect || b.gold ? '#FFD75E' : '#F4F1E8'); if (navigator.vibrate) try { navigator.vibrate(perfect ? 22 : 10); } catch (e) {}
    if (!S.full && lit >= windows.length) { S.full = true; S.score += 25; pop(W / 2, H * .4, 'Whole city lit! +25', '#FFD75E'); chime(4); }
    hud();
  }
  $('world').addEventListener('pointerdown', function (e) { if (mode === 'game') hit(e.clientX, e.clientY); });
  function over() {
    mode = 'show'; R = []; $('hud').hidden = true; var s = S.score, best = +get('tv-ny-best') || 0, rank = s >= 350 ? 'King of the sky' : s >= 200 ? 'Rocket' : s >= 100 ? 'Anar' : 'Phuljhadi'; if (s > best) put('tv-ny-best', s); track('ny_game_end', { score: s });
    $('es').textContent = s; $('er').textContent = rank; $('em').textContent = dare && from ? (s > dare ? 'You beat ' + from + ' (' + dare + '). Tell them!' : s === dare ? 'Same score as ' + from + '. One more try?' : from + ' has ' + dare + '. ' + (dare - s + 1) + ' more to win.') : s > best && best ? 'Your new best score' : best ? 'Your best is ' + Math.max(best, s) : 'Lit ' + Math.round(lit / windows.length * 100) + '% of the city';
    $('dareBtn').href = wa(T[lang].dare(s) + '\n' + link(me || (lang === 'en' ? 'Your friend' : lang === 'hi' ? 'आपके दोस्त' : 'तुमचा मित्र'), s)); show('end'); chime(s > dare ? 4 : 3);
    for (var i = 0; i < 5; i++) setTimeout(function () { if (!calm) burst(rnd(W * .15, W * .85), rnd(90, skyBottom() * .7), { s: .9, n: .7 }); }, 200 + i * 260);
  }
  $('dareBtn').onclick = function () { track('ny_share', { via: 'whatsapp', what: 'challenge' }); };

  /* ------------------------------------------------------------ start */
  var rz; addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (innerWidth !== W || Math.abs(innerHeight - H) > 1) { if (document.activeElement === $('name') && innerWidth === W) { place(); return; } build(); } }, 120); });
  function go() {
    build(); show('tap'); last = performance.now(); requestAnimationFrame(tick); track('ny_view', { from: dare ? 'challenge' : from ? 'wish' : 'direct' });
    if (h.has('play') && !from) { $('rocket').remove(); $('arrive').remove(); how(); }
    else if (h.has('make') && !from) { $('rocket').remove(); $('arrive').remove(); maker(true); }
  }
  var fonts = document.fonts ? Promise.all([document.fonts.load('800 40px "Baloo 2"', 'A2'), document.fonts.load('700 40px "Baloo 2"', (from || '') + (lang === 'en' ? 'A' : 'नव'))]) : Promise.resolve();
  Promise.race([fonts, new Promise(function (r) { setTimeout(r, 1800); })]).then(go, go);
  [].forEach.call(document.querySelectorAll('[data-l]'), function (b) { b.addEventListener('click', function () { if (document.fonts && lang !== 'en') document.fonts.load('700 40px "Baloo 2"', 'नव'); }); });
})();
