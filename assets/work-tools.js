/* Homepage "Use these today" tools: Plot Quote Maker, Spot the Real Buyer, WhatsApp Message Maker.
   Everything runs in the visitor's browser. Nothing is saved or sent anywhere. */
(function () {
  'use strict';
  var box = document.getElementById('experience');
  if (!box) return;
  function $(id) { return document.getElementById(id); }
  function track(n, p) { if (typeof window.gtag === 'function') window.gtag('event', n, p || {}); }
  var used = {};
  function use(tool) { if (!used[tool]) { used[tool] = 1; track('tool_use', { tool: tool }); } }
  // api.whatsapp.com lets the visitor pick their own buyer, and is not counted as a lead for us
  function share(t) { return 'https://api.whatsapp.com/send?text=' + encodeURIComponent(t); }
  function copy(btn, t) {
    var label = btn.querySelector('span'), old = label.textContent;
    function ok() { label.textContent = 'Copied'; setTimeout(function () { label.textContent = old; }, 1600); }
    function old_way() { var a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); ok(); } catch (e) {} a.remove(); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, old_way); else old_way();
  }

  /* tabs */
  var tabs = [].slice.call(box.querySelectorAll('.wt-tab'));
  function pick(t, focus) {
    tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', on ? 'true' : 'false'); x.tabIndex = on ? 0 : -1; $(x.getAttribute('aria-controls')).hidden = !on; });
    if (focus) t.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { pick(t); });
    t.addEventListener('keydown', function (e) {
      var n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (n !== undefined) { e.preventDefault(); pick(tabs[(n + tabs.length) % tabs.length], true); }
    });
  });

  /* ------------------------------------------------------------ 1. plot quote maker */
  var SQFT = { sqft: 1, sqm: 10.7639, guntha: 1089, acre: 43560 };
  function num(id) { var v = parseFloat(String($(id).value).replace(/,/g, '')); return isFinite(v) && v > 0 ? v : 0; }
  function rs(n) { return '\u20B9' + Math.round(n).toLocaleString('en-IN'); }
  function words(n) { return n >= 1e7 ? (n / 1e7).toFixed(2).replace(/\.?0+$/, '') + ' crore' : n >= 1e5 ? (n / 1e5).toFixed(2).replace(/\.?0+$/, '') + ' lakh' : ''; }
  function trim(n) { return n >= 100 ? Math.round(n).toLocaleString('en-IN') : n >= 1 ? n.toFixed(2).replace(/\.?0+$/, '') : n.toFixed(3).replace(/\.?0+$/, ''); }
  var q = {};
  function quote() {
    var area = num('wqArea') * SQFT[$('wqUnit').value], rate = num('wqRate'), duty = Math.min(20, num('wqDuty')), other = num('wqOther');
    var price = area * rate, stamp = price * duty / 100, reg = Math.min(price * .01, 30000), total = price + stamp + reg + other;
    var down = +$('wqDown').value, yrs = +$('wqYears').value, intr = Math.min(40, num('wqInt')), loan = price * (100 - down) / 100, m = intr / 1200, n = yrs * 12;
    var emi = !loan ? 0 : m ? loan * m * Math.pow(1 + m, n) / (Math.pow(1 + m, n) - 1) : loan / n;
    q = { area: area, rate: rate, price: price, stamp: stamp, duty: duty, reg: reg, other: other, total: total, now: price * down / 100, down: down, emi: emi, yrs: yrs, intr: intr };
    $('wqConv').textContent = area ? [['sqft', 'sq ft'], ['sqm', 'sq m'], ['guntha', 'guntha'], ['acre', 'acre']].filter(function (u) { return u[0] !== $('wqUnit').value; }).map(function (u) { return trim(area / SQFT[u[0]]) + ' ' + u[1]; }).join('  =  ') : 'Type the plot size';
    $('wqDownO').textContent = down + '%'; $('wqYearsO').textContent = yrs + (yrs === 1 ? ' year' : ' years');
    $('wqPrice').textContent = rs(price); $('wqStamp').textContent = rs(stamp); $('wqStampL').textContent = 'Stamp duty (' + duty + '%)'; $('wqReg').textContent = rs(reg);
    $('wqOtherR').hidden = !other; $('wqOtherV').textContent = rs(other);
    $('wqTotal').textContent = rs(total); $('wqWords').textContent = words(total) ? 'about ' + words(total) + ' rupees' : '';
    $('wqNow').textContent = rs(q.now); $('wqEmi').textContent = emi ? rs(emi) : 'No EMI';
    $('wqName').textContent = $('wqProj').value.trim() || 'Your project';
    [].forEach.call(box.querySelectorAll('.wq-chip'), function (c) { c.setAttribute('aria-pressed', +c.dataset.d === duty ? 'true' : 'false'); });
    $('wqSend').href = share(quoteText());
  }
  function quoteText() {
    var l = ['*' + ($('wqProj').value.trim() || 'Plot') + ' - cost estimate*', '', 'Plot size: ' + trim(q.area) + ' sq ft', 'Rate: ' + rs(q.rate) + ' per sq ft', 'Plot price: ' + rs(q.price), 'Stamp duty (' + q.duty + '%): ' + rs(q.stamp), 'Registration: ' + rs(q.reg)];
    if (q.other) l.push('Other charges: ' + rs(q.other));
    l.push('*Total: ' + rs(q.total) + '*', '', 'Booking amount (' + q.down + '%): ' + rs(q.now));
    if (q.emi) l.push('EMI on the balance: ' + rs(q.emi) + ' a month (' + q.yrs + (q.yrs === 1 ? ' year' : ' years') + ' at ' + q.intr + '%)');
    l.push('', 'This is an estimate. Final government charges and loan terms may differ.');
    return l.join('\n');
  }
  ['wqProj', 'wqArea', 'wqUnit', 'wqRate', 'wqDuty', 'wqOther', 'wqDown', 'wqYears', 'wqInt'].forEach(function (id) { $(id).addEventListener('input', function () { use('plot_quote'); quote(); }); });
  $('wqUnit').addEventListener('change', quote);
  [].forEach.call(box.querySelectorAll('.wq-chip'), function (c) { c.addEventListener('click', function () { $('wqDuty').value = c.dataset.d; use('plot_quote'); quote(); }); });
  $('wqSend').addEventListener('click', function () { track('share', { method: 'whatsapp', content_type: 'plot_quote' }); });
  $('wqCopy').addEventListener('click', function () { copy(this, quoteText()); });
  quote();

  /* ------------------------------------------------------------ 2. spot the real buyer */
  // Practice leads written for this game. No real person is shown.
  var LEADS = [
    ['Rahul', 'Can I come this Sunday with my wife? Which gate should I reach?', 1, 'Coming with family means the decision is close. Fix a time now.'],
    ['Sneha', 'Is it NA and RERA approved? Please send the 7/12.', 1, 'People who ask for papers are getting ready to pay.'],
    ['Imran', 'My budget is 25 lakh and my loan is already approved.', 1, 'Budget and loan are both ready. Call this one first.'],
    ['Pooja', 'Which bank gives a loan on this plot?', 1, 'She is working out how to pay. That is a buyer.'],
    ['Vikas', 'I saw the site yesterday. What is the last price for plot 14?', 1, 'He names one plot. He has already chosen.'],
    ['Farhan', 'I live in Dubai. Can someone show me the site on a video call?', 1, 'Far away, but asking to see it. Do the video call.'],
    ['Meena', 'Is the corner plot still free? I want east facing.', 1, 'Such exact needs come from serious buyers.'],
    ['Arjun', 'Too costly! Why is the rate so high?', 1, 'A tricky one. Arguing about price is interest. Call and explain the value.'],
    ['Kavita', 'I am at work. Call me after 8 pm.', 1, 'She gave you a time. Call at 8 sharp.'],
    ['Suresh', 'Price?', 0, 'One word tells you nothing yet. Send a WhatsApp asking budget first, then decide.'],
    ['Nikhil', 'Is there any job in your company?', 0, 'He wants a job, not a plot.'],
    ['Unknown', 'I clicked by mistake.', 0, 'Mark it as junk, so your ads can learn.'],
    ['Ravi', 'I am also a broker. Send me your buyer list.', 0, 'Not a buyer. Talk to him later as a partner.'],
    ['Deepak', '1000 sq ft for 2 lakh only. Yes or no?', 0, 'Budget is far too low for now. Keep him for a later project.'],
    ['Aarti', 'I need plot rates for my college project.', 0, 'Reply politely, but she is not buying.'],
    ['Mohan', 'Send details. (No reply to your last 4 messages)', 0, 'Four messages and silence. Move to a monthly update list.']
  ];
  var deck = [], at = 0, score = 0, run = 0, best = 0, tick = 0, left = 0, busy = false, stage = $('wgStage');
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function begin() {
    use('buyer_game');
    var good = shuffle(LEADS.filter(function (l) { return l[2]; })).slice(0, 5), bad = shuffle(LEADS.filter(function (l) { return !l[2]; })).slice(0, 3);
    deck = shuffle(good.concat(bad)); at = score = run = best = 0; $('wgStart').hidden = true; $('wgEnd').hidden = true; $('wgPlay').hidden = false; dots(); next();
  }
  function dots() { $('wgDots').innerHTML = deck.map(function (d) { return '<i class="' + (d.r === undefined ? '' : d.r ? 'y' : 'n') + '"></i>'; }).join(''); }
  function next() {
    if (at >= deck.length) return finish();
    var d = deck[at]; busy = false; delete d.r;
    stage.innerHTML = '<div class="wg-card"><div class="wg-top"><span class="wg-av"></span><span><b></b><small>New lead from your ad</small></span><span class="wg-time"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15"/><circle class="v" cx="18" cy="18" r="15"/></svg><em>10</em></span></div><p class="wg-msg"></p><div class="wg-say" hidden></div><span class="wg-st call">CALL FIRST</span><span class="wg-st wait">NOT NOW</span></div>';
    var c = stage.firstChild; c.querySelector('.wg-av').textContent = d[0].charAt(0); c.querySelector('b').textContent = d[0]; c.querySelector('.wg-msg').textContent = d[1];
    $('wgBtns').hidden = false; $('wgNext').hidden = true; $('wgCount').textContent = 'Lead ' + (at + 1) + ' of ' + deck.length; $('wgScore').textContent = score;
    drag(c); left = 10; clearInterval(tick);
    var ring = c.querySelector('.v'), em = c.querySelector('em');
    tick = setInterval(function () { if (!c.isConnected || c.closest('[hidden]') || document.hidden) return; left -= .1; em.textContent = Math.max(0, Math.ceil(left)); ring.style.strokeDashoffset = 94.2 * (1 - left / 10); if (left <= 0) answer(-1); }, 100);
  }
  function answer(a) {
    if (busy || at >= deck.length) return; busy = true; clearInterval(tick);
    var d = deck[at], ok = a === d[2], c = stage.firstChild, s = c.querySelector('.wg-say');
    d.r = ok; if (ok) { score++; run++; best = Math.max(best, run); } else run = 0;
    c.style.transform = ''; c.classList.remove('go-call', 'go-wait'); c.classList.add(ok ? 'ok' : 'no');
    s.hidden = false; s.innerHTML = '<b></b> <span></span>';
    s.firstChild.textContent = a === -1 ? 'Too slow.' : ok ? (run > 2 ? run + ' in a row!' : 'Right.') : d[2] ? 'This was a real buyer.' : 'This one can wait.';
    s.lastChild.textContent = d[3];
    $('wgScore').textContent = score; $('wgBtns').hidden = true; $('wgNext').hidden = false; $('wgNext').textContent = at === deck.length - 1 ? 'See my result' : 'Next lead'; $('wgNext').focus({ preventScroll: true }); dots(); at++;
  }
  function drag(c) {
    var x0 = null, dx = 0;
    c.addEventListener('pointerdown', function (e) { if (busy) return; x0 = e.clientX; dx = 0; c.setPointerCapture(e.pointerId); c.style.transition = 'none'; });
    c.addEventListener('pointermove', function (e) { if (x0 === null || busy) return; dx = e.clientX - x0; c.style.transform = 'translateX(' + dx + 'px) rotate(' + dx / 22 + 'deg)'; c.classList.toggle('go-call', dx > 40); c.classList.toggle('go-wait', dx < -40); });
    function up() { if (x0 === null) return; x0 = null; c.style.transition = ''; if (Math.abs(dx) > 90) answer(dx > 0 ? 1 : 0); else { c.style.transform = ''; c.classList.remove('go-call', 'go-wait'); } }
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
  }
  function finish() {
    clearInterval(tick); $('wgPlay').hidden = true; $('wgEnd').hidden = false; track('game_end', { tool: 'buyer_game', score: score });
    var n = deck.length; $('wgFinal').textContent = score + '/' + n;
    $('wgTitle').textContent = score >= n - 1 ? 'You can smell a real buyer.' : score >= n - 3 ? 'Good eye. A few slipped past.' : 'Real buyers are slipping past you.';
    $('wgText').textContent = score >= n - 1 ? 'Now let your sales team try. Do they pick the same leads?' : 'Look for three signs: they ask to visit, they ask for papers, or they talk about how to pay.';
    $('wgShare').href = share('I spotted ' + score + ' of ' + n + ' real buyers in this 1-minute game. Can you beat me? https://ag1001.tech/#experience');
  }
  $('wgGo').addEventListener('click', begin); $('wgAgain').addEventListener('click', begin); $('wgNext').addEventListener('click', next);
  $('wgCall').addEventListener('click', function () { answer(1); }); $('wgWait').addEventListener('click', function () { answer(0); });
  $('wgShare').addEventListener('click', function () { track('share', { method: 'whatsapp', content_type: 'buyer_game' }); });
  $('wt-panel-game').addEventListener('keydown', function (e) { if ($('wgPlay').hidden || busy) return; if (e.key === 'ArrowRight') answer(1); else if (e.key === 'ArrowLeft') answer(0); });

  /* ------------------------------------------------------------ 3. WhatsApp message maker */
  var MSG = {
    new: {
      en: 'Hi {b}, thank you for your enquiry about {p}. I am {m}. Shall I send you the price list, layout and location here? Which plot size are you looking for?',
      hl: 'Namaste {b} ji, {p} mein interest dikhane ke liye dhanyavaad. Mera naam {m} hai. Kya main aapko rate, layout aur location yahin bhej doon? Aap kis size ka plot dekh rahe hain?',
      hi: 'नमस्ते {b} जी, {p} में रुचि दिखाने के लिए धन्यवाद। मेरा नाम {m} है। क्या मैं आपको रेट, लेआउट और लोकेशन यहीं भेज दूँ? आप किस साइज़ का प्लॉट देख रहे हैं?',
      mr: 'नमस्कार {b} जी, {p} बद्दल चौकशी केल्याबद्दल धन्यवाद. माझे नाव {m}. तुम्हाला दर, लेआउट आणि लोकेशन इथेच पाठवू का? तुम्हाला कोणत्या साइजचा प्लॉट हवा आहे?' },
    quiet: {
      en: 'Hi {b}, I had sent you the details of {p}. Did you get time to see them? If you are still looking, tell me your budget and size, and I will send only what fits.',
      hl: 'Namaste {b} ji, humne aapko {p} ki details bheji thi. Kya aap dekh paaye? Agar aap abhi bhi plot dekh rahe hain, to apna budget aur size bata dijiye. Hum sirf wahi options bhejenge jo aapke kaam ke hon.',
      hi: 'नमस्ते {b} जी, हमने आपको {p} की जानकारी भेजी थी। क्या आप देख पाए? अगर आप अभी भी प्लॉट देख रहे हैं, तो अपना बजट और साइज़ बता दीजिए। हम सिर्फ़ वही विकल्प भेजेंगे जो आपके काम के हों।',
      mr: 'नमस्कार {b} जी, आम्ही तुम्हाला {p} ची माहिती पाठवली होती. तुम्ही पाहिली का? तुम्ही अजूनही प्लॉट शोधत असाल, तर तुमचे बजेट आणि साइज सांगा. आम्ही फक्त तुमच्या कामाचे पर्याय पाठवू.' },
    visit: {
      en: 'Hi {b}, a reminder of your site visit to {p} tomorrow. What time suits you? Tell me and I will send the location. Your family is welcome too.',
      hl: 'Namaste {b} ji, kal aapki {p} ki site visit hai. Aapko kaunsa time theek rahega? Bata dijiye, hum location bhej denge. Parivaar ko bhi saath la sakte hain.',
      hi: 'नमस्ते {b} जी, कल आपकी {p} की साइट विज़िट है। आपको कौन सा समय ठीक रहेगा? बता दीजिए, हम लोकेशन भेज देंगे। परिवार को भी साथ ला सकते हैं।',
      mr: 'नमस्कार {b} जी, उद्या तुमची {p} ची साइट व्हिजिट आहे. तुम्हाला कोणती वेळ सोयीची आहे? सांगा, आम्ही लोकेशन पाठवू. कुटुंबालाही सोबत आणू शकता.' },
    after: {
      en: 'Hi {b}, thank you for visiting {p}. What did you like, and what is still on your mind: price, location or papers? I will get you a clear answer.',
      hl: 'Namaste {b} ji, {p} dekhne aane ke liye dhanyavaad. Aapko kya pasand aaya, aur abhi kis baat ka sawaal hai: rate, location ya papers? Hum saaf jawab denge.',
      hi: 'नमस्ते {b} जी, {p} देखने आने के लिए धन्यवाद। आपको क्या पसंद आया, और अभी किस बात का सवाल है: रेट, लोकेशन या कागज़ात? हम साफ़ जवाब देंगे।',
      mr: 'नमस्कार {b} जी, {p} पाहायला आल्याबद्दल धन्यवाद. तुम्हाला काय आवडले, आणि अजून कशाबद्दल प्रश्न आहे: दर, लोकेशन की कागदपत्रे? आम्ही स्पष्ट उत्तर देऊ.' },
    price: {
      en: 'Hi {b}, I understand the price of {p} matters to you. What budget are you comfortable with? I will show you the right size, or a payment plan that fits.',
      hl: 'Namaste {b} ji, hum samajhte hain ki {p} ka rate aapke liye important hai. Aap kis budget mein comfortable hain? Hum usi hisaab se sahi size ya payment plan dikha denge.',
      hi: 'नमस्ते {b} जी, हम समझते हैं कि {p} का रेट आपके लिए मायने रखता है। आप किस बजट में सहज हैं? हम उसी हिसाब से सही साइज़ या पेमेंट प्लान दिखा देंगे।',
      mr: 'नमस्कार {b} जी, {p} चा दर तुमच्यासाठी महत्त्वाचा आहे, हे आम्ही समजतो. तुम्हाला किती बजेट सोयीचे आहे? त्यानुसार आम्ही योग्य साइज किंवा पेमेंट प्लॅन दाखवू.' },
    family: {
      en: 'Hi {b}, buying a plot is a family decision, so take your time. Would a short video call with your family help? I can show {p} live from the site and answer their questions.',
      hl: 'Namaste {b} ji, plot lena parivaar ka faisla hota hai, aaram se sochiye. Kya parivaar ke saath ek chhoti video call theek rahegi? Hum site se {p} live dikha denge aur unke sawaalon ke jawab denge.',
      hi: 'नमस्ते {b} जी, प्लॉट लेना परिवार का फ़ैसला होता है, आराम से सोचिए। क्या परिवार के साथ एक छोटी वीडियो कॉल ठीक रहेगी? हम साइट से {p} लाइव दिखा देंगे और उनके सवालों के जवाब देंगे।',
      mr: 'नमस्कार {b} जी, प्लॉट घेणे हा कुटुंबाचा निर्णय असतो, निवांत विचार करा. कुटुंबासोबत एक छोटा व्हिडिओ कॉल चालेल का? आम्ही साइटवरून {p} लाइव्ह दाखवू आणि त्यांच्या प्रश्नांची उत्तरे देऊ.' }
  };
  var text = '';
  function val(n) { return box.querySelector('input[name="' + n + '"]:checked').value; }
  function message() {
    var lang = val('wml'), v = { b: $('wmB').value.trim() || (lang === 'hi' || lang === 'mr' ? 'राहुल' : 'Rahul'), p: $('wmP').value.trim() || (lang === 'hi' || lang === 'mr' ? 'हमारे प्रोजेक्ट' : 'our project'), m: $('wmM').value.trim() || (lang === 'hi' || lang === 'mr' ? 'अमित' : 'Amit') };
    if (lang === 'mr' && !$('wmP').value.trim()) v.p = 'आमच्या प्रोजेक्ट';
    text = MSG[val('wms')][lang].replace(/\{(\w)\}/g, function (_, k) { return v[k]; });
    var b = $('wmOut'); b.textContent = text; b.lang = lang === 'hl' ? 'hi-Latn' : lang; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
    $('wmSend').href = share(text);
  }
  $('wt-panel-msg').addEventListener('input', function () { use('message_maker'); message(); });
  $('wmCopy').addEventListener('click', function () { copy(this, text); });
  $('wmSend').addEventListener('click', function () { track('share', { method: 'whatsapp', content_type: 'follow_up_message' }); });
  message();
})();
