/* TechVision Christmas surprise: fairy lights, snow, Santa's fly-past, a gift to open and a 30-second game.
   Everything lives in its own layer (shadow DOM), so the website's own design is not touched. */
(function () {
  'use strict';
  if (window.__tvFestive) return; window.__tvFestive = 1;

  var WA = '917905452254', SITE = 'https://ag1001.tech/';
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var small = function () { return innerWidth <= 768; };
  var day = new Date(Date.now() + 19800000).toISOString().slice(0, 10);
  function get(s, k) { try { return s.getItem(k); } catch (e) { return null; } }
  function put(s, k, v) { try { s.setItem(k, v); } catch (e) {} }
  function track(n, p) { if (typeof window.gtag === 'function') window.gtag('event', n, p || {}); }
  function waLink(to, t) { return 'https://wa.me/' + to + '?text=' + encodeURIComponent(t); }

  /* ------------------------------------------------------------ artwork */
  function reindeer(x, y, nose, d) {
    return '<g transform="translate(' + x + ' ' + y + ')">' +
      '<g class="leg a" style="animation-delay:' + d + 's"><path d="M30 60 C22 70 12 74 4 84" stroke="#6B3E1E"/><path d="M4 84 l-6 4" stroke="#2E1A0E"/></g>' +
      '<g class="leg b" style="animation-delay:' + d + 's"><path d="M72 60 C82 68 92 68 101 77" stroke="#6B3E1E"/><path d="M101 77 l6 3" stroke="#2E1A0E"/></g>' +
      '<path d="M17 47 C9 42 7 36 9 32 C15 34 20 39 22 44Z" fill="#F3E3CF"/>' +
      '<path d="M16 53 C16 40 34 39 52 41 C64 42 70 38 76 27 L80 17 L95 24 C93 38 90 52 80 60 C68 69 48 66 36 66 C24 66 16 63 16 53Z" fill="url(#fur)"/>' +
      '<path d="M34 65 C46 68 62 68 74 63 C66 60 46 60 34 65Z" fill="#E8CDA9"/>' +
      '<path d="M76 22 C76 11 88 7 98 11 C107 14 117 18 117 25 C117 31 108 32 100 31 C90 31 78 32 76 22Z" fill="url(#fur)"/>' +
      '<path d="M104 24 C111 22 117 23 117 26 C116 31 107 31 102 30Z" fill="#E8CDA9"/>' +
      '<path d="M79 15 C70 11 66 14 65 18 C71 22 77 21 81 19Z" fill="#8A5429"/>' +
      '<g fill="none" stroke="#C99B63" stroke-width="3.4" stroke-linecap="round"><path d="M85 10 C81 1 83 -8 77 -17"/><path d="M82 -3 C76 -5 72 -9 71 -14"/><path d="M92 9 C93 1 99 -5 97 -15"/><path d="M95 -2 C101 -3 105 -7 106 -12"/></g>' +
      '<circle cx="96" cy="17.5" r="2.4" fill="#22140B"/><circle cx="96.8" cy="16.7" r=".8" fill="#fff"/>' +
      (nose ? '<circle cx="117" cy="22" r="11" fill="#FF4B3E" opacity=".28"/>' : '') +
      '<circle cx="117" cy="22" r="4.6" fill="' + (nose ? '#FF3B30' : '#2E1A0E') + '"/><circle cx="115.6" cy="20.4" r="1.3" fill="#fff" opacity=".8"/>' +
      '<path d="M70 37 L88 48" stroke="#D3222E" stroke-width="5.5"/><path d="M50 41 C47 50 47 59 50 67" fill="none" stroke="#D3222E" stroke-width="5.5"/><circle cx="82" cy="47" r="3.6" fill="#FFC93C"/>' +
      '<g class="leg b" style="animation-delay:' + (d - .22) + 's"><path d="M75 57 C86 60 95 57 105 62" stroke="#8A5429"/><path d="M105 62 l6 2" stroke="#2E1A0E"/></g>' +
      '<g class="leg a" style="animation-delay:' + (d - .22) + 's"><path d="M26 58 C16 63 7 64 -3 71" stroke="#8A5429"/><path d="M-3 71 l-6 3" stroke="#2E1A0E"/></g>' +
      '</g>';
  }
  var DEFS = '<defs><linearGradient id="fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A86A36"/><stop offset="1" stop-color="#7E4A23"/></linearGradient>' +
    '<linearGradient id="red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EF3E3A"/><stop offset="1" stop-color="#B3141F"/></linearGradient>' +
    '<linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE08A"/><stop offset="1" stop-color="#F2A71B"/></linearGradient>' +
    '<linearGradient id="sack" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C98E4E"/><stop offset="1" stop-color="#8F5B2A"/></linearGradient></defs>';
  var SLEIGH = '<svg class="sleigh" viewBox="0 -8 470 178" aria-hidden="true">' + DEFS +
    '<path d="M166 92 C214 100 236 88 262 84 M262 84 C300 94 330 84 372 78" fill="none" stroke="#8C1A1F" stroke-width="2.6"/>' +
    reindeer(222, 46, false, 0) + reindeer(334, 36, true, -.12) +
    // sack and presents
    '<g><rect x="22" y="22" width="26" height="26" rx="3" fill="#1F9D61" transform="rotate(-14 35 35)"/><path d="M33 21 l5 27" stroke="#FFE08A" stroke-width="4"/>' +
    '<rect x="50" y="12" width="24" height="30" rx="3" fill="#2F6FED" transform="rotate(9 62 27)"/><path d="M64 12 l-4 30" stroke="#fff" stroke-width="4"/>' +
    '<path d="M14 92 C6 62 20 40 46 40 C76 40 90 60 84 94Z" fill="url(#sack)"/><path d="M24 48 C38 40 58 40 72 48" fill="none" stroke="#6F431C" stroke-width="4" stroke-linecap="round"/><path d="M34 60 C32 70 32 78 35 88" fill="none" stroke="#6F431C" stroke-width="2.4" opacity=".5"/></g>' +
    // santa
    '<g><path d="M92 100 C86 72 94 52 116 50 C138 50 146 70 144 100Z" fill="url(#red)"/>' +
    '<path d="M128 66 C142 70 154 76 168 84" stroke="url(#red)" stroke-width="15" stroke-linecap="round" fill="none"/><path d="M160 79 l7 4" stroke="#fff" stroke-width="16"/><circle cx="173" cy="87" r="7.5" fill="#2B2F3A"/>' +
    '<g class="wave"><path d="M100 64 C88 54 84 42 82 30" stroke="url(#red)" stroke-width="14" stroke-linecap="round" fill="none"/><path d="M81.500 32 l-1 -6" stroke="#fff" stroke-width="16"/><circle cx="79" cy="16" r="8" fill="#2B2F3A"/></g>' +
    '<circle cx="118" cy="32" r="17" fill="#FFD2B0"/>' +
    '<path d="M101 32 C98 50 108 66 124 66 C138 64 142 50 137 36 C131 43 124 41 120 40 C112 42 106 40 101 32Z" fill="#fff"/>' +
    '<path d="M117 38 C122 34 128 36 133 41 C127 45 121 44 117 38Z" fill="#EEF3FA"/>' +
    '<circle cx="127" cy="29" r="2.1" fill="#26190F"/><circle cx="117" cy="29" r="2.1" fill="#26190F"/><circle cx="124" cy="34.500" r="3.6" fill="#F59A7A"/>' +
    '<path d="M101 22 C104 2 126 -2 137 20Z" fill="url(#red)"/><path d="M112 4 C98 -4 84 0 74 8 C84 10 92 12 104 14Z" fill="#C71E28"/><circle cx="73" cy="9" r="7" fill="#fff"/>' +
    '<rect x="97" y="16" width="44" height="10" rx="5" fill="#fff" transform="rotate(2 119 21)"/></g>' +
    // sleigh body
    '<path d="M8 78 C2 56 22 50 30 66 C36 80 52 84 74 84 L132 84 C152 84 160 70 156 52 C176 54 182 84 164 108 C154 122 138 128 118 128 L50 128 C22 128 12 104 8 78Z" fill="url(#red)"/>' +
    '<path d="M8 78 C2 56 22 50 30 66 C36 80 52 84 74 84 L132 84 C152 84 160 70 156 52" fill="none" stroke="url(#gold)" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M46 106 C62 96 80 116 96 106 C112 96 128 116 144 104" fill="none" stroke="#FFD66B" stroke-width="3.4" stroke-linecap="round"/>' +
    '<path d="M46 128 L42 148 M126 128 L130 148" stroke="#D98E12" stroke-width="5"/><path d="M12 149 L150 149 C178 149 188 132 178 120" fill="none" stroke="url(#gold)" stroke-width="6.500" stroke-linecap="round"/></svg>';

  var BOX = '<svg class="box" viewBox="0 0 200 200" aria-hidden="true"><defs>' +
    '<linearGradient id="bx" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F0453F"/><stop offset="1" stop-color="#B0121D"/></linearGradient>' +
    '<linearGradient id="bl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF6A5E"/><stop offset="1" stop-color="#CE1F2A"/></linearGradient>' +
    '<linearGradient id="rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE695"/><stop offset="1" stop-color="#F0A31A"/></linearGradient></defs>' +
    '<ellipse cx="100" cy="184" rx="74" ry="9" fill="#04102B" opacity=".22"/>' +
    '<g class="base"><rect x="32" y="92" width="136" height="90" rx="9" fill="url(#bx)"/><rect x="32" y="92" width="136" height="16" fill="#7E0A14" opacity=".35"/><rect x="87" y="92" width="26" height="90" fill="url(#rb)"/><path d="M44 118 v50" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".22"/></g>' +
    '<g class="lid"><rect x="22" y="66" width="156" height="34" rx="9" fill="url(#bl)"/><rect x="86" y="66" width="28" height="34" fill="url(#rb)"/><path d="M32 74 h40" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".4"/>' +
    '<path d="M100 64 C74 62 46 52 50 32 C54 14 86 22 100 64Z" fill="url(#rb)"/><path d="M100 64 C126 62 154 52 150 32 C146 14 114 22 100 64Z" fill="url(#rb)"/>' +
    '<path d="M96 60 C82 54 64 48 63 38 C64 31 82 36 96 60Z M104 60 C118 54 136 48 137 38 C136 31 118 36 104 60Z" fill="#C77C0B" opacity=".55"/><circle cx="100" cy="60" r="12" fill="#FFD25C" stroke="#E59A14" stroke-width="2"/></g></svg>';

  var SANTA = '<svg class="santa" viewBox="0 0 240 230" aria-hidden="true"><defs>' +
    '<linearGradient id="sr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2433D"/><stop offset="1" stop-color="#B5131E"/></linearGradient>' +
    '<radialGradient id="sk" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#FFE0C6"/><stop offset="1" stop-color="#F9BD94"/></radialGradient>' +
    '<linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#DCE6F5"/></linearGradient></defs>' +
    '<g transform="translate(20 8)"><g class="hi"><path d="M176 196 C200 172 208 146 208 118" stroke="url(#sr)" stroke-width="34" stroke-linecap="round" fill="none"/><path d="M190 113 h36" stroke="#fff" stroke-width="17" stroke-linecap="round"/>' +
    '<path d="M194 104 C188 88 190 70 206 68 C224 66 230 86 224 104Z" fill="#1F9D61"/><path d="M195 96 C186 96 180 88 183 81 C188 77 195 82 198 88Z" fill="#1F9D61"/><path d="M202 76 v16 M212 75 v17" stroke="#14794A" stroke-width="2.500" stroke-linecap="round"/></g></g>' +
    '<path d="M34 232 C34 180 66 158 120 158 C174 158 204 180 204 232Z" fill="url(#sr)"/><path d="M108 170 h24 v62 h-24Z" fill="#fff"/><circle cx="120" cy="212" r="5" fill="#22304E"/>' +
    '<path d="M62 100 C62 62 88 46 120 46 C152 46 178 62 178 100 C178 136 152 156 120 156 C88 156 62 136 62 100Z" fill="url(#sk)"/>' +
    '<circle cx="61" cy="104" r="10" fill="#F7B68C"/><circle cx="179" cy="104" r="10" fill="#F7B68C"/>' +
    '<circle cx="84" cy="116" r="11" fill="#FF8D7A" opacity=".55"/><circle cx="156" cy="116" r="11" fill="#FF8D7A" opacity=".55"/>' +
    '<path d="M58 104 C50 160 78 208 120 208 C162 208 190 160 182 104 C178 122 164 128 150 126 C138 118 130 120 120 126 C110 120 102 118 90 126 C76 128 62 122 58 104Z" fill="url(#bd)"/>' +
    '<path d="M80 150 C86 172 98 188 112 196 M160 150 C154 172 142 188 128 196 M120 160 v34" fill="none" stroke="#C6D4EA" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M104 138 C110 150 130 150 136 138Z" fill="#8E1420"/><path d="M110 145 C116 149 124 149 130 145 C126 142 114 142 110 145Z" fill="#FF7B7B"/>' +
    '<path d="M120 124 C108 116 88 118 78 132 C92 144 112 142 120 132 C128 142 148 144 162 132 C152 118 132 116 120 124Z" fill="#fff"/><path d="M120 126 C112 134 98 138 86 134 M120 126 C128 134 142 138 154 134" fill="none" stroke="#D3DEEF" stroke-width="2.400" stroke-linecap="round"/>' +
    '<ellipse cx="120" cy="117" rx="11" ry="9" fill="#F78F72"/><ellipse cx="116.500" cy="113.500" rx="3.500" ry="2.400" fill="#fff" opacity=".6"/>' +
    '<g class="eyes"><ellipse cx="99" cy="100" rx="5.200" ry="6.600" fill="#1F2B46"/><circle cx="101" cy="97.500" r="1.900" fill="#fff"/><ellipse cx="141" cy="100" rx="5.200" ry="6.600" fill="#1F2B46"/><circle cx="143" cy="97.500" r="1.900" fill="#fff"/></g>' +
    '<path d="M88 87 C94 81 104 81 109 86 M131 86 C136 81 146 81 152 87" fill="none" stroke="#fff" stroke-width="6.500" stroke-linecap="round"/>' +
    '<path d="M64 70 C68 22 112 2 150 14 C182 24 196 52 200 78 C190 70 182 66 174 68Z" fill="url(#sr)"/><path d="M150 16 C166 30 174 46 176 66" fill="none" stroke="#97101A" stroke-width="3" opacity=".5" stroke-linecap="round"/>' +
    '<circle cx="201" cy="86" r="14" fill="url(#bd)"/><path d="M62 72 C80 56 160 56 178 72" stroke="#fff" stroke-width="22" stroke-linecap="round" fill="none"/><path d="M66 78 C84 66 156 66 174 78" stroke="#DCE6F5" stroke-width="4" stroke-linecap="round" fill="none"/></svg>';

  var HAT = '<svg viewBox="0 0 60 44" aria-hidden="true"><path d="M8 34 C10 12 28 2 44 10 C53 15 56 24 55 30 C50 25 46 25 44 34Z" fill="#DE2B2F"/><path d="M40 12 C45 17 46 24 45 32" fill="none" stroke="#97101A" stroke-width="1.600" opacity=".5"/><circle cx="54.500" cy="32" r="5" fill="#fff" stroke="#DCE6F5"/><rect x="3" y="30" width="44" height="10" rx="5" fill="#fff" stroke="#DCE6F5"/></svg>';
  var WAI = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.500a8.500 8.500 0 0 1-12.600 7.400L3 21l2.100-5.400A8.500 8.500 0 1 1 21 11.500Z"/><path d="M8.500 11.500h.01M12 11.500h.01M15.500 11.500h.01"/></svg>';

  /* ------------------------------------------------------------ styles */
  var CSS = ':host{all:initial;position:fixed;inset:0;z-index:900;pointer-events:none;font-family:"Plus Jakarta Sans","Inter",system-ui,sans-serif;color:#fff}' +
    ':host(.open){z-index:9500}*{box-sizing:border-box}button,a{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}[hidden]{display:none!important}' +
    '.snow{position:absolute;inset:0;width:100%;height:100%;transition:opacity 2s}' +
    '.lights{position:absolute;overflow:visible;transition:opacity .4s}.hat{position:absolute;width:32px;transition:opacity .4s;transform:rotate(-10deg)}.hat svg{display:block;width:100%}' +
    '.bulb{animation:tw 1.8s ease-in-out infinite}@keyframes tw{0%,100%{opacity:1}50%{opacity:.38}}' +
    '.fly{position:absolute;left:0;top:0;width:min(400px,72vw);will-change:transform;filter:drop-shadow(0 10px 14px rgba(20,30,70,.22))}.sleigh{display:block;width:100%;overflow:visible}' +
    '.leg path{fill:none;stroke-width:6.500;stroke-linecap:round}.leg{animation:.44s ease-in-out infinite alternate}.leg.a{animation-name:la;transform-origin:28px 58px}.leg.b{animation-name:lb;transform-origin:74px 58px}' +
    '@keyframes la{from{transform:rotate(12deg)}to{transform:rotate(-24deg)}}@keyframes lb{from{transform:rotate(-14deg)}to{transform:rotate(22deg)}}' +
    '.wave{animation:wv .5s ease-in-out infinite alternate;transform-origin:102px 66px}@keyframes wv{from{transform:rotate(-8deg)}to{transform:rotate(14deg)}}' +
    '.spark{position:absolute;width:7px;height:7px;border-radius:50%;background:#FFC93C;box-shadow:0 0 8px #FFC93C;animation:sp 1.100s ease-out forwards}@keyframes sp{to{transform:translateY(46px) scale(0);opacity:0}}' +
    '.drop{position:absolute;right:22px;bottom:90px;width:92px;pointer-events:auto}' +
    '.drop .open{display:block;width:100%;padding:0;border:0;background:none;filter:drop-shadow(0 10px 16px rgba(150,20,30,.35))}.box{display:block;width:100%;overflow:visible}.drop .open:hover .box{transform:scale(1.060)}.drop .box{transition:transform .2s;animation:hop 3.600s ease-in-out infinite;transform-origin:50% 92%}' +
    '@keyframes hop{0%,72%,100%{transform:none}76%{transform:rotate(-7deg)}80%{transform:translateY(-9px) rotate(6deg)}84%{transform:rotate(-4deg)}88%{transform:none}}' +
    '.drop .x{position:absolute;right:-10px;top:-12px;width:28px;height:28px;border-radius:50%;border:0;background:#0B1220;color:#fff;display:grid;place-items:center;padding:0;opacity:.86}.drop .x::after{content:"";position:absolute;inset:-8px}' +
    '.say{position:absolute;right:calc(100% + 12px);bottom:26px;width:max-content;max-width:190px;background:#fff;color:#0B1220;border-radius:16px 16px 4px 16px;padding:11px 14px;font-size:14px;font-weight:700;line-height:1.350;box-shadow:0 10px 30px rgba(10,20,50,.2);border:0;text-align:left;animation:pop .45s cubic-bezier(.2,1.500,.4,1) both}@keyframes pop{from{transform:scale(.4);opacity:0}}' +
    '.say span{display:block;font-weight:600;color:#C2410C}' +
    ':focus-visible{outline:3px solid #FFC93C;outline-offset:3px;border-radius:12px}' +
    '.veil{position:absolute;inset:0;pointer-events:auto;background:rgba(5,11,30,.72);display:grid;place-items:center;padding:14px;animation:fade .25s both;overflow:auto;overscroll-behavior:contain}@keyframes fade{from{opacity:0}}' +
    '.card{position:relative;width:min(440px,100%);height:min(680px,calc(100dvh - 28px));border-radius:28px;overflow:hidden;background:linear-gradient(#0A1740 0%,#1C3478 52%,#4562B4 100%);box-shadow:0 40px 90px rgba(0,0,0,.5);animation:rise .5s cubic-bezier(.2,1.200,.3,1) both}@keyframes rise{from{transform:translateY(50px) scale(.94);opacity:0}}' +
    '.card>canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.land{position:absolute;left:0;right:0;bottom:0;width:100%;height:46%}' +
    '.bar{position:absolute;right:12px;top:12px;display:flex;gap:8px;z-index:5}.bar button{width:44px;height:44px;border-radius:50%;border:0;background:rgba(6,14,40,.55);color:#fff;display:grid;place-items:center;font-size:24px;line-height:1}.bar button:hover{background:rgba(6,14,40,.85)}' +
    '.stage{position:absolute;inset:0;padding:26px 24px 24px;display:flex;flex-direction:column;align-items:center;text-align:center;z-index:2}' +
    'h2{margin:0;font-size:clamp(28px,8vw,36px);line-height:1.080;font-weight:800;letter-spacing:-.02em}p{margin:10px 0 0;font:500 16px/1.500 "Inter",system-ui,sans-serif;color:#DCE6FF}' +
    '.s1 h2{margin-top:44px}.big{border:0;background:none;padding:0;width:min(250px,64%);margin:auto 0 8px;transform-origin:50% 92%}.big .box{animation:hop 2.200s ease-in-out infinite;transform-origin:50% 92%}.big.go .box{animation:shake .5s linear}.big.go .lid{animation:lid .8s .45s cubic-bezier(.2,.7,.4,1) forwards;transform-origin:60% 50%}' +
    '@keyframes shake{0%,100%{transform:none}20%{transform:rotate(-7deg)}40%{transform:rotate(7deg)}60%{transform:rotate(-8deg) scale(1.050)}80%{transform:rotate(8deg) scale(1.080)}}@keyframes lid{to{transform:translate(60px,-190px) rotate(70deg);opacity:0}}' +
    '.hint{font-weight:800;color:#A5111C;margin:0 0 14px}' +
    '.s2{justify-content:flex-end;padding-top:0}.pop{position:relative;width:min(230px,56%);margin:auto auto -10px;animation:up .8s cubic-bezier(.2,1.500,.35,1) both}@keyframes up{from{transform:translateY(130px) scale(.5);opacity:0}}.santa{display:block;width:100%;overflow:visible}.hi{animation:hi .6s ease-in-out infinite alternate;transform-origin:184px 196px}@keyframes hi{from{transform:rotate(-7deg)}to{transform:rotate(12deg)}}' +
    '.eyes{animation:bl 3.400s infinite;transform-origin:120px 100px}@keyframes bl{0%,94%,100%{transform:none}97%{transform:scaleY(.1)}}' +
    '.ho{position:absolute;right:74%;top:10%;background:#fff;color:#B5131E;font-weight:800;font-size:17px;padding:9px 13px;border-radius:16px 16px 4px 16px;white-space:nowrap;animation:pop .4s .7s cubic-bezier(.2,1.500,.4,1) both}' +
    '.tag{width:100%;background:#fff;color:#0B1220;border-radius:22px;padding:20px 20px 18px;position:relative;z-index:1;animation:rise .55s .15s cubic-bezier(.2,1.100,.3,1) both}.tag h2{font-size:clamp(23px,6.500vw,27px)}.tag p{color:#4A5468;margin-top:8px;font-size:15.500px}.tag small{display:block;font:600 14px/1.400 "Inter",sans-serif;color:#C2410C;margin-bottom:5px}' +
    '.btn{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;min-height:52px;border-radius:15px;border:0;text-decoration:none;font-weight:800;font-size:16.500px;margin-top:14px;transition:transform .15s,filter .15s}.btn:hover{filter:brightness(1.060)}.btn:active{transform:scale(.98)}.wa{background:#0F7F43;color:#fff}.play{background:#FFC93C;color:#3A1D00;margin-top:10px}.line{background:#EEF2FA;color:#0B1220;margin-top:10px}.row{display:grid;grid-template-columns:1fr 1.350fr;gap:10px}.row .btn{font-size:15px;padding:0 6px}' +
    '.s3{padding:0;touch-action:none;cursor:pointer;user-select:none;-webkit-user-select:none}.s3 canvas{position:absolute;inset:0;width:100%;height:100%}.s3 .ride{position:absolute;left:0;top:0;width:54%;will-change:transform}' +
    '.hud{position:absolute;left:16px;top:14px;display:flex;gap:8px;font-weight:800;font-size:16px}.hud div{background:rgba(6,14,40,.55);border-radius:14px;padding:10px 13px;min-width:62px}.hud .low{background:#C71E28}' +
    '.how{position:absolute;left:24px;right:24px;top:44%;font-weight:800;font-size:21px;line-height:1.300;text-shadow:0 2px 14px rgba(0,0,0,.5);transition:opacity .4s;pointer-events:none}.how span{display:block;font:600 15.500px/1.450 "Inter",sans-serif;color:#DCE6FF;margin-top:6px}' +
    '.num{font-size:74px;font-weight:800;line-height:1;color:#D3222E;letter-spacing:-.04em}' +
    '@media(max-width:768px){.drop{width:70px;right:14px;bottom:146px}.fly{width:min(78vw,340px)}.say{font-size:13.500px}}' +
    '@media(max-height:600px){.pop{width:130px}.s1 h2{margin-top:40px;font-size:28px}.big{width:130px}.tag{padding:14px}}' +
    '@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition:none!important}}';

  var host = document.createElement('div'); host.id = 'tv-festive';
  var root = host.attachShadow({ mode: 'open' });
  root.innerHTML = '<style>' + CSS + '</style><div class="deco" aria-hidden="true"></div><div class="air" aria-hidden="true"></div><div class="ui"></div>';
  ['click', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'keydown'].forEach(function (n) { host.addEventListener(n, function (e) { e.stopPropagation(); }, { passive: true }); });
  document.body.appendChild(host);
  var deco = root.querySelector('.deco'), air = root.querySelector('.air'), ui = root.querySelector('.ui');
  function el(html) { var t = document.createElement('template'); t.innerHTML = html; return t.content.firstElementChild; }

  /* ------------------------------------------------------------ lights under the menu + hat on the logo */
  var nav = document.getElementById('navbar'), mark = nav && nav.querySelector('.nav-logo');
  var lights = null, hat = null, lastW = 0;
  function drawDeco() {
    if (!nav) return;
    var r = nav.getBoundingClientRect(), show = scrollY < 260 && r.bottom > 20;
    if (!lights) { lights = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); lights.setAttribute('class', 'lights'); deco.appendChild(lights); }
    if (r.width !== lastW) {
      lastW = r.width;
      var W = r.width - 40, n = Math.max(3, Math.round(W / 150)), seg = W / n, col = ['#FF4B3E', '#FFC22E', '#22B573', '#3B82F6'], d = 'M0 0', s = '', k = 0;
      for (var i = 0; i < n; i++) {
        d += ' Q' + (seg * (i + .5)) + ' 26 ' + (seg * (i + 1)) + ' 0';
        for (var j = 1; j < 4; j++) {
          var t = j / 4, x = seg * (i + t), y = 52 * t * (1 - t), c = col[k % 4];
          s += '<g class="bulb" style="animation-delay:-' + (k * .37 % 1.8).toFixed(2) + 's"><circle cx="' + x + '" cy="' + (y + 8) + '" r="8" fill="' + c + '" opacity=".22"/><path d="M' + (x - 3.8) + ' ' + (y + 5) + ' q-1.500 10 3.800 11 q5.300 -1 3.800 -11z" fill="' + c + '"/></g><rect x="' + (x - 2.600) + '" y="' + (y - .5) + '" width="5.200" height="5.500" rx="1.200" fill="#24563B"/>'; k++;
        }
      }
      lights.setAttribute('width', W); lights.setAttribute('height', 30);
      lights.innerHTML = '<path d="' + d + '" fill="none" stroke="#24563B" stroke-width="2"/>' + s;
    }
    lights.style.left = (r.left + 20) + 'px'; lights.style.top = (r.bottom - 1) + 'px'; lights.style.opacity = show ? 1 : 0;
    if (mark) {
      var m = mark.getBoundingClientRect();
      if (!hat) { hat = el('<div class="hat">' + HAT + '</div>'); deco.appendChild(hat); }
      hat.style.left = (m.left - 7) + 'px'; hat.style.top = (m.top - 15) + 'px'; hat.style.opacity = show ? 1 : 0;
    }
  }
  var dq = 0; function deq() { if (!dq) dq = requestAnimationFrame(function () { dq = 0; drawDeco(); }); }
  drawDeco(); addEventListener('scroll', deq, { passive: true }); addEventListener('resize', deq); setTimeout(drawDeco, 900);

  // step aside while the phone menu is open
  var links = document.getElementById('navLinks');
  if (links && window.MutationObserver) new MutationObserver(function () {
    var o = small() && getComputedStyle(links).display !== 'none' && /open|active|show/.test(links.className);
    deco.style.display = o ? 'none' : ''; ui.style.display = o ? 'none' : '';
  }).observe(links, { attributes: true, attributeFilter: ['class'] });

  /* ------------------------------------------------------------ snow */
  function snowOn(cv, count, color, forMs) {
    var c = cv.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1), W, H, fl = [], t0 = performance.now(), last = t0, on = true;
    function size() { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; }
    size();
    for (var i = 0; i < count; i++) fl.push({ x: Math.random() * W, y: Math.random() * -H, r: 1.500 + Math.random() * 3.500, v: 26 + Math.random() * 46, p: Math.random() * 6 });
    function f(now) {
      if (!on || !cv.isConnected) return;
      var dt = Math.min(.05, (now - last) / 1000); last = now;
      if (cv.clientWidth !== W || cv.clientHeight !== H) size();
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
      var end = forMs && now - t0 > forMs, live = 0;
      for (var i = 0; i < fl.length; i++) {
        var s = fl[i]; s.y += s.v * dt; s.x += Math.sin(now / 900 + s.p) * 14 * dt;
        if (s.y > H + 6) { if (end) continue; s.y = -8; s.x = Math.random() * W; }
        live++; c.globalAlpha = .35 + s.r / 9; c.fillStyle = color(); c.beginPath(); c.arc(s.x, s.y, s.r, 0, 7); c.fill();
      }
      if (live) requestAnimationFrame(f); else cv.remove();
    }
    requestAnimationFrame(f); return function () { on = false; };
  }
  function pageSnow() {
    if (calm) return;
    var cv = document.createElement('canvas'); cv.className = 'snow'; air.appendChild(cv);
    var dark = function () { return document.documentElement.getAttribute('data-theme') === 'dark'; };
    snowOn(cv, small() ? 34 : 80, function () { return dark() ? '#FFFFFF' : '#A9C3EE'; }, 24000);
  }

  /* ------------------------------------------------------------ Santa flies past and drops the gift */
  function fly() {
    var W = innerWidth, H = innerHeight, node = el('<div class="fly">' + SLEIGH + '</div>'), w, t0 = performance.now(), dropped = false, sp = 0, dur = small() ? 5600 : 7200;
    air.appendChild(node); w = node.offsetWidth;
    function f(now) {
      var t = (now - t0) / dur, x = -w + (W + w * 1.100) * t, y = H * (small() ? .2 : .2) - Math.sin(t * Math.PI) * H * .07 + Math.sin(now / 260) * 6, a = -Math.cos(t * Math.PI) * 5;
      node.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(' + a + 'deg)';
      if (now - sp > 90) { sp = now; var s = document.createElement('i'); s.className = 'spark'; s.style.left = (x + Math.random() * 40) + 'px'; s.style.top = (y + w * .3 + Math.random() * 16) + 'px'; air.appendChild(s); setTimeout(function () { s.remove(); }, 1100); }
      if (!dropped && x + w * .1 > W - (small() ? 90 : 130)) { dropped = true; gift(y + w * .2); }
      if (t < 1) requestAnimationFrame(f); else { node.remove(); if (!dropped) gift(0); }
    }
    requestAnimationFrame(f);
  }

  var drop = null;
  function gift(fromY) {
    if (drop) return;
    drop = el('<div class="drop"><button class="open" type="button" aria-label="Open Santa\'s Christmas gift">' + BOX + '</button><button class="x" type="button" aria-label="Hide the gift"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button></div>');
    ui.appendChild(drop);
    drop.querySelector('.open').onclick = open;
    drop.querySelector('.x').onclick = function () { put(localStorage, 'tvx-hide', day); drop.remove(); track('festive_dismiss', { festival: 'christmas' }); };
    function talk() {
      if (!drop.isConnected || dlg) return;
      var b = el('<button class="say" type="button">Santa left you a gift!<span>Tap to open it</span></button>'); b.onclick = open; drop.appendChild(b);
      setTimeout(function () { b.remove(); }, 9000);
    }
    if (fromY && !calm && drop.animate) {
      var up = drop.getBoundingClientRect().top - fromY;
      drop.animate([{ transform: 'translateY(' + -up + 'px) rotate(-30deg) scale(.45)', easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: 'none', offset: .62, easing: 'ease-out' }, { transform: 'translateY(-46px) rotate(8deg)', offset: .76, easing: 'ease-in' }, { transform: 'none', offset: .88, easing: 'ease-out' }, { transform: 'translateY(-12px)', offset: .94, easing: 'ease-in' }, { transform: 'none' }], 1500).onfinish = talk;
    } else setTimeout(talk, 600);
  }

  /* ------------------------------------------------------------ sound (only after the visitor taps) */
  var ac = null, mute = get(localStorage, 'tvx-mute') === '1';
  function note(fr, at, len, vol, type) {
    if (mute || !ac) return;
    var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
    o.type = type || 'sine'; o.frequency.value = fr; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + .02);
  }
  function bell(fr, at) { note(fr, at, .9, .09); note(fr * 2.760, at, .35, .03); note(fr * 5.400, at, .16, .014); }
  function wake() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch (e) {} }
  // Opening bars of "Jingle Bells" (1857, public domain)
  function jingle() { var q = .21; [[659, 0], [659, 1], [659, 2], [659, 4], [659, 5], [659, 6], [659, 8], [784, 9], [523, 10], [587, 11.500], [659, 12]].forEach(function (n) { bell(n[0], n[1] * q); }); }

  /* ------------------------------------------------------------ the surprise */
  var dlg = null, back = null, keep = '';
  var LAND = '<svg class="land" viewBox="0 0 440 300" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120 C80 70 170 100 250 80 C330 60 390 90 440 74 V300 H0Z" fill="#B9CCF3" opacity=".5"/><path d="M0 178 C90 130 200 176 290 146 C360 124 410 140 440 150 V300 H0Z" fill="#DCE7FF"/><path d="M0 230 C110 196 240 236 440 200 V300 H0Z" fill="#fff"/></svg>';
  function open() {
    if (dlg) return;
    wake(); track('festive_gift_open', { festival: 'christmas' });
    back = root.activeElement; host.classList.add('open'); keep = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    var say = root.querySelector('.say'); if (say) say.remove();
    dlg = el('<div class="veil"><div class="card" role="dialog" aria-modal="true" aria-label="A Christmas gift from TechVision">' + LAND + '<canvas class="fx"></canvas><div class="bar"><button class="snd" type="button"></button><button class="cl" type="button" aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button></div></div></div>');
    ui.appendChild(dlg);
    var snd = dlg.querySelector('.snd');
    function icon() { snd.setAttribute('aria-label', mute ? 'Turn sound on' : 'Turn sound off'); snd.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4Z"/>' + (mute ? '<path d="m16 9 6 6M22 9l-6 6"/>' : '<path d="M15.500 8.500a5 5 0 0 1 0 7M18.500 5.500a9 9 0 0 1 0 13"/>') + '</svg>'; }
    icon(); snd.onclick = function () { mute = !mute; put(localStorage, 'tvx-mute', mute ? '1' : '0'); icon(); };
    dlg.querySelector('.cl').onclick = close;
    dlg.onclick = function (e) { if (e.target === dlg) close(); };
    if (!calm) snowOn(dlg.querySelector('.fx'), 46, function () { return '#fff'; });
    stage('s1', '<h2>Merry Christmas!</h2><p>Santa stopped at TechVision and left this for you.</p><button class="big" type="button" aria-label="Open the gift">' + BOX + '</button><p class="hint">Tap the gift to open it</p>');
    var big = dlg.querySelector('.big'); big.focus({ preventScroll: true });
    big.onclick = function () { if (big.classList.contains('go')) return; wake(); big.classList.add('go'); bell(1046, 0); bell(1318, .12); bell(1568, .24); setTimeout(reveal, calm ? 50 : 1000); setTimeout(function () { if (dlg) confetti(); }, calm ? 0 : 520); };
  }
  function close() {
    if (!dlg) return; stopGame(); dlg.remove(); dlg = null; host.classList.remove('open'); document.documentElement.style.overflow = keep;
    if (back && back.isConnected) back.focus({ preventScroll: true });
  }
  root.addEventListener('keydown', function (e) {
    if (!dlg) return;
    if (e.key === 'Escape') { e.stopPropagation(); close(); }
    if (e.key === 'Tab') { var f = [].filter.call(dlg.querySelectorAll('button,a'), function (n) { return n.offsetParent; }), a = root.activeElement, i = f.indexOf(a); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } }
  });
  function stage(cls, html) { var c = dlg.querySelector('.card'), o = c.querySelector('.stage'); if (o) o.remove(); var s = el('<div class="stage ' + cls + '">' + html + '</div>'); c.appendChild(s); return s; }
  function waClick(where) { track('whatsapp_click', { section: 'festive_christmas', link_text: where }); track('generate_lead', { method: 'whatsapp', section: 'festive_christmas' }); }

  var GIFT = "Merry Christmas TechVision! I opened Santa's gift on your website. Please send my free ad plan.\nProject: ___\nCity: ___\nMonthly budget: ___";
  function reveal() {
    if (!dlg) return; jingle();
    var s = stage('s2', '<div class="pop"><div class="ho">Ho ho ho!</div>' + SANTA + '</div><div class="tag"><small>Your Christmas gift</small><h2>A free ad plan for your project</h2><p>Budget, expected leads and site visits, made for your project and sent on WhatsApp.</p>' +
      '<a class="btn wa" target="_blank" rel="noopener" href="' + waLink(WA, GIFT) + '">' + WAI + 'Get my gift on WhatsApp</a><button class="btn play" type="button">Play Santa\'s 30-second game</button></div>');
    s.querySelector('.wa').onclick = function () { waClick('gift'); };
    s.querySelector('.play').onclick = game; s.querySelector('.wa').focus({ preventScroll: true });
  }

  function confetti() {
    if (calm || !dlg) return;
    var cv = document.createElement('canvas'); cv.style.zIndex = 4; dlg.querySelector('.card').appendChild(cv);
    var c = cv.getContext('2d'), W = cv.clientWidth, H = cv.clientHeight, d = Math.min(2, devicePixelRatio || 1), p = [], col = ['#FFC93C', '#FF4B3E', '#22B573', '#fff', '#5B9BFF', '#FF8A3D'], t0 = performance.now(), last = t0;
    cv.width = W * d; cv.height = H * d;
    for (var i = 0; i < 130; i++) { var a = -Math.PI / 2 + (Math.random() - .5) * 1.700, v = 380 + Math.random() * 520; p.push({ x: W / 2, y: H * .64, vx: Math.cos(a) * v, vy: Math.sin(a) * v, s: 5 + Math.random() * 7, r: Math.random() * 6, w: (Math.random() - .5) * 14, c: col[i % 6], o: i % 3 }); }
    (function f(now) {
      var dt = Math.min(.04, Math.max(0, (now - last) / 1000)); last = now; c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H);
      p.forEach(function (q) { q.vy += 760 * dt; q.vx *= 1 - 1.100 * dt; q.vy *= 1 - .7 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.r += q.w * dt; c.save(); c.translate(q.x, q.y); c.rotate(q.r); c.fillStyle = q.c; if (q.o) c.fillRect(-q.s / 2, -q.s / 4, q.s, q.s / 2 * Math.abs(Math.cos(q.r * 2)) + 1); else { c.beginPath(); c.arc(0, 0, q.s / 3, 0, 7); c.fill(); } c.restore(); });
      if (now - t0 < 3600 && cv.isConnected) requestAnimationFrame(f); else cv.remove();
    })(t0);
  }

  /* ------------------------------------------------------------ the game: light up every home */
  var gs = null;
  function stopGame() { if (gs) { gs.on = false; gs = null; } }
  function game() {
    stopGame(); wake(); track('festive_game_start', { festival: 'christmas' });
    var s = stage('s3', '<canvas></canvas><div class="ride">' + SLEIGH + '</div><div class="hud" aria-live="off"><div><span class="t">30</span>s</div><div><span class="n">0</span> homes</div></div><div class="how">Tap to drop a gift down the chimney<span>Every hit lights up a home. Drop a little early.</span></div>');
    s.setAttribute('tabindex', '0'); s.setAttribute('aria-label', 'Game. Press space to drop a gift into a chimney.'); s.style.outline = 'none'; s.focus({ preventScroll: true });
    var cv = s.querySelector('canvas'), c = cv.getContext('2d'), d = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight; cv.width = W * d; cv.height = H * d;
    var ride = s.querySelector('.ride'), rw = ride.offsetWidth, T = s.querySelector('.t'), N = s.querySelector('.n'), how = s.querySelector('.how');
    var G = gs = { on: true }, homes = [], gifts = [], bits = [], hits = 0, streak = 0, left = 30, started = false, last = performance.now(), ground = H * .86, far = 0, lastTap = 0;
    var walls = [['#F2A65A', '#D9853A'], ['#E4604E', '#C4463A'], ['#5E8BE0', '#4470C6'], ['#58B08A', '#3F9572'], ['#EDD9B4', '#D6BE92'], ['#B07CC6', '#9561AC']];
    function add(x) { var w = 104 + Math.random() * 36, h = 86 + Math.random() * 60, k = walls[Math.floor(Math.random() * walls.length)]; homes.push({ x: x, w: w, h: h, k: k, cx: w * (Math.random() < .5 ? .26 : .72), lit: 0, r: 38 + Math.random() * 16, th: 62 + Math.random() * 46, tx: w + 26 + Math.random() * 12 }); return x + w + 58 + Math.random() * 46; }
    var nx = W * .55; while (nx < W * 2) nx = add(nx);
    var stars = []; for (var i = 0; i < 60; i++) stars.push([Math.random() * W, Math.random() * H * .5, Math.random() * 1.500 + .4, Math.random() * 6]);
    function chim(o) { return { x: o.x + o.cx, y: ground - o.h - o.r - 22 }; }
    function shoot(e) {
      if (e && e.type === 'keydown') { if (e.key !== ' ' && e.key !== 'Enter') return; if (e.repeat) return; e.preventDefault(); }
      if (!G.on) return; var now = performance.now(); if (now - lastTap < 380) return; lastTap = now;
      if (!started) { started = true; how.style.opacity = 0; last = now; }
      gifts.push({ x: W * .035 + rw * .24, y: G.y + rw * .3, v: 40, a: 0, c: ['#D3222E', '#1F9D61', '#2F6FED'][gifts.length % 3] }); note(520, 0, .16, .05, 'triangle');
    }
    s.addEventListener('pointerdown', shoot); s.addEventListener('keydown', shoot);
    function rr(x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); c.fill(); }
    function hill(y, a, len, off, col) { c.fillStyle = col; c.beginPath(); c.moveTo(0, H); for (var x = 0; x <= W + 12; x += 12) c.lineTo(x, y + Math.sin((x + off) / len) * a + Math.sin((x + off) / len * 2.300) * a * .4); c.lineTo(W, H); c.fill(); }
    function home(o, now) {
      var x = o.x, g = ground, h = o.h, w = o.w, L = o.lit, ch = chim(o);
      if (L) { var gl = c.createRadialGradient(x + w / 2, g - h / 2, 8, x + w / 2, g - h / 2, w); gl.addColorStop(0, 'rgba(255,205,90,' + .5 * L + ')'); gl.addColorStop(1, 'rgba(255,205,90,0)'); c.fillStyle = gl; c.fillRect(x - w, g - h - w, w * 3, h + w * 1.400); }
      // chimney
      c.fillStyle = '#8E3B32'; c.fillRect(ch.x - 14, ch.y, 28, o.r + 24); c.fillStyle = '#6E2A24'; for (var b = 0; b < 4; b++) c.fillRect(ch.x - 14 + (b % 2 ? 0 : 14), ch.y + 9 + b * 11, 14, 2); c.fillStyle = '#fff'; rr(ch.x - 20, ch.y - 7, 40, 11, 5);
      if (!L && started !== null) { c.fillStyle = 'rgba(255,201,60,' + (.45 + .35 * Math.sin(now / 170)) + ')'; c.beginPath(); c.moveTo(ch.x - 9, ch.y - 30); c.lineTo(ch.x + 9, ch.y - 30); c.lineTo(ch.x, ch.y - 17); c.fill(); }
      // walls
      c.fillStyle = o.k[0]; c.fillRect(x, g - h, w, h); c.fillStyle = o.k[1]; c.fillRect(x + w * .8, g - h, w * .2, h);
      if (!L) { c.fillStyle = 'rgba(12,24,70,.52)'; c.fillRect(x, g - h, w, h); }
      // roof + snow
      c.fillStyle = L ? '#7A2E2A' : '#3A2447'; c.beginPath(); c.moveTo(x - 10, g - h + 2); c.lineTo(x + w / 2, g - h - o.r); c.lineTo(x + w + 10, g - h + 2); c.fill();
      c.fillStyle = L ? '#fff' : '#C9D7F5'; c.beginPath(); c.moveTo(x - 14, g - h + 3); c.lineTo(x + w / 2, g - h - o.r - 7); c.lineTo(x + w + 14, g - h + 3); c.quadraticCurveTo(x + w + 4, g - h + 9, x + w - 4, g - h - 2); c.lineTo(x + w / 2, g - h - o.r + 13); c.lineTo(x + 4, g - h - 2); c.quadraticCurveTo(x - 4, g - h + 9, x - 14, g - h + 3); c.fill();
      // windows and door
      var ws = L ? '#FFE28A' : '#1B2A5C'; [[.13, .22], [.62, .22]].forEach(function (q) { var wx = x + w * q[0], wy = g - h + h * q[1], ww = w * .24, wh = h * .28; c.fillStyle = '#fff'; c.globalAlpha = L ? 1 : .35; c.fillRect(wx - 2, wy - 2, ww + 4, wh + 4); c.globalAlpha = 1; c.fillStyle = ws; c.fillRect(wx, wy, ww, wh); c.fillStyle = 'rgba(255,255,255,' + (L ? .9 : .3) + ')'; c.fillRect(wx + ww / 2 - 1, wy, 2, wh); c.fillRect(wx, wy + wh / 2 - 1, ww, 2); });
      c.fillStyle = L ? '#7B3F1D' : '#2B1E3E'; rr(x + w * .4, g - h * .44, w * .2, h * .44 + 4, 5); if (L) { c.strokeStyle = '#22B573'; c.lineWidth = 4; c.beginPath(); c.arc(x + w * .5, g - h * .29, w * .055, 0, 7); c.stroke(); }
    }
    function pine(x, h) { c.fillStyle = '#4A2C1C'; c.fillRect(x - 4, ground - 10, 8, 14); for (var i = 0; i < 3; i++) { var y = ground - 6 - i * h * .27, w = h * (.36 - i * .085), t = h * .46; c.fillStyle = ['#16573C', '#1B6A49', '#217D57'][i]; c.beginPath(); c.moveTo(x - w, y); c.lineTo(x, y - t); c.lineTo(x + w, y); c.fill(); c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.moveTo(x, y - t); c.lineTo(x + w * .42, y - t * .56); c.lineTo(x + w * .1, y - t * .66); c.lineTo(x - w * .14, y - t * .52); c.lineTo(x - w * .42, y - t * .56); c.fill(); } }
    function present(q) { c.save(); c.translate(q.x, q.y); c.rotate(q.a); c.fillStyle = q.c; rr(-12, -11, 24, 22, 4); c.fillStyle = '#FFD25C'; c.fillRect(-3, -11, 6, 22); c.fillRect(-12, -3, 24, 5); c.beginPath(); c.ellipse(-6, -14, 6, 4, .5, 0, 7); c.ellipse(6, -14, 6, 4, -.5, 0, 7); c.fill(); c.restore(); }
    function burst(x, y, col, n) { for (var i = 0; i < n; i++) { var a = Math.random() * 7, v = 40 + Math.random() * 150; bits.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 70, l: .7, c: col[i % col.length] }); } }
    function frame(now) {
      if (!G.on || !cv.isConnected) return; requestAnimationFrame(frame);
      var dt = Math.min(.045, Math.max(0, (now - last) / 1000)); last = now;
      var speed = (started ? 112 + (30 - left) * 3 : 46) * W / 420; far += speed * dt;
      if (started) { left -= dt; T.textContent = Math.max(0, Math.ceil(left)); T.parentNode.className = left < 6 ? 'low' : ''; if (left <= 0) { G.on = false; return result(hits); } }
      G.y = H * .15 + Math.sin(now / 420) * 7; ride.style.transform = 'translate(' + (W * .035) + 'px,' + G.y + 'px) rotate(' + Math.sin(now / 420) * 1.800 + 'deg)';
      c.setTransform(d, 0, 0, d, 0, 0);
      var sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#081236'); sky.addColorStop(.55, '#21397F'); sky.addColorStop(.86, '#6C82C9'); c.fillStyle = sky; c.fillRect(0, 0, W, H);
      stars.forEach(function (q) { c.globalAlpha = .45 + .45 * Math.sin(now / 600 + q[3]); c.fillStyle = '#fff'; c.beginPath(); c.arc(q[0], q[1], q[2], 0, 7); c.fill(); }); c.globalAlpha = 1;
      var mx = W * .8, my = H * .2; var mg = c.createRadialGradient(mx, my, 20, mx, my, 110); mg.addColorStop(0, 'rgba(255,240,190,.4)'); mg.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = mg; c.fillRect(mx - 120, my - 120, 240, 240); c.fillStyle = '#FFF3CE'; c.beginPath(); c.arc(mx, my, 32, 0, 7); c.fill(); c.fillStyle = '#F2DFA6'; [[-9, -7, 6], [10, 6, 8], [-5, 13, 4]].forEach(function (q) { c.beginPath(); c.arc(mx + q[0], my + q[1], q[2], 0, 7); c.fill(); });
      hill(H * .62, 20, 120, far * .15, '#4A61AE'); hill(H * .72, 16, 90, far * .35, '#8299DA');
      homes.forEach(function (o) { o.x -= speed * dt; if (o.lit && o.lit < 1) o.lit = Math.min(1, o.lit + dt * 5); pine(o.x + o.tx, o.th); home(o, now); });
      nx -= speed * dt; while (nx < W * 1.600) nx = add(nx); while (homes.length && homes[0].x + homes[0].w < -90) { if (started && !homes[0].lit) streak = 0; homes.shift(); }
      hill(ground + 4, 5, 60, far, '#fff'); hill(ground + H * .062, 6, 110, far * 1.250, '#E1EAFE');
      gifts = gifts.filter(function (q) {
        var py = q.y; q.v += 720 * dt; q.y += q.v * dt; q.a += dt * 2.600; present(q);
        for (var i = 0; i < homes.length; i++) { var o = homes[i], ch = chim(o); if (!o.lit && Math.abs(q.x - ch.x) < 27 && py <= ch.y + 6 && q.y >= ch.y - 12) { o.lit = .05; hits++; streak++; N.textContent = hits; burst(ch.x, ch.y - 6, ['#FFC93C', '#fff', '#FF8A3D'], 22); bits.push({ x: ch.x, y: ch.y - 24, vx: 0, vy: -46, l: 1, txt: streak > 2 ? streak + ' in a row!' : 'Home lit!' }); bell([784, 880, 988, 1046, 1175, 1318][Math.min(5, streak - 1)], 0); return false; } }
        if (q.y > ground + 6) { burst(q.x, ground + 4, ['#fff', '#DCE7FF'], 10); note(150, 0, .14, .06); streak = 0; return false; }
        return true;
      });
      bits = bits.filter(function (q) { q.l -= dt * 1.150; if (q.l <= 0) return false; q.x += q.vx * dt; q.y += q.vy * dt; if (!q.txt) q.vy += 300 * dt; c.globalAlpha = Math.min(1, q.l * 2); if (q.txt) { c.font = '800 17px "Plus Jakarta Sans",sans-serif'; c.textAlign = 'center'; c.lineWidth = 5; c.strokeStyle = 'rgba(8,18,54,.75)'; c.strokeText(q.txt, q.x, q.y); c.fillStyle = '#FFE28A'; c.fillText(q.txt, q.x, q.y); } else { c.fillStyle = q.c; c.beginPath(); c.arc(q.x, q.y, 3, 0, 7); c.fill(); } c.globalAlpha = 1; return true; });
    }
    requestAnimationFrame(frame);
  }
  function result(n) {
    if (!dlg) return;
    var best = Math.max(n, +get(localStorage, 'tvx-best') || 0), isBest = n > 0 && n >= best; put(localStorage, 'tvx-best', best); track('festive_game_end', { festival: 'christmas', score: n });
    var line = n >= 15 ? 'Santa wants you on his team.' : n >= 8 ? 'Great aim. Santa is impressed.' : n ? 'Good start. Drop a little earlier next time.' : 'Santa says: drop just before the chimney.';
    var s = stage('s2', '<div class="pop" style="width:min(180px,44%)">' + SANTA + '</div><div class="tag"><div class="num">' + n + '</div><h2>' + (n === 1 ? 'home' : 'homes') + ' lit up</h2><p>' + line + (isBest ? ' This is your best score.' : ' Your best is ' + best + '.') + '</p>' +
      '<a class="btn wa" target="_blank" rel="noopener" href="' + waLink(WA, GIFT + '\nMy Santa score: ' + n) + '">' + WAI + 'Get my free ad plan</a><div class="row"><button class="btn line again" type="button">Play again</button><a class="btn line share" target="_blank" rel="noopener" href="' + waLink('', "I lit up " + n + " homes in Santa's 30-second game. Can you beat me? " + SITE) + '">Challenge a friend</a></div></div>');
    s.querySelector('.wa').onclick = function () { waClick('gift after game'); }; s.querySelector('.again').onclick = game;
    s.querySelector('.share').onclick = function () { track('share', { method: 'whatsapp', content_type: 'festive_game' }); };
    s.querySelector('.again').focus({ preventScroll: true }); if (n >= 8) confetti(); jingle();
  }

  /* ------------------------------------------------------------ start */
  track('festive_shown', { festival: 'christmas' });
  if (get(localStorage, 'tvx-hide') === day && !/festive=/.test(location.search)) return;
  function start() {
    if (calm || get(sessionStorage, 'tvx-flown')) { gift(0); pageSnow(); return; }
    put(sessionStorage, 'tvx-flown', '1'); pageSnow(); setTimeout(fly, 700);
  }
  // never talk over the site's own opening screen
  (function wait(n) { var p = document.getElementById('preloader'); if (p && n < 40 && getComputedStyle(p).visibility !== 'hidden' && getComputedStyle(p).display !== 'none') setTimeout(function () { wait(n + 1); }, 250); else if (document.hidden) document.addEventListener('visibilitychange', function v() { document.removeEventListener('visibilitychange', v); start(); }); else start(); })(0);
})();
