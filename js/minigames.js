/* ============================================================================
   js/minigames.js — Hands-on cooking mini-games for the 360° kitchen steps.
   Showcase recipe: Tiana's Beignets (Disney world).
     pour  — press & hold to pour flour up to the fill line
     crack — tap the egg 3 times to crack it into the cup
     stir  — drag round the bowl (or press Stir) to smooth the dough
     roll  — roll the dough flat, then tap to cut squares
     fry   — grown-up check, flip each beignet when golden, dust with sugar
   Every gesture has a button / keyboard alternative and a "Do it for me"
   escape hatch, so nothing depends on fine motor control or timing.
   ============================================================================ */
(function () {
  'use strict';

  var T = {
    en: {
      pourHow: 'Press and hold Pour. Let go when the flour reaches the gold line.',
      pourBtn: 'Hold to pour',
      pourMore: 'A little more! Keep pouring.',
      pourTooMuch: 'Whoa, too much! Scoop a little back out.',
      scoopOut: 'Scoop some out',
      pourPerfect: 'Perfect! Right on the line.',
      pourLevel: 'Cup is {p}% full',
      crackHow: 'Tap the egg 3 times to crack it gently into the cup.',
      crackHowSwap: 'Tap the bowl 3 times to mix your flax egg.',
      crackBtn: 'Tap the egg',
      crackBtnSwap: 'Mix the flax egg',
      crack1: 'Tap… a tiny crack!',
      crack2: 'Tap… it’s opening!',
      crackDone: 'Plop! Into the cup it goes.',
      stirHow: 'Drag your finger round and round the bowl — or press Stir.',
      stirBtn: 'Stir',
      stirProgress: '{n} of 3 stirs',
      stirDone: 'Smooth and silky dough!',
      rollHow: 'Drag the rolling pin up and down over the dough to flatten it — or press Roll.',
      rollBtn: 'Roll',
      rollProgress: 'Rolled {n} of 4 times',
      cutHow: 'Now tap each square to cut out your beignets!',
      cutSquare: 'Cut square {n}',
      cutProgress: '{n} of 6 squares cut',
      rollDone: 'Six perfect little squares!',
      fryGate: 'This step uses hot oil. Is a grown-up with you?',
      fryGateBtn: 'Yes, my grown-up is here',
      fryHow: 'Watch the beignets puff up. Tap each one when it turns golden to flip it!',
      fryBeignet: 'Beignet {n}',
      fryPale: 'still pale',
      fryGolden: 'golden — flip it now!',
      fryDark: 'extra crispy',
      fryFlipped: 'flipped',
      fryFlip: 'Flip!',
      fryProgress: '{n} of 3 flipped',
      fryOops: 'A little extra crispy — still delicious!',
      sugarHow: 'Shake the powdered sugar over your beignets!',
      sugarBtn: 'Shake sugar',
      sugarProgress: 'Sugar: {n} of 4 shakes',
      fryDone: 'Sweet, snowy beignets — magnifique!',
      pourSack: 'FLOUR',
      pourLine: '1 cup ➜',
      great: 'You did it!'
    },
    fr: {
      pourHow: 'Maintiens « Verser ». Relâche quand la farine atteint la ligne dorée.',
      pourBtn: 'Maintenir pour verser',
      pourMore: 'Encore un peu ! Continue de verser.',
      pourTooMuch: 'Oups, trop ! Enlève-en un peu.',
      scoopOut: 'En enlever un peu',
      pourPerfect: 'Parfait ! Pile sur la ligne.',
      pourLevel: 'Tasse remplie à {p} %',
      crackHow: 'Tape 3 fois sur l’œuf pour le casser doucement dans la tasse.',
      crackHowSwap: 'Tape 3 fois sur le bol pour mélanger ton œuf de lin.',
      crackBtn: 'Taper sur l’œuf',
      crackBtnSwap: 'Mélanger l’œuf de lin',
      crack1: 'Tac… une petite fêlure !',
      crack2: 'Tac… il s’ouvre !',
      crackDone: 'Plouf ! Dans la tasse.',
      stirHow: 'Fais tourner ton doigt dans le bol — ou appuie sur Mélanger.',
      stirBtn: 'Mélanger',
      stirProgress: '{n} tours sur 3',
      stirDone: 'Une pâte bien lisse !',
      rollHow: 'Fais rouler le rouleau de haut en bas sur la pâte — ou appuie sur Rouler.',
      rollBtn: 'Rouler',
      rollProgress: 'Roulé {n} fois sur 4',
      cutHow: 'Touche chaque carré pour découper tes beignets !',
      cutSquare: 'Découper le carré {n}',
      cutProgress: '{n} carrés sur 6',
      rollDone: 'Six jolis petits carrés !',
      fryGate: 'Cette étape utilise de l’huile chaude. Un adulte est-il avec toi ?',
      fryGateBtn: 'Oui, un adulte est là',
      fryHow: 'Regarde les beignets gonfler. Touche chacun quand il devient doré pour le retourner !',
      fryBeignet: 'Beignet {n}',
      fryPale: 'encore pâle',
      fryGolden: 'doré — retourne-le !',
      fryDark: 'bien croustillant',
      fryFlipped: 'retourné',
      fryFlip: 'Retourne !',
      fryProgress: '{n} sur 3 retournés',
      fryOops: 'Un peu croustillant — toujours délicieux !',
      sugarHow: 'Saupoudre le sucre glace sur tes beignets !',
      sugarBtn: 'Saupoudrer',
      sugarProgress: 'Sucre : {n} sur 4',
      fryDone: 'Des beignets tout enneigés — magnifique !',
      pourSack: 'FARINE',
      pourLine: '1 tasse ➜',
      great: 'Bravo !'
    },
    ar: {
      pourHow: 'اضغط مطوّلًا على «اسكب» وارفع إصبعك عندما يصل الدقيق إلى الخط الذهبي.',
      pourBtn: 'اضغط مطوّلًا للسكب',
      pourMore: 'قليلًا بعد! استمر في السكب.',
      pourTooMuch: 'أوه، كثير جدًا! أخرج قليلًا منه.',
      scoopOut: 'أخرج قليلًا',
      pourPerfect: 'ممتاز! على الخط تمامًا.',
      pourLevel: 'الكوب ممتلئ بنسبة {p}٪',
      crackHow: 'اضغط على البيضة ٣ مرات لتكسرها بلطف في الكوب.',
      crackHowSwap: 'اضغط على الوعاء ٣ مرات لتخلط بيضة بذور الكتان.',
      crackBtn: 'اضغط على البيضة',
      crackBtnSwap: 'اخلط بيضة الكتان',
      crack1: 'طق… شرخ صغير!',
      crack2: 'طق… إنها تنفتح!',
      crackDone: 'بلوب! في الكوب.',
      stirHow: 'حرّك إصبعك في دوائر داخل الوعاء — أو اضغط «اخلط».',
      stirBtn: 'اخلط',
      stirProgress: '{n} من ٣ دورات',
      stirDone: 'عجينة ناعمة وملساء!',
      rollHow: 'حرّك الشوبك للأمام وللخلف فوق العجينة لتفردها — أو اضغط «افرد».',
      rollBtn: 'افرد',
      rollProgress: 'فردتها {n} من ٤ مرات',
      cutHow: 'اضغط على كل مربع لتقطّع البينيه!',
      cutSquare: 'قطّع المربع {n}',
      cutProgress: '{n} من ٦ مربعات',
      rollDone: 'ستة مربعات صغيرة رائعة!',
      fryGate: 'تستخدم هذه الخطوة زيتًا ساخنًا. هل معك شخص بالغ؟',
      fryGateBtn: 'نعم، الشخص البالغ معي',
      fryHow: 'راقب البينيه وهو ينتفخ. اضغط على كل قطعة عندما تصبح ذهبية لتقلبها!',
      fryBeignet: 'قطعة البينيه {n}',
      fryPale: 'ما زالت فاتحة',
      fryGolden: 'ذهبية — اقلبها الآن!',
      fryDark: 'مقرمشة جدًا',
      fryFlipped: 'مقلوبة',
      fryFlip: 'اقلب!',
      fryProgress: '{n} من ٣ مقلوبة',
      fryOops: 'مقرمشة قليلًا — لكنها لذيذة!',
      sugarHow: 'رشّ السكر الناعم على البينيه!',
      sugarBtn: 'رشّ السكر',
      sugarProgress: 'السكر: {n} من ٤',
      fryDone: 'بينيه مغطى بالسكر كالثلج — رائع!',
      pourSack: 'دقيق',
      pourLine: '١ كوب ➜',
      great: 'أحسنت!'
    }
  };

  function t(lang, key, vars) {
    var s = (T[lang] && T[lang][key]) || T.en[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace('{' + k + '}', vars[k]); });
    return s;
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerpColor(a, b, p) {
    var pa = [parseInt(a.substr(1, 2), 16), parseInt(a.substr(3, 2), 16), parseInt(a.substr(5, 2), 16)];
    var pb = [parseInt(b.substr(1, 2), 16), parseInt(b.substr(3, 2), 16), parseInt(b.substr(5, 2), 16)];
    return 'rgb(' + pa.map(function (v, i) { return Math.round(v + (pb[i] - v) * p); }).join(',') + ')';
  }

  /* Shared shell: stage + instruction + meter + controls */
  function shell(container, o, stageInner, controlsHtml) {
    container.innerHTML =
      '<div class="mg mg-' + o.type + '">' +
        '<div class="mg-stage" id="mg-stage" style="--mg-bg:url(\'' + (o.image || '') + '\')">' + stageInner +
          '<div class="mg-celebrate" id="mg-celebrate" aria-hidden="true" hidden><span>✨</span><strong>' + t(o.lang, 'great') + '</strong><span>✨</span></div>' +
        '</div>' +
        '<p class="mg-instruction" id="mg-instruction"></p>' +
        '<div class="mg-meter" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="mg-meter" aria-labelledby="mg-instruction"><div class="mg-meter-fill" id="mg-meter-fill"></div></div>' +
        '<p class="sr-only" aria-live="polite" id="mg-live"></p>' +
        '<div class="mg-controls" id="mg-controls">' + controlsHtml + '</div>' +
      '</div>';
    var q = function (id) { return container.querySelector('#' + id); };
    var lastSpoken = '';
    var api = {
      q: q,
      setInstruction: function (txt, tone) {
        var el = q('mg-instruction');
        el.textContent = txt;
        el.setAttribute('data-tone', tone || '');
        el.classList.remove('mg-bump'); void el.offsetWidth; el.classList.add('mg-bump');
        if (o.onSpeak && txt && txt !== lastSpoken) {
          lastSpoken = txt;
          o.onSpeak(txt);
        }
      },
      announce: function (txt) { q('mg-live').textContent = txt; },
      setProgress: function (pct) {
        pct = clamp(Math.round(pct), 0, 100);
        q('mg-meter-fill').style.width = pct + '%';
        q('mg-meter').setAttribute('aria-valuenow', String(pct));
        if (o.onProgress) o.onProgress(pct);
      },
      celebrate: function (msg) {
        var c = q('mg-celebrate');
        c.hidden = false;
        api.setInstruction(msg, 'good');
        api.announce(msg);
        api.setProgress(100);
        var ctr = q('mg-controls');
        if (ctr) ctr.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
        if (o.onComplete) o.onComplete();
      }
    };
    return api;
  }

  /* -------------------------------------------------------------- POUR */
  function mountPour(container, o) {
    var ZONE_LO = 60, ZONE_HI = 88;
    var svg =
      '<svg class="mg-svg" viewBox="0 0 400 240" aria-hidden="true">' +
        '<g class="mg-sack" id="pour-sack">' +
          '<path d="M250 18 q40 -8 72 10 l10 70 q-40 22 -92 4 z" fill="#f3e6c8" stroke="#a5814b" stroke-width="4"/>' +
          '<path d="M262 28 q28 -6 52 6" stroke="#c9a86a" stroke-width="3" fill="none"/>' +
          '<text x="286" y="70" text-anchor="middle" font-size="18" font-weight="700" fill="#8a6a35" font-family="Fraunces, Georgia, serif">' + t(o.lang, 'pourSack') + '</text>' +
        '</g>' +
        '<g id="pour-stream" opacity="0">' +
          '<path d="M246 96 C 226 120, 214 140, 206 168" stroke="#e9dcc0" stroke-width="12" stroke-linecap="round" fill="none"/>' +
          '<circle class="mg-dust d1" cx="212" cy="150" r="3" fill="#d9c9a4"/><circle class="mg-dust d2" cx="222" cy="132" r="2.5" fill="#d9c9a4"/><circle class="mg-dust d3" cx="200" cy="170" r="3" fill="#d9c9a4"/>' +
        '</g>' +
        '<defs><clipPath id="cup-clip"><path d="M140 110 L270 110 L256 228 L154 228 Z"/></clipPath></defs>' +
        '<g clip-path="url(#cup-clip)">' +
          '<rect x="130" y="110" width="150" height="120" fill="rgba(198,220,240,0.45)"/>' +
          '<rect id="pour-fill" x="130" y="228" width="150" height="0" fill="#efe2c4" stroke="#cdb88c" stroke-width="3"/>' +
          '<rect x="130" y="' + (228 - 118 * ZONE_HI / 100) + '" width="150" height="' + (118 * (ZONE_HI - ZONE_LO) / 100) + '" fill="rgba(240,194,89,0.28)"/>' +
        '</g>' +
        '<line x1="140" x2="270" y1="' + (228 - 118 * 75 / 100) + '" y2="' + (228 - 118 * 75 / 100) + '" stroke="#d4a346" stroke-width="3" stroke-dasharray="8 6"/>' +
        '<text x="134" y="' + (232 - 118 * 75 / 100) + '" text-anchor="end" font-size="14" font-weight="800" fill="#a8771c">' + t(o.lang, 'pourLine') + '</text>' +
        '<path d="M140 110 L270 110 L256 228 L154 228 Z" fill="none" stroke="#5a6b86" stroke-width="5" stroke-linejoin="round"/>' +
        '<path d="M270 130 q30 6 26 34 q-4 22 -32 22" fill="none" stroke="#5a6b86" stroke-width="5"/>' +
      '</svg>';
    var ctrl =
      '<button type="button" class="ui-btn ui-btn-primary mg-hold-btn" id="pour-btn"><span aria-hidden="true">⬇</span> ' + t(o.lang, 'pourBtn') + '</button>' +
      '<button type="button" class="ui-btn ui-btn-secondary" id="pour-scoop" hidden>' + t(o.lang, 'scoopOut') + '</button>';
    var ui = shell(container, o, svg, ctrl);
    var level = 0, pouring = false, last = 0, raf = 0, done = false;
    var fill = ui.q('pour-fill'), stream = ui.q('pour-stream'), sack = ui.q('pour-sack');
    var btn = ui.q('pour-btn'), scoop = ui.q('pour-scoop'), stage = ui.q('mg-stage');
    ui.setInstruction(t(o.lang, 'pourHow'));

    function draw() {
      var h = 118 * level / 100;
      fill.setAttribute('y', String(228 - h));
      fill.setAttribute('height', String(h));
      ui.setProgress(level >= ZONE_LO ? Math.min(100, level / 75 * 100) : level / 75 * 100);
    }
    function tick(ts) {
      if (!pouring) return;
      var dt = last ? (ts - last) / 1000 : 0;
      last = ts;
      level = clamp(level + dt * 22, 0, 100);
      draw();
      raf = requestAnimationFrame(tick);
    }
    function start(e) {
      if (done || pouring) return;
      if (e) e.preventDefault();
      pouring = true; last = 0;
      stream.setAttribute('opacity', '1');
      sack.classList.add('is-tilted');
      btn.classList.add('is-holding');
      scoop.hidden = true;
      raf = requestAnimationFrame(tick);
    }
    function stop() {
      if (!pouring) return;
      pouring = false;
      cancelAnimationFrame(raf);
      stream.setAttribute('opacity', '0');
      sack.classList.remove('is-tilted');
      btn.classList.remove('is-holding');
      judge();
    }
    function judge() {
      ui.announce(t(o.lang, 'pourLevel', { p: Math.round(level) }));
      if (level >= ZONE_LO && level <= ZONE_HI) { finish(); return; }
      if (level > ZONE_HI) {
        ui.setInstruction(t(o.lang, 'pourTooMuch'), 'warn');
        scoop.hidden = false;
        scoop.focus();
      } else {
        ui.setInstruction(t(o.lang, 'pourMore'), 'info');
      }
    }
    function finish() {
      if (done) return;
      done = true; level = 75; draw();
      scoop.hidden = true;
      ui.celebrate(t(o.lang, 'pourPerfect'));
    }
    btn.addEventListener('pointerdown', start);
    stage.addEventListener('pointerdown', start);
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) {
      btn.addEventListener(ev, stop); stage.addEventListener(ev, stop);
    });
    btn.addEventListener('keydown', function (e) {
      if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) start(e);
      else if (e.key === ' ' || e.key === 'Enter') e.preventDefault();
    });
    btn.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') stop(); });
    btn.addEventListener('click', function (e) { e.preventDefault(); });
    scoop.addEventListener('click', function () {
      level = clamp(level - 18, 0, 100); draw();
      scoop.hidden = level <= ZONE_HI;
      judge();
      if (!done) btn.focus();
    });
    draw();
    return { autoComplete: function () {
      if (done) return;
      var target = 75;
      stream.setAttribute('opacity', '1'); sack.classList.add('is-tilted');
      var iv = setInterval(function () {
        level = Math.min(target, level + 4); draw();
        if (level >= target) { clearInterval(iv); stream.setAttribute('opacity', '0'); sack.classList.remove('is-tilted'); finish(); }
      }, o.reducedMotion ? 1 : 30);
    }, destroy: function () { pouring = false; cancelAnimationFrame(raf); } };
  }

  /* -------------------------------------------------------------- CRACK */
  function mountCrack(container, o) {
    var swap = !!o.swapped;
    var egg = swap
      ? '<g id="egg-obj" class="mg-tap-target">' +
          '<ellipse cx="200" cy="112" rx="72" ry="26" fill="#d7c4a3" stroke="#8a6a35" stroke-width="4"/>' +
          '<path d="M128 112 q72 90 144 0" fill="#efe3cc" stroke="#8a6a35" stroke-width="4"/>' +
          '<g id="flax-seeds" fill="#7a4f22">' +
            [[175, 106], [190, 116], [210, 104], [224, 116], [200, 120], [184, 100], [215, 112]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="4" ry="2.4"/>'; }).join('') +
          '</g>' +
          '<ellipse id="flax-gel" cx="200" cy="112" rx="0" ry="0" fill="rgba(180,140,80,0.55)"/>' +
        '</g>'
      : '<g id="egg-obj" class="mg-tap-target">' +
          '<g id="egg-left"><path d="M200 34 C 160 34 140 92 140 120 C 140 150 166 170 200 170 L 200 34 Z" fill="#f7ead3" stroke="#b59468" stroke-width="4"/></g>' +
          '<g id="egg-right"><path d="M200 34 C 240 34 260 92 260 120 C 260 150 234 170 200 170 L 200 34 Z" fill="#f2e1c4" stroke="#b59468" stroke-width="4"/></g>' +
          '<path id="crack-1" d="M168 104 L182 96 L192 108 L204 98" stroke="#7a5a30" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="0"/>' +
          '<path id="crack-2" d="M204 98 L216 110 L228 100 L236 108" stroke="#7a5a30" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="0"/>' +
          '<ellipse cx="180" cy="72" rx="10" ry="18" fill="#fff" opacity="0.55"/>' +
        '</g>' +
        '<g id="yolk" opacity="0"><ellipse cx="200" cy="198" rx="30" ry="9" fill="rgba(255,255,255,0.9)"/><circle cx="200" cy="194" r="12" fill="#ffb81c" stroke="#e08a00" stroke-width="2"/></g>';
    var svg =
      '<svg class="mg-svg" viewBox="0 0 400 240" aria-hidden="true">' + egg +
        (swap ? '' : '<path d="M150 190 L250 190 L240 232 L160 232 Z" fill="#e9eef7" stroke="#5a6b86" stroke-width="4" stroke-linejoin="round"/>') +
      '</svg>';
    var ctrl = '<button type="button" class="ui-btn ui-btn-primary" id="crack-btn"><span aria-hidden="true">👆</span> ' + t(o.lang, swap ? 'crackBtnSwap' : 'crackBtn') + '</button>';
    var ui = shell(container, o, svg, ctrl);
    var taps = 0, done = false;
    var obj = ui.q('egg-obj'), btn = ui.q('crack-btn');
    ui.setInstruction(t(o.lang, swap ? 'crackHowSwap' : 'crackHow'));
    function tap() {
      if (done) return;
      taps++;
      obj.classList.remove('mg-wobble'); void obj.getBoundingClientRect(); obj.classList.add('mg-wobble');
      ui.setProgress(taps / 3 * 100);
      if (swap) {
        var gel = ui.q('flax-gel');
        gel.setAttribute('rx', String(22 * taps)); gel.setAttribute('ry', String(7 * taps));
      } else {
        if (taps >= 1) ui.q('crack-1').setAttribute('opacity', '1');
        if (taps >= 2) ui.q('crack-2').setAttribute('opacity', '1');
      }
      if (taps === 1) { ui.setInstruction(t(o.lang, 'crack1')); ui.announce(t(o.lang, 'crack1')); }
      if (taps === 2) { ui.setInstruction(t(o.lang, 'crack2')); ui.announce(t(o.lang, 'crack2')); }
      if (taps >= 3) {
        done = true;
        if (!swap) {
          ui.q('egg-left').classList.add('is-split-left');
          ui.q('egg-right').classList.add('is-split-right');
          ui.q('yolk').classList.add('is-dropping');
          ui.q('yolk').setAttribute('opacity', '1');
        }
        ui.celebrate(t(o.lang, 'crackDone'));
      }
    }
    btn.addEventListener('click', tap);
    obj.addEventListener('click', tap);
    return { autoComplete: function () {
      var iv = setInterval(function () { tap(); if (done) clearInterval(iv); }, o.reducedMotion ? 1 : 320);
    }, destroy: function () {} };
  }

  /* -------------------------------------------------------------- STIR */
  function mountStir(container, o) {
    var lumps = [[170, 100], [230, 92], [210, 150], [160, 146], [250, 130], [196, 118], [182, 172], [236, 168]];
    var svg =
      '<svg class="mg-svg mg-stir-svg" viewBox="0 0 400 240" aria-hidden="true">' +
        '<circle cx="200" cy="126" r="104" fill="#f4f1ea" stroke="#b9b2a2" stroke-width="6"/>' +
        '<circle cx="200" cy="126" r="86" id="stir-dough" fill="#e8d3a4"/>' +
        '<g id="stir-swirl" opacity="0" fill="none" stroke="#f6e6c0" stroke-width="5" stroke-linecap="round">' +
          '<path d="M200 126 m-50 0 a50 50 0 1 1 100 0 a38 38 0 1 1 -76 0 a26 26 0 1 1 52 0"/>' +
        '</g>' +
        '<g id="stir-lumps" fill="#d6bd88" stroke="#c4a66a" stroke-width="2">' +
          lumps.map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (9 + (i % 3) * 3) + '"/>'; }).join('') +
        '</g>' +
        '<g id="stir-spoon" style="transform-origin:200px 126px">' +
          '<line x1="200" y1="126" x2="200" y2="36" stroke="#8b5a2b" stroke-width="12" stroke-linecap="round"/>' +
          '<ellipse cx="200" cy="66" rx="14" ry="22" fill="#a86d36" stroke="#6e4420" stroke-width="3"/>' +
        '</g>' +
        '<g id="stir-arrows" class="mg-orbit-hint" fill="none" stroke="#d4a346" stroke-width="4" stroke-linecap="round" opacity="0.85">' +
          '<path d="M318 96 a124 124 0 0 1 0 60"/><path d="M310 150 l8 8 l8 -10"/>' +
          '<path d="M82 156 a124 124 0 0 1 0 -60"/><path d="M90 102 l-8 -8 l-8 10"/>' +
        '</g>' +
      '</svg>';
    var ctrl = '<button type="button" class="ui-btn ui-btn-primary" id="stir-btn"><span aria-hidden="true">🥄</span> ' + t(o.lang, 'stirBtn') + '</button>';
    var ui = shell(container, o, svg, ctrl);
    var total = 0, GOAL = 1080, done = false, lastA = null, angle = 0, dragging = false, lastStirs = 0;
    var stage = ui.q('mg-stage'), spoon = ui.q('stir-spoon'), btn = ui.q('stir-btn');
    var dough = ui.q('stir-dough'), lumpG = ui.q('stir-lumps'), swirl = ui.q('stir-swirl');
    ui.setInstruction(t(o.lang, 'stirHow'));

    function render() {
      var p = clamp(total / GOAL, 0, 1);
      spoon.style.transform = 'rotate(' + angle + 'deg)';
      lumpG.setAttribute('opacity', String(1 - p));
      swirl.setAttribute('opacity', String(p * 0.9));
      swirl.style.transform = 'rotate(' + (angle * 0.5) + 'deg)';
      swirl.style.transformOrigin = '200px 126px';
      dough.setAttribute('fill', lerpColor('#e8d3a4', '#f3e2b8', p));
      ui.setProgress(p * 100);
      var stirs = Math.floor(total / 360);
      if (stirs !== lastStirs && stirs < 3) { lastStirs = stirs; ui.announce(t(o.lang, 'stirProgress', { n: stirs })); ui.setInstruction(t(o.lang, 'stirProgress', { n: stirs })); }
      if (total >= GOAL && !done) { done = true; ui.q('stir-arrows').setAttribute('opacity', '0'); ui.celebrate(t(o.lang, 'stirDone')); }
    }
    function pointAngle(e) {
      var r = stage.getBoundingClientRect();
      var svgEl = stage.querySelector('svg').getBoundingClientRect();
      var cx = svgEl.left + svgEl.width * 0.5;
      var cy = svgEl.top + svgEl.height * (126 / 240);
      void r;
      return Math.atan2(e.clientY - cy, e.clientX - cx) * 180 / Math.PI;
    }
    stage.addEventListener('pointerdown', function (e) {
      if (done) return;
      dragging = true; lastA = pointAngle(e);
      try { stage.setPointerCapture(e.pointerId); } catch (err) {}
      stage.classList.add('is-grabbing');
    });
    stage.addEventListener('pointermove', function (e) {
      if (!dragging || done) return;
      var a = pointAngle(e);
      var d = a - lastA;
      if (d > 180) d -= 360;
      if (d < -180) d += 360;
      lastA = a;
      angle = a + 90;
      total += Math.abs(d);
      render();
    });
    function end() { dragging = false; stage.classList.remove('is-grabbing'); }
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', end);
    function stepStir() {
      if (done) return;
      var from = angle, steps = 0;
      var iv = setInterval(function () {
        steps++; angle = from + steps * 15; total += 15; render();
        if (steps >= 12 || done) clearInterval(iv);
      }, o.reducedMotion ? 1 : 22);
    }
    btn.addEventListener('click', stepStir);
    render();
    return { autoComplete: function () {
      var iv = setInterval(function () { angle += 20; total += 20; render(); if (done) clearInterval(iv); }, o.reducedMotion ? 1 : 16);
    }, destroy: function () {} };
  }

  /* -------------------------------------------------------------- ROLL */
  function mountRoll(container, o) {
    var squares = [];
    for (var r = 0; r < 2; r++) for (var c = 0; c < 3; c++) squares.push({ x: 110 + c * 62, y: 92 + r * 52 });
    var svg =
      '<svg class="mg-svg" viewBox="0 0 400 240" aria-hidden="true">' +
        '<rect x="30" y="40" width="340" height="180" rx="18" fill="#c99a63" opacity="0.35"/>' +
        '<g id="roll-dough" style="transform-origin:200px 140px">' +
          '<rect x="158" y="110" width="84" height="60" rx="28" fill="#f1dcae" stroke="#d1b47a" stroke-width="3" vector-effect="non-scaling-stroke"/>' +
        '</g>' +
        '<g id="roll-grid" opacity="0">' +
          squares.map(function (s, i) {
            return '<rect class="mg-square" data-sq="' + i + '" x="' + s.x + '" y="' + s.y + '" width="56" height="46" rx="6" fill="#f1dcae" stroke="#b88f52" stroke-width="2.5" stroke-dasharray="6 4"/>';
          }).join('') +
        '</g>' +
        '<defs><clipPath id="roll-body-clip"><rect x="80" y="125" width="240" height="30" rx="15"/></clipPath></defs>' +
        '<g id="roll-pin" style="transition:transform 120ms ease-out">' +
          '<ellipse cx="200" cy="160" rx="118" ry="7" fill="#7a4d22" opacity="0.18"/>' +
          '<rect x="80" y="125" width="240" height="30" rx="15" fill="#c98b4c"/>' +
          '<g clip-path="url(#roll-body-clip)"><g id="roll-grain">' +
            [0, 1, 2, 3, 4, 5].map(function (k) { return '<rect x="84" y="' + (113 + k * 12) + '" width="232" height="3" rx="1.5" fill="#a8703a" opacity="0.55"/>'; }).join('') +
          '</g></g>' +
          '<rect x="80" y="125" width="240" height="30" rx="15" fill="none" stroke="#7a4d22" stroke-width="3"/>' +
          '<rect x="92" y="130" width="216" height="5" rx="2.5" fill="#fff" opacity="0.28"/>' +
          '<rect x="48" y="131" width="40" height="18" rx="9" fill="#9b6533" stroke="#7a4d22" stroke-width="3"/>' +
          '<rect x="312" y="131" width="40" height="18" rx="9" fill="#9b6533" stroke="#7a4d22" stroke-width="3"/>' +
        '</g>' +
      '</svg>';
    var cutBtns = squares.map(function (s, i) {
      return '<button type="button" class="mg-cut-btn" data-cut="' + i + '" aria-label="' + t(o.lang, 'cutSquare', { n: i + 1 }) + '" hidden></button>';
    }).join('');
    var ctrl = '<button type="button" class="ui-btn ui-btn-primary" id="roll-btn"><span aria-hidden="true">↕</span> ' + t(o.lang, 'rollBtn') + '</button>';
    var ui = shell(container, o, svg + '<div class="mg-cut-layer" id="cut-layer">' + cutBtns + '</div>', ctrl);
    var stage = ui.q('mg-stage'), pin = ui.q('roll-pin'), grain = ui.q('roll-grain'), dough = ui.q('roll-dough'), grid = ui.q('roll-grid'), btn = ui.q('roll-btn');
    // The pin lies across the dough and rolls back and forth (up/down on screen), like a real rolling pin.
    var passes = 0, side = -1, pinY = -55, phase = 'roll', cut = 0, done = false, dragging = false, startY = 0, startPin = 0;
    ui.setInstruction(t(o.lang, 'rollHow'));

    function render() {
      pin.style.transform = 'translateY(' + pinY + 'px)';
      // grain lines scroll the opposite way so the pin visibly turns as it rolls
      var g = ((-pinY * 0.9) % 12 + 12) % 12;
      grain.setAttribute('transform', 'translate(0 ' + (g - 6) + ')');
      var p = passes / 4;
      dough.style.transform = 'scale(' + (1 + p * 1.35) + ',' + (1 + p * 0.85) + ')';
      if (phase === 'roll') ui.setProgress(p * 50);
    }
    function checkPass() {
      var newSide = pinY > 40 ? 1 : (pinY < -40 ? -1 : 0);
      if (newSide !== 0 && newSide !== side) {
        side = newSide; passes++;
        ui.announce(t(o.lang, 'rollProgress', { n: passes }));
        ui.setInstruction(t(o.lang, 'rollProgress', { n: passes }));
        render();
        if (passes >= 4) toCut();
      }
    }
    function toCut() {
      phase = 'cut';
      pin.style.transition = 'transform 400ms ease, opacity 300ms ease';
      pin.style.transform = 'translateY(150px)'; pin.style.opacity = '0';
      dough.style.opacity = '0';
      grid.setAttribute('opacity', '1');
      btn.hidden = true;
      ui.setInstruction(t(o.lang, 'cutHow'));
      ui.announce(t(o.lang, 'cutHow'));
      positionCutButtons();
      var first = container.querySelector('.mg-cut-btn');
      if (first) first.focus();
    }
    function positionCutButtons() {
      container.querySelectorAll('.mg-cut-btn').forEach(function (b, i) {
        var s = squares[i];
        b.hidden = false;
        b.style.left = ((s.x + 28) / 400 * 100) + '%';
        b.style.top = ((s.y + 23) / 240 * 100) + '%';
        b.style.width = (56 / 400 * 100) + '%';
        b.style.height = (46 / 240 * 100) + '%';
      });
    }
    function cutSquare(i) {
      var b = container.querySelector('.mg-cut-btn[data-cut="' + i + '"]');
      if (!b || b.classList.contains('is-cut')) return;
      b.classList.add('is-cut'); b.disabled = true;
      var rect = grid.querySelector('[data-sq="' + i + '"]');
      rect.classList.add('is-cut');
      cut++;
      ui.setProgress(50 + cut / 6 * 50);
      ui.announce(t(o.lang, 'cutProgress', { n: cut }));
      if (cut >= 6 && !done) { done = true; ui.celebrate(t(o.lang, 'rollDone')); }
      else {
        var next = container.querySelector('.mg-cut-btn:not(.is-cut)');
        if (next && document.activeElement === b) next.focus();
      }
    }
    container.querySelectorAll('.mg-cut-btn').forEach(function (b) {
      b.addEventListener('click', function () { cutSquare(parseInt(b.getAttribute('data-cut'), 10)); });
    });
    stage.addEventListener('pointerdown', function (e) {
      if (phase !== 'roll') return;
      dragging = true; startY = e.clientY; startPin = pinY;
      pin.style.transition = 'none';
      try { stage.setPointerCapture(e.pointerId); } catch (err) {}
      stage.classList.add('is-grabbing');
    });
    stage.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var w = stage.getBoundingClientRect().width || 400;
      pinY = clamp(startPin + (e.clientY - startY) * (400 / w), -62, 62);
      render(); checkPass();
    });
    function end() { dragging = false; pin.style.transition = 'transform 120ms ease-out'; stage.classList.remove('is-grabbing'); }
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', end);
    btn.addEventListener('click', function () {
      if (phase !== 'roll') return;
      pin.style.transition = 'transform 380ms ease-in-out';
      pinY = side === -1 ? 55 : -55;
      render(); checkPass();
    });
    render();
    return { autoComplete: function () {
      var iv = setInterval(function () {
        if (phase === 'roll') { pinY = side === -1 ? 55 : -55; render(); checkPass(); }
        else { var n = container.querySelector('.mg-cut-btn:not(.is-cut)'); if (n) cutSquare(parseInt(n.getAttribute('data-cut'), 10)); }
        if (done) clearInterval(iv);
      }, o.reducedMotion ? 1 : 300);
    }, destroy: function () {} };
  }

  /* -------------------------------------------------------------- FRY */
  function mountFry(container, o) {
    var POS = [{ x: 140, y: 132 }, { x: 200, y: 140 }, { x: 260, y: 130 }];
    var svg =
      '<svg class="mg-svg" viewBox="0 0 400 240" aria-hidden="true">' +
        '<ellipse cx="200" cy="220" rx="150" ry="14" fill="#2b2b33" opacity="0.4"/>' +
        '<path d="M70 110 L330 110 L310 214 Q200 230 90 214 Z" fill="#b8733a" stroke="#6e3e18" stroke-width="5"/>' +
        '<ellipse cx="200" cy="112" rx="132" ry="26" fill="#f2c25a" stroke="#6e3e18" stroke-width="5"/>' +
        '<g class="mg-bubbles" fill="#fff3c4" opacity="0.8"><circle cx="110" cy="114" r="3"/><circle cx="292" cy="108" r="3.5"/><circle cx="232" cy="120" r="2.5"/><circle cx="168" cy="106" r="2.5"/></g>' +
        POS.map(function (p, i) {
          return '<g class="mg-beignet" id="bg-' + i + '" style="transform-origin:' + p.x + 'px ' + p.y + 'px">' +
            '<rect x="' + (p.x - 26) + '" y="' + (p.y - 30) + '" width="52" height="40" rx="12" fill="#f3e2b8" stroke="#a8844b" stroke-width="3"/>' +
            '<g class="mg-sugar" opacity="0">' +
              [[-14, -20], [0, -24], [12, -16], [-8, -10], [8, -6], [-18, -4], [16, -26]].map(function (d) { return '<circle cx="' + (p.x + d[0]) + '" cy="' + (p.y + d[1]) + '" r="3" fill="#fff"/>'; }).join('') +
            '</g></g>';
        }).join('') +
        '<g id="sifter" opacity="0" style="transform-origin:200px 40px"><rect x="160" y="16" width="80" height="34" rx="10" fill="#d9dde6" stroke="#5a6b86" stroke-width="3"/><line x1="240" y1="32" x2="290" y2="20" stroke="#5a6b86" stroke-width="6" stroke-linecap="round"/></g>' +
        '<g id="snow" opacity="0" fill="#fff">' + [150, 175, 200, 225, 250].map(function (x, i) { return '<circle class="mg-snow s' + i + '" cx="' + x + '" cy="60" r="3"/>'; }).join('') + '</g>' +
      '</svg>';
    var flipBtns = POS.map(function (p, i) {
      return '<button type="button" class="mg-flip-btn" data-flip="' + i + '" style="left:' + (p.x / 400 * 100) + '%;top:' + ((p.y - 10) / 240 * 100) + '%" hidden><span class="mg-flip-label" aria-hidden="true">' + t(o.lang, 'fryFlip') + '</span></button>';
    }).join('');
    var gate =
      '<div class="mg-gate" id="fry-gate"><p><span aria-hidden="true">⚠️</span> ' + t(o.lang, 'fryGate') + '</p>' +
      '<button type="button" class="ui-btn ui-btn-primary" id="fry-gate-btn">✓ ' + t(o.lang, 'fryGateBtn') + '</button></div>';
    var ctrl = '<button type="button" class="ui-btn ui-btn-primary" id="sugar-btn" hidden><span aria-hidden="true">❄</span> ' + t(o.lang, 'sugarBtn') + '</button>';
    var ui = shell(container, o, svg + '<div class="mg-cut-layer">' + flipBtns + '</div>' + gate, ctrl);
    var phase = 'gate', flipped = 0, shakes = 0, done = false, raf = 0, t0 = 0;
    var cook = [0, 0, 0], state = ['pale', 'pale', 'pale'];
    var START = [0, 1.6, 3.2], SPEED = 0.22;
    var sugarBtn = ui.q('sugar-btn');
    ui.setInstruction(t(o.lang, 'fryGate'), 'warn');
    setTimeout(function () { var g = ui.q('fry-gate-btn'); if (g) g.focus(); }, 30);

    function label(i) {
      var s = state[i] === 'flipped' ? t(o.lang, 'fryFlipped') : (state[i] === 'golden' ? t(o.lang, 'fryGolden') : (state[i] === 'dark' ? t(o.lang, 'fryDark') : t(o.lang, 'fryPale')));
      return t(o.lang, 'fryBeignet', { n: i + 1 }) + ': ' + s;
    }
    function paint(i) {
      var rect = ui.q('bg-' + i).querySelector('rect');
      var c = cook[i];
      var col = c < 0.5 ? lerpColor('#f3e2b8', '#e9b456', c / 0.5) : lerpColor('#e9b456', '#b9722b', Math.min(1, (c - 0.5) / 0.5));
      rect.setAttribute('fill', col);
      ui.q('bg-' + i).style.transform = 'scale(' + (1 + Math.min(c, 0.6) * 0.35) + ')';
      var b = container.querySelector('.mg-flip-btn[data-flip="' + i + '"]');
      b.setAttribute('aria-label', label(i));
      b.classList.toggle('is-ready', state[i] === 'golden' || state[i] === 'dark');
    }
    function loop(ts) {
      if (phase !== 'fry') return;
      if (!t0) t0 = ts;
      var el = (ts - t0) / 1000;
      for (var i = 0; i < 3; i++) {
        if (state[i] === 'flipped') continue;
        cook[i] = clamp((el - START[i]) * SPEED, 0, 1);
        var prev = state[i];
        state[i] = cook[i] >= 0.85 ? 'dark' : (cook[i] >= 0.4 ? 'golden' : 'pale');
        if (prev !== state[i] && state[i] === 'golden') ui.announce(label(i));
        paint(i);
      }
      raf = requestAnimationFrame(loop);
    }
    function flip(i) {
      if (phase !== 'fry' || state[i] === 'flipped') return;
      if (state[i] === 'pale') { ui.setInstruction(t(o.lang, 'fryHow'), 'info'); return; }
      var wasDark = state[i] === 'dark';
      state[i] = 'flipped';
      var g = ui.q('bg-' + i);
      g.classList.remove('mg-flip-anim'); void g.getBoundingClientRect(); g.classList.add('mg-flip-anim');
      cook[i] = Math.min(cook[i], 0.6); paint(i);
      var b = container.querySelector('.mg-flip-btn[data-flip="' + i + '"]');
      b.classList.add('is-done'); b.disabled = true;
      flipped++;
      ui.setProgress(10 + flipped / 3 * 60);
      ui.setInstruction(wasDark ? t(o.lang, 'fryOops') : t(o.lang, 'fryProgress', { n: flipped }), wasDark ? 'info' : 'good');
      ui.announce(t(o.lang, 'fryProgress', { n: flipped }));
      if (flipped >= 3) toSugar();
      else { var nb = container.querySelector('.mg-flip-btn:not(.is-done)'); if (nb && document.activeElement === b) nb.focus(); }
    }
    function toSugar() {
      phase = 'sugar';
      cancelAnimationFrame(raf);
      container.querySelectorAll('.mg-flip-btn').forEach(function (b) { b.hidden = true; });
      ui.q('sifter').setAttribute('opacity', '1');
      sugarBtn.hidden = false;
      ui.setInstruction(t(o.lang, 'sugarHow'));
      ui.announce(t(o.lang, 'sugarHow'));
      sugarBtn.focus();
    }
    function shake() {
      if (phase !== 'sugar' || done) return;
      shakes++;
      var s = ui.q('sifter');
      s.classList.remove('mg-shake'); void s.getBoundingClientRect(); s.classList.add('mg-shake');
      var snow = ui.q('snow');
      snow.setAttribute('opacity', '1');
      snow.classList.remove('is-falling'); void snow.getBoundingClientRect(); snow.classList.add('is-falling');
      container.querySelectorAll('.mg-sugar').forEach(function (g) { g.setAttribute('opacity', String(shakes / 4)); });
      ui.setProgress(70 + shakes / 4 * 30);
      ui.announce(t(o.lang, 'sugarProgress', { n: shakes }));
      if (shakes >= 4) { done = true; ui.celebrate(t(o.lang, 'fryDone')); }
    }
    function startFry() {
      if (phase !== 'gate') return;
      phase = 'fry';
      ui.q('fry-gate').hidden = true;
      container.querySelectorAll('.mg-flip-btn').forEach(function (b, i) { b.hidden = false; paint(i); });
      ui.setInstruction(t(o.lang, 'fryHow'));
      ui.announce(t(o.lang, 'fryHow'));
      ui.setProgress(10);
      var first = container.querySelector('.mg-flip-btn');
      if (first) first.focus();
      if (o.reducedMotion) { START = [0, 0, 0]; SPEED = 1; }
      raf = requestAnimationFrame(loop);
    }
    ui.q('fry-gate-btn').addEventListener('click', startFry);
    container.querySelectorAll('.mg-flip-btn').forEach(function (b) {
      b.addEventListener('click', function () { flip(parseInt(b.getAttribute('data-flip'), 10)); });
    });
    sugarBtn.addEventListener('click', shake);
    ui.q('mg-stage').addEventListener('click', function (e) {
      if (phase === 'sugar' && !e.target.closest('button')) shake();
    });
    return { autoComplete: function () {
      startFry();
      var iv = setInterval(function () {
        if (phase === 'fry') {
          for (var i = 0; i < 3; i++) if (state[i] !== 'flipped') { state[i] = 'golden'; cook[i] = 0.5; flip(i); break; }
        } else if (phase === 'sugar') shake();
        if (done) clearInterval(iv);
      }, o.reducedMotion ? 1 : 340);
    }, destroy: function () { phase = 'gone'; cancelAnimationFrame(raf); } };
  }

  var REGISTRY = { pour: mountPour, crack: mountCrack, stir: mountStir, roll: mountRoll, fry: mountFry };

  window.MiniGames = {
    has: function (type) { return !!REGISTRY[type]; },
    mount: function (type, container, opts) {
      opts = opts || {};
      opts.type = type;
      opts.lang = T[opts.lang] ? opts.lang : 'en';
      return REGISTRY[type](container, opts);
    }
  };
})();
