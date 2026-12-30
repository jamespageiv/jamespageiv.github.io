/* From data to action: four hand-drawn journeys that share one variable engine.
   Click a step and a short burst plays, then holds. Nothing autoplays after the first view. */
(function () {
  var STAR = '&#9733;&#9733;&#9733;&#9733;&#9733;';
  var SHOE = '<svg class="shoe" viewBox="0 0 120 60"><path d="M8 44C8 31 10 25 16 23L34 19L42 7L56 9C60 15 64 21 74 23C90 25 104 31 112 39C116 42 116 46 112 47L8 47Z"/><path d="M8 47V53C8 55 10 55 12 55H110C114 55 117 51 115 47"/><path d="M16 23C22 27 30 27 34 19"/><path d="M42 16L51 22M49 13L58 19M56 14L65 20"/><path d="M38 39C58 31 80 33 98 41"/><path d="M8 36H14"/></svg>';
  var SHOE_X = ['', '<path d="M7 51H113"/>', '<path d="M12 58l4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4"/>', '<path d="M60 9C66 9 70 12 72 16"/><path d="M20 30H30"/>'];
  function sh(n) { return '<img class="shoe" src="img/shoes/shoe' + n + '.jpg" alt="">'; }
  function shoeV(n) { return sh(n + 1); }
  var MAG = '<svg class="mag" viewBox="0 0 20 20"><circle cx="8" cy="8" r="5.5"/><path d="M12.5 12.5L18 18"/></svg>';
  function B(x, y, w, h, html, cls, d) { return { x: x, y: y, w: w, h: h, html: html || '', cls: cls || '', d: d || 0 }; }
  function pills(arr, sel) { return '<span class="pr">' + arr.map(function (t) { return '<span class="pl' + (t === sel ? ' pk' : '') + '">' + t + '</span>'; }).join('') + '</span>'; }
  function sizeGrid(sel) {
    return '<div class="sg-h"><b>SELECT SIZE</b><u>Size guide</u></div><div class="sg">' + ALLSZ.map(function (z) { var t = parseFloat(z).toFixed(1); return '<span' + (t === sel ? ' class="pk"' : '') + '>' + t + '</span>'; }).join('') + '</div>';
  }
  function card(tag, name, price, n, sel) { return B(0, 0, 0, 0, '<small class="pt">' + tag + '</small>' + sh(n) + '<b>' + name + '</b><em>' + STAR + ' 4.9</em><em>' + price + '</em>', sel || ''); }
  function sc2(x, y, v, name, price, old, d) {
    return B(x, y, 22, 60, (old ? '<small class="sale">SALE</small>' : '') + shoeV(v) + '<b>' + name + '</b><em class="pr2">' + price + (old ? ' <s>' + old + '</s>' : '') + '</em><em>' + STAR + ' 4.8</em>', 'sp', d);
  }
  function at(b, x, y, w, h, d) { b.x = x; b.y = y; b.w = w; b.h = h; if (d) b.d = d; return b; }
  function bub(x, y, w, h, html, cls, d) { return B(x, y, w, h, html, 'bub sm ' + (cls || ''), d); }
  var PHONE = B(26, 2, 48, 96, '<small>Messages</small>', 'top frame');
  var ALLSZ = ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12', '12.5', '13', '14', '15'], SIZES = ['7', '8', '9', '10', '11'], STYLES = ['Cushioned', 'Everyday', 'Speed', 'Trail'];
  function specs(a) { return a.map(function (r) { return '<span class="sx"><b>' + r[0] + '</b>' + r[1] + '</span>'; }).join(''); }
  function bars(a) { return a.map(function (r) { return '<small>' + r[0] + '</small><i class="br"><u style="--w:' + r[1] + '%"></u></i>'; }).join(''); }
  function av(n) { var s = ''; for (var i = 0; i < n; i++) s += '<span class="av"></span>'; return '<span class="avs">' + s + '</span>'; }
  function rev(q, n) { return sh(n) + '<span class="av"></span><em>' + STAR + '</em><small>"' + q + '"</small><small class="vr">Verified runner</small>'; }

  function qopts(z, sel) {
    if (z.pills) return '<span class="pr">' + z.o.map(function (t) { return '<span class="pl' + (t === sel ? ' pk' : '') + '">' + t + '</span>'; }).join('') + '</span>';
    return '<span class="qs">' + z.o.map(function (t) { return '<span' + (t === sel ? ' class="pk"' : '') + '>' + t + '</span>'; }).join('') + '</span>';
  }
  var QZ = [
    { n: 'Question 1 of 6', q: 'Where will you use these shoes?', o: ['Run or treadmill', 'Trail run or hike', 'Workout class or gym', 'Walk or everyday wear'], a: 'Run or treadmill' },
    { n: 'Question 2 of 6', q: 'What are you training for?', o: ['Health', '5K or 10K', 'Half marathon', 'Marathon', 'Ultra marathon (50K+)'], a: '5K or 10K' },
    { n: 'Question 3 of 6', q: 'When do you plan to use this shoe most of the time?', o: ['Race days', 'Training days'], a: 'Training days' },
    { n: 'Question 4 of 6', q: 'How long have you been running consistently?', o: ['0-2 years', '3-9 years', '10+ years'], a: '0-2 years' },
    { n: 'Question 5 of 6', q: 'What size do you wear?', o: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12', '13'], pills: 1, a: '9' },
    { n: 'Question 6 of 6', q: 'How do you like your shoes to fit?', o: ['Snug and locked in', 'True to size', 'Roomy for comfort'], a: 'True to size' }
  ];
  var QEV = []; QZ.forEach(function (z, k) {
    var t = 300 + k * 1700;
    if (k) { QEV.push({ at: t, i: 1, html: z.n }); QEV.push({ at: t, i: 2, html: '<b>' + z.q + '</b>' }); QEV.push({ at: t, i: 3, html: qopts(z) }); }
    QEV.push({ at: t + 850, i: 3, html: qopts(z, z.a) });
  });
  QEV.push({ at: 300 + 6 * 1700, i: 4, cls: 'press' });

  var VARS = {
    search: ['Search terms', '10K + work'], clicks: ['Site clicks', 'PLP, 1 model'], interest: ['Product interest', 'Office to Run'], signup: ['Sign-up CTA', 'Welcome offer'],
    email: ['Email engagement', 'Opened, clicked'], size: ['Shoe size and fit', '9, true to size'], style: ['Use and experience', 'Run, 5K or 10K, 0-2 yrs'], needs: ['Running needs', 'Distance, road'],
    reviews: ['Reviews read', '3 + race story'], plan: ['Training goal', '10K, 8 weeks'], social: ['Social signal', 'Club run, offer'],
    review: ['Review', '5 stars'], nextint: ['Next model', 'Asked'], waitlist: ['Waitlist', 'Joined']
  };

  var TABS = [
    { name: 'Acquisition', cls: 'ac-fly', n: '01', title: 'Acquisition', sub: 'From a paid search to a captured sign-up, with every signal feeding the profile', steps: [
      { t: 'Paid Search Ad', p: 'Search: "best running shoes for 10K and work". The ad click carries segment=EM25.', caps: ['Paid social segmentation', 'Segment tag on click'], vars: ['search'], seg: 'EM25', sc: {
        boxes: [B(8, 3, 84, 13, '<span class="pls">+</span><span class="ty"></span>' + MAG + '<span class="go">&rarr;</span>', 'bar spill'), B(4, 18, 92, 8, pills(['Men\'s', 'Women\'s', 'Cushioning', 'On sale', 'Get it tomorrow']), 'l ghost2', 1500), B(4, 28, 50, 6, '<b>Sponsored results</b>', 'l ghost2', 1700),
          sc2(3, 36, 0, 'Daily Trainer', '$120', '', 1900), sc2(27, 36, 1, 'Road Cruiser', '$114.99', '$150', 2150), sc2(51, 36, 2, 'Office to Run', '$135', '', 2400), sc2(75, 36, 3, 'Trail Light', '$102', '$170', 2650)],
        ty: { i: 0, text: 'best running shoes for 10K and work', at: 300, dur: 1500 },
        notes: [{ html: 'segment=EM25', x: 66, y: 27, at: 1500 }], ev: [{ at: 3600, i: 5, cls: 'sel' }] } },
      { t: 'Landing Page (PLP)', p: 'Tag is captured and stored in session. Routed to a tailored PLP highlighting three models with messaging around comfort, versatility, and "your first race."', caps: ['Session capture', 'Dynamic content'], vars: ['clicks'], sc: {
        boxes: [B(4, 3, 92, 24, '<b class="hl">10K to All day.</b><small>Shoes for working out and working in. A PBA midsole to propel you through your day, races or otherwise.</small>', 'tint'),
          at(card('Comfort', 'Daily Trainer', '$120', 1), 4, 31, 29, 65), at(card('Versatility', 'Office to Run', '$135', 3), 35.5, 31, 29, 65), at(card('Your first race', 'Race Day', '$150', 5), 67, 31, 29, 65)],
        notes: [{ html: 'Tag stored in session', x: 62, y: 24, at: 1500 }], ev: [{ at: 2600, i: 2, cls: 'sel' }] } },
      { t: 'Product Page (PDP)', p: 'He opens one model. Size, specs and reviews show up, and his product interest is recorded.', caps: ['Product affinity', 'Real-time personalization'], vars: ['interest'], sc: {
        boxes: [B(4, 6, 44, 88, sh(3) + '<small>Office to Run</small>', 'img'), B(52, 4, 44, 17, '<b>Office to Run</b><em>' + STAR + ' 4.9 &middot; 2,300 reviews</em><em>$135</em>', 'l'),
          B(52, 24, 44, 38, sizeGrid(), 'sz'), B(52, 65, 44, 9, '<span>Specs</span><span class="chev"></span>', 'l dd'), B(52, 76, 44, 9, '<span>Ratings and reviews</span><span class="chev"></span>', 'l dd'), B(52, 87, 30, 9, 'Add to bag', 'dk pill')],
        ev: [{ at: 1300, i: 2, html: sizeGrid('9.0') }], notes: [{ html: 'Interest captured: Office to Run', x: 10, y: 80, at: 2200 }] } },
      { t: 'Email Capture', p: 'A welcome offer asks for his email. The sign-up joins everything gathered so far into one profile.', caps: ['Consent and preferences', 'Unified profile'], vars: ['signup'], sc: {
        boxes: [B(18, 5, 64, 90, sh(5) + '<b>Get your 10K plan and a welcome offer</b><small>Join the run club list</small>', 'top tint cap'), B(24, 53, 52, 12, '<span class="ty"></span>', 'l bar'), B(24, 68, 52, 8, '&#9744; Also text me tips', 'l ghost2'), B(34, 80, 32, 11, 'Sign me up', 'dk pill')],
        ty: { i: 1, text: 'you@email.com', at: 400, dur: 1200 }, ev: [{ at: 2700, i: 3, html: 'You are in &#10003;', cls: 'sel' }] } }
    ] },
    { name: 'Customer Onboarding', cls: 'ac-wj', n: '02', title: 'Customer Onboarding', sub: 'A welcome journey that picks up where the search left off', steps: [
      { t: 'Welcome Email (Day 0)', p: 'Echoes the "10K and work" search and features the shoe he viewed. One call to action: Find Your Fit.', caps: ['Journey Builder', 'Dynamic content'], vars: ['email'], seg: 'EM25', sc: {
        boxes: [B(12, 2, 76, 96, '<small>Welcome to the run</small>', 'top tint2'), B(16, 12, 68, 23, '<b>Training for your first 10K? Let\'s get you there.</b>', 'lime'), B(16, 39, 30, 35, sh(3) + '<small>Office to Run</small>', ''),
          B(50, 39, 34, 35, '<small>The shoe you looked at.</small><small>Cushioned for the miles. Ready for the workday.</small>', 'l'), B(30, 79, 40, 14, 'Find your fit', 'dk pill')],
        notes: [{ html: 'Echoes his search', x: 62, y: 28, at: 1500 }], ev: [{ at: 2700, i: 4, cls: 'press' }] } },
      { t: 'Shoe Finder Quiz', p: 'The email opens the shoe finder. He answers six quick questions on use, goal, experience, size and fit, and every answer feeds the variable engine.', caps: ['Zero-party data', 'Variable engine'], vars: ['size', 'style'], sc: {
        boxes: [B(12, 2, 76, 96, '<small>Shoe finder</small>', 'top tint2'), B(16, 11, 68, 5, QZ[0].n, 'ghost2 l'), B(16, 17, 68, 14, '<b>' + QZ[0].q + '</b>', 'qh'), B(16, 33, 68, 50, qopts(QZ[0]), 'qo'), B(30, 86, 40, 10, 'See my fit', 'dk pill')],
        ev: QEV, varAt: 8800 } },
      { t: 'Tech Breakdown (Day 3-5)', p: 'A feature-rich email for his shoe, driven by his running needs: longer road runs and all-day comfort.', caps: ['Decisioning', 'Dynamic blocks'], vars: ['needs'], seg: 'EM25 distance', sc: {
        boxes: [B(12, 2, 76, 96, '<small>Why this shoe fits your runs</small>', 'top tint2'), B(16, 9, 31, 32, sh(3) + '<small>Office to Run</small>', ''), B(16, 43, 31, 38, bars([['Cushioning', 90], ['Support', 70], ['Weight', 40]]), 'l'),
          B(51, 9, 33, 72, specs([['7mm drop', 'Heel sits a little higher than the toe, for a smooth roll forward.'], ['7.1 oz', 'Light enough to keep going on long runs.'], ['36mm heel stack', 'Cushion under the heel. More is softer and more protective.'], ['Neutral', 'Suits a natural stride with no extra stability needed.'], ['True to size', 'Order your usual size.']]), 'l spx'),
          B(30, 85, 40, 11, 'See the full specs', 'dk pill')],
        notes: [{ html: 'Driven by quiz answers', x: 64, y: 3, at: 1600 }] } }
    ] },
    { name: 'Social Proof', cls: 'ac-sp', n: '03', title: 'Social Proof', sub: 'Real runners, a plan to follow, and a nudge to join in', steps: [
      { t: 'Reviews', p: 'Real runners and local race stories build confidence in the choice.', caps: ['Ratings and reviews', 'Engagement tracking'], vars: ['reviews'], sc: {
        boxes: [B(4, 3, 92, 16, '<b>4.9 ' + STAR + '</b><small>from 2,300 runners</small>', 'tint'), B(4, 24, 29, 46, rev('Comfortable from the first mile.', 1), ''), B(35.5, 24, 29, 46, rev('Wore them to work, then ran home.', 3), ''), B(67, 24, 29, 46, rev('Bought a second pair.', 5), ''),
          B(4, 75, 92, 20, '<small>Local race story</small><b>"Ran my first 10K on a Saturday. Never thought I would say that."</b>', 'l lav')],
        notes: [{ html: 'Read by Alex', x: 72, y: 17, at: 2200 }], ev: [{ at: 1800, i: 2, cls: 'sel' }] } },
      { t: 'Training Content', p: 'An 8 week 10K plan, coach tips and run clubs near him, matched to the goal he shared.', caps: ['Content personalization', 'Goal-based journeys'], vars: ['plan'], sc: {
        boxes: [B(4, 3, 92, 15, '<b>Your 8 week 10K plan</b><small>Week 2: Easy Miles and Intro to Tempo</small>', 'tint'),
          B(4, 23, 22, 40, '<small>Mon</small><b>Easy run</b><em>3 miles</em>','wk'), B(27.3, 23, 22, 40, '<small>Wed</small><b>Tempo run</b><em>5 miles</em><small>1.5 warm up, 2 at 5K pace, 1.5 cool down</small>', 'lime wk'),
          B(50.6, 23, 22, 40, '<small>Fri</small><b>Easy run</b><em>4 miles</em>','wk'), B(73.9, 23, 22, 40, '<small>Sun</small><b>Easy run</b><em>6 miles</em>','wk'),
          B(4, 68, 30, 27, '<span class="play"></span><small>Coach tips, 1:12</small>', ''), B(37, 68, 59, 27, '<img class="rs" src="img/runner-sketch.jpg" alt=""><span class="cta"><b>Connect your Strava account</b><small>Earn points and find local runs</small><span class="pl pk">Connect Strava</span></span>', 'l lav stv')],
        notes: [{ html: 'Matched to his goal', x: 66, y: 19, at: 1800 }] } },
      { t: 'Social Nudge', p: 'A local run club event he can RSVP to, plus a time-limited club perk: 15% off and free shipping, expiring in 3 days.', caps: ['Intent signals', 'Offer decisioning'], vars: ['social'], sc: {
        boxes: [B(3, 3, 62, 13, '<b>Third Monday Social Run</b>', 'l ghost2 evt'),
          B(3, 19, 11, 20, '<small class="mo">APR</small><b>21</b><small>Mon</small>', 'cal'),
          B(17, 19, 30, 20, '<small>Monday, 6:00 PM</small><small>Sport: Run &nbsp; Format: Social</small>', 'l ghost2'),
          B(49, 21, 17, 14, 'Join', 'dk pill'),
          B(3, 43, 62, 12, '<span class="pin"></span><span>Neighborhood taproom, Midtown</span>', 'l dd'),
          B(3, 58, 62, 36, '<b>About event</b><small>Join us for our monthly social run. We run at 6 and have dinner after. The first drink is on us.</small>', 'l ghost2'),
          B(69, 3, 28, 42, '<b>Hosted by</b><small>Local run club</small><small>932 members</small>' + av(4) + '<span class="pl">Join club</span>', 'l'),
          B(69, 48, 28, 46, sh(2) + '<small>Club perk, ends in 3 days</small><b>15% off + free shipping</b>', 'lime offer')],
        ev: [{ at: 2400, i: 3, html: 'You are in &#10003;', cls: 'sel' }], notes: [{ html: 'Intent signal: RSVP', x: 36, y: 33, at: 2800 }] } }
    ] },
    { name: 'Agentic Commerce', cls: 'ac-sms', n: '04', title: 'Agentic Commerce', sub: 'An agent that asks, listens and acts', steps: [
      { t: 'Review Request', p: 'After the order, an SMS from the brand asks how the shoes feel and invites a review.', caps: ['SMS in natural language', 'Post-purchase journey'], vars: ['review'], sc: {
        boxes: [PHONE, bub(30, 10, 36, 30, '<small>Brand</small>"Thanks for your order, Alex. How are they feeling? Mind leaving a quick review?"', 'l'), bub(40, 46, 30, 16, '<span class="ty"></span>', 'r lav'), bub(46, 67, 24, 11, STAR, 'r lime', 2700)],
        ty: { i: 2, text: 'Love them. Super cushioned.', at: 1300, dur: 1200 }, notes: [{ html: 'Brand asks for feedback', x: 2, y: 18, at: 800 }, { html: 'Review captured', x: 76, y: 62, at: 3000 }] } },
      { t: 'Two-Way Agentic Conversation', p: 'He shares feedback, then asks about the next model. The agent understands the intent.', caps: ['AI agent', 'Intent detection'], vars: ['nextint'], sc: {
        boxes: [PHONE, bub(30, 9, 36, 13, '"How are they feeling?"', 'l'), bub(42, 23, 28, 10, 'Love them. 5 stars.', 'r lav'), bub(36, 38, 34, 18, '<span class="ty"></span>', 'r lav'), bub(30, 61, 36, 15, '<small>Agent is typing...</small>', 'l', 2600)],
        ty: { i: 3, text: 'Quick question: when is the next model coming out?', at: 500, dur: 1700 }, ev: [{ at: 3300, i: 4, html: '"Good question. Let me check."' }], notes: [{ html: 'Intent: next model', x: 76, y: 40, at: 2400 }] } },
      { t: 'Waitlist', p: 'The agent checks the launch date, adds him to the waitlist and updates the profile.', caps: ['Agent actions', 'Unified profile'], vars: ['waitlist'], seg: 'EM25 early adopter', sc: {
        boxes: [PHONE, bub(40, 9, 30, 12, 'When is the next model out?', 'r lav'), bub(30, 21, 36, 22, '"Launching soon. Want me to add you to the waitlist?"', 'l', 600), bub(48, 47, 22, 10, 'Yes please', 'r lav', 1500), bub(30, 61, 36, 20, '"Done. You are first in line, and I will text you."', 'l lime', 2300),
          B(2, 28, 22, 38, '<small>Agent</small><b>Checks launch date</b><b>Adds to waitlist</b>', 'l yel', 1800), B(76, 28, 22, 38, '<small>Waitlist</small><b>Next model</b>&#10003; Alex', 'l lime', 3000)],
        varAt: 3200 } }
    ] }
  ];

  /* when each variable is learned: [tab, step] */
  var LEARN = {};
  TABS.forEach(function (t, ti) { t.steps.forEach(function (s, si) { s.vars.forEach(function (k) { LEARN[k] = [ti, si]; }); }); });
  var ORDER = Object.keys(VARS);

  window.buildActs = function () {
    var filt = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="jrw"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter></svg>';
    function scene(t, ti) {
      var steps = t.steps.map(function (s, si) {
        return '<div class="jn-st" role="button" tabindex="0" data-s="' + si + '"><h5>' + s.t + '</h5><p>' + s.p + '</p><ul class="jr-caps">' + s.caps.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul></div>';
      }).join('');
      var pool = ''; for (var i = 0; i < 8; i++) pool += '<div class="jb off"><div class="jbi"></div></div>';
      return '<section class="ac-s ' + t.cls + (ti ? '' : ' on') + '" role="tabpanel" aria-label="' + t.title + '" data-t="' + ti + '"><div class="ac-pin"><div class="ac-panel"><div class="ac-hd"><span class="ac-n">' + t.n + '</span><div><h4>' + t.title + '</h4><p>' + t.sub + '</p></div></div>' +
        '<div class="jn"><div class="jn-l">' + steps + '</div><div class="jn-r"><div class="jn-ink">' + pool + '</div><div class="jn-notes"></div></div></div>' +
        '<div class="jn-vars"><span class="jn-vl">CDP variables</span><div class="jn-vc"></div><span class="jn-seg">Segment <b></b></span></div></div></div></section>';
    }
    return '<div class="ac">' + filt + '<div class="ac-intro"><h4 class="ac-h">From data to action</h4><p class="ac-sub">One runner, one story. Pick a tab, then click a step to watch the profile fill in.</p></div>' +
      '<div class="ac-frame" data-on="0"><div class="ac-tabs" role="tablist">' + TABS.map(function (t, i) { return '<button type="button" role="tab" class="ac-tab t' + i + (i ? '' : ' on') + '" aria-selected="' + (i ? 'false' : 'true') + '" data-i="' + i + '">' + t.name + '</button>'; }).join('') + '</div>' +
      '<div class="ac-stage">' + TABS.map(scene).join('') + '</div></div></div>';
  };

  window.initActs = function (root) {
    var ac = root.querySelector('.ac'); if (!ac || ac._on) return; ac._on = 1;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
    function T(ms) { return reduce ? 0 : ms; }
    var frame = ac.querySelector('.ac-frame'), tabBtns = [].slice.call(ac.querySelectorAll('.ac-tab'));
    var secs = [].slice.call(ac.querySelectorAll('.ac-s')).map(function (el) {
      return { el: el, boxes: [].slice.call(el.querySelectorAll('.jb')), notes: el.querySelector('.jn-notes'), steps: [].slice.call(el.querySelectorAll('.jn-st')), vc: el.querySelector('.jn-vc'), seg: el.querySelector('.jn-seg b'), timers: [], iv: 0, step: -1 };
    });
    var cur = 0, started = false, lastSeg = {}, auto = [];
    function stopAuto() { auto.forEach(clearTimeout); auto = []; }
    function playOnce() {
      run(0, 0);
      for (var i = 1; i < TABS[0].steps.length; i++) (function (k) { auto.push(setTimeout(function () { if (cur === 0) run(0, k); }, reduce ? 0 : k * 6500)); })(i);
    }
    function clear(s) { s.timers.forEach(clearTimeout); s.timers = []; clearInterval(s.iv); }
    function later(s, fn, ms) { if (!ms) fn(); else s.timers.push(setTimeout(fn, ms)); }
    function segFor(ti, si) { var v = 'EM25'; for (var a = 0; a <= ti; a++) for (var b = 0; b < TABS[a].steps.length; b++) { if (a < ti || b <= si) { if (TABS[a].steps[b].seg) v = TABS[a].steps[b].seg; } } return v; }
    function renderVars(ti, si) {
      var s = secs[ti], html = '';
      ORDER.forEach(function (k) {
        var L = LEARN[k]; if (!L) return;
        if (L[0] > ti || (L[0] === ti && L[1] > si)) return;
        if (L[0] < ti) html += '<span class="vc old"><i>' + VARS[k][0] + '</i></span>';
        else { var isNew = L[1] === si; html += '<span class="vc' + (isNew ? ' new' : '') + '"' + (isNew ? ' style="animation-delay:' + T(TABS[ti].steps[si].varAt || 2300) + 'ms"' : '') + '><i>' + VARS[k][0] + '</i><b>' + VARS[k][1] + '</b></span>'; }
      });
      s.vc.innerHTML = html;
      var sg = segFor(ti, si); if (s.seg.textContent !== sg) { s.seg.textContent = sg; s.seg.classList.remove('flash'); void s.seg.offsetWidth; s.seg.classList.add('flash'); }
    }
    function setBox(s, k, spec) {
      var el = s.boxes[k], inner = el.firstChild;
      if (!spec) { el.classList.add('off'); return; }
      var wasOff = el.classList.contains('off');
      el.style.left = spec.x + '%'; el.style.top = spec.y + '%'; el.style.width = spec.w + '%'; el.style.height = spec.h + '%';
      el.className = 'jb ' + spec.cls + (spec.d ? ' off' : (wasOff ? ' off' : ''));
      if (spec.d || wasOff) { inner.style.opacity = 1; inner.innerHTML = spec.html; if (!spec.d) later(s, function () { el.classList.remove('off'); }, 30); else later(s, function () { el.classList.remove('off'); }, T(spec.d)); }
      else { inner.style.opacity = 0; later(s, function () { inner.innerHTML = spec.html; inner.style.opacity = 1; }, T(320)); }
    }
    function run(ti, si) {
      var s = secs[ti], st = TABS[ti].steps[si], sc = st.sc;
      clear(s); s.step = si;
      s.steps.forEach(function (e, i) { e.classList.toggle('now', i === si); e.classList.toggle('in', i <= si); });
      s.notes.innerHTML = '';
      s.boxes.forEach(function (el, k) { setBox(s, k, sc.boxes[k]); });
      renderVars(ti, si);
      if (sc.ty) later(s, function () {
        var el = s.boxes[sc.ty.i].querySelector('.ty'); if (!el) return;
        var n = 0, len = sc.ty.text.length, tick = reduce ? len : Math.max(1, Math.ceil(len / (sc.ty.dur / 40)));
        el.classList.add('typing');
        s.iv = setInterval(function () { n = Math.min(len, n + tick); el.textContent = sc.ty.text.slice(0, n); if (n >= len) { clearInterval(s.iv); setTimeout(function () { el.classList.remove('typing'); }, 600); } }, 40);
      }, T(sc.ty.at + 350));
      (sc.ev || []).forEach(function (e) { later(s, function () { var el = s.boxes[e.i]; if (e.html != null) el.firstChild.innerHTML = e.html; if (e.cls) el.classList.add(e.cls); }, T(e.at)); });
      (sc.notes || []).forEach(function (n) { later(s, function () {
        var d = document.createElement('div'); d.className = 'jn-note'; d.style.left = n.x + '%'; d.style.top = n.y + '%'; d.innerHTML = n.html; s.notes.appendChild(d);
        setTimeout(function () { d.classList.add('in'); }, 30);
      }, T(n.at)); });
    }
    function showTab(i) {
      cur = i;
      frame.setAttribute('data-on', i);
      tabBtns.forEach(function (b, k) { b.classList.toggle('on', k === i); b.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
      secs.forEach(function (s, k) { s.el.classList.toggle('on', k === i); });
      run(i, 0);
    }
    tabBtns.forEach(function (b, i) { b.addEventListener('click', function () { stopAuto(); if (i !== cur) showTab(i); else run(i, 0); }); });
    ac.addEventListener('click', function (e) { var g = e.target.closest && e.target.closest('.jn-st'); if (g) stopAuto(); if (g) run(cur, +g.getAttribute('data-s')); });
    ac.addEventListener('keydown', function (e) { var g = e.target.closest && e.target.closest('.jn-st'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); stopAuto(); run(cur, +g.getAttribute('data-s')); } });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es, io) { es.forEach(function (x) { if (x.isIntersecting && !started) { started = true; playOnce(); io.disconnect(); } }); }, { threshold: 0.35 }).observe(frame);
    } else { started = true; run(0, 0); }
    renderVars(0, 0);
  };
})();
