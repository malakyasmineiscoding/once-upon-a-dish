/* ============================================================================
   js/app.js — Router, shared settings, world-bleed transitions, saved recipes
   and the guided 360° kitchen game (quest card, direction pointers, smart
   feedback, clickable step tray and hands-on mini-games).
   ============================================================================ */
(function () {
  'use strict';

  var STORAGE_KEY = 'onceUponADish360.settings.v1';
  var WORLD_IDS = ['disney', 'ghibli', 'cartoon'];

  var DEFAULT_SETTINGS = {
    lang: 'en',
    franchise: 'disney',
    allergies: [],
    favorites: [],
    textSize: 'normal',
    dyslexia: false,
    contrast: false,
    colorblind: false,
    reducedMotion: window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    readAloudDefault: true,
    kitchenZoom: 1,
    kitchenMagnify: false,
    wandCursor: true
  };
  var ZOOM_LEVELS = [1, 1.5, 2, 2.5, 3];

  var EXTRA_UI = {
    en: {
      worlds: 'Worlds', recipes: 'Recipes', kitchen: '360° Kitchen', about: 'About', saved: 'Saved', recipe: 'Recipe',
      siteName: 'Once Upon a Dish',
      footerBrand: 'Once Upon a Dish · Big adventures for little chefs',
      footerCopy: 'Made for every little chef · AR / FR / EN',
      skip: 'Skip to content',
      savedToast: 'Saved to your recipe box',
      viewSaved: 'View saved',
      removedToast: 'Removed from saved recipes',
      undo: 'Undo',
      entering: 'Entering {world}…',
      pageLoaded: '{page} page',
      zoomGroup: 'Zoom', zoomIn: 'Zoom in', zoomOut: 'Zoom out', zoomReset: 'Reset zoom ({z}×)', zoomStatus: 'Zoom {z}×',
      a11yMagnify: 'Magnify the 360° kitchen (zoom in, bigger rings and labels)',
      zoomHelp: 'Zoom in or out with the magnifier buttons, the + and − keys, pinching, or the mouse wheel.',
      questLookUp: 'Look up', questLookDown: 'Look down',
      a11yWand: 'Magic wand cursor with sparkles',
      selectAll: 'Select all', unselectAll: 'Unselect all',
      allergiesGroup: 'Select allergies and diets', a11yGroup: 'Accessibility options',
      allOnStatus: 'All {n} options selected', allOffStatus: 'All options unselected',
      appNav: 'App navigation', installApp: 'Add to Home Screen', installTitle: 'Put Once Upon a Dish on your Home Screen',
      installIOS: 'In Safari, tap the Share button <span aria-hidden="true">(□↑)</span>, then choose <strong>Add to Home Screen</strong>. The app will open full-screen, just like a real app.',
      installOther: 'Open your browser menu <span aria-hidden="true">(⋮)</span> and choose <strong>Install app</strong> or <strong>Add to Home screen</strong>.',
      mainNav: 'Main navigation',
      kitchenStageLabel: '360 degree interactive kitchen',
      kitchenItemsLabel: 'Kitchen items',
      kitchenWorldsLabel: 'Kitchen worlds',
      helperAsideLabel: 'Cooking helper',
      trayLabel: 'Ingredient tray',
      cookingStepsLabel: 'Cooking steps',
      closeBtn: 'Close',
      voiceOn: '{helper}’s voice: On',
      voiceOff: '{helper}’s voice: Off',
      voiceShortOn: '{helper} voice',
      voiceShortOff: 'Voice off',
      listenBtn: 'Listen',
      stopBtn: 'Stop',
      helperSays: '{helper}’s tip',
      listenToHelper: 'Listen to {helper}'
    },
    fr: {
      worlds: 'Mondes', recipes: 'Recettes', kitchen: 'Cuisine à 360°', about: 'À propos', saved: 'Enregistrées', recipe: 'Recette',
      siteName: 'Il était un plat',
      footerBrand: 'Il était un plat · De grandes aventures pour les petits chefs',
      footerCopy: 'Pour tous les petits chefs · AR / FR / EN',
      skip: 'Aller au contenu',
      savedToast: 'Ajoutée à ta boîte à recettes',
      viewSaved: 'Voir',
      removedToast: 'Retirée des recettes enregistrées',
      undo: 'Annuler',
      entering: 'Entrée dans {world}…',
      pageLoaded: 'Page {page}',
      zoomGroup: 'Zoom', zoomIn: 'Zoomer', zoomOut: 'Dézoomer', zoomReset: 'Réinitialiser le zoom ({z}×)', zoomStatus: 'Zoom {z}×',
      a11yMagnify: 'Agrandir la cuisine à 360° (zoom, anneaux et étiquettes plus grands)',
      zoomHelp: 'Zoome avec les boutons loupe, les touches + et −, en pinçant l’écran ou avec la molette.',
      questLookUp: 'Regarde en haut', questLookDown: 'Regarde en bas',
      a11yWand: 'Curseur baguette magique avec étincelles',
      selectAll: 'Tout sélectionner', unselectAll: 'Tout désélectionner',
      allergiesGroup: 'Sélectionner les allergies et régimes', a11yGroup: 'Options d’accessibilité',
      allOnStatus: 'Les {n} options sont sélectionnées', allOffStatus: 'Toutes les options sont désélectionnées',
      appNav: 'Navigation de l’app', installApp: 'Ajouter à l’écran d’accueil', installTitle: 'Mettre Il était un plat sur ton écran d’accueil',
      installIOS: 'Dans Safari, touche le bouton Partager <span aria-hidden="true">(□↑)</span>, puis choisis <strong>Sur l’écran d’accueil</strong>. L’app s’ouvrira en plein écran, comme une vraie app.',
      installOther: 'Ouvre le menu du navigateur <span aria-hidden="true">(⋮)</span> et choisis <strong>Installer l’application</strong> ou <strong>Ajouter à l’écran d’accueil</strong>.',
      mainNav: 'Navigation principale',
      kitchenStageLabel: 'Cuisine interactive à 360 degrés',
      kitchenItemsLabel: 'Éléments de la cuisine',
      kitchenWorldsLabel: 'Mondes de cuisine',
      helperAsideLabel: 'Guide culinaire',
      trayLabel: 'Plateau d’ingrédients',
      cookingStepsLabel: 'Étapes de cuisson',
      closeBtn: 'Fermer',
      voiceOn: 'Voix de {helper} : Activée',
      voiceOff: 'Voix de {helper} : Coupée',
      voiceShortOn: 'Voix · {helper}',
      voiceShortOff: 'Son coupé',
      listenBtn: 'Écouter',
      stopBtn: 'Arrêter',
      helperSays: 'Conseil de {helper}',
      listenToHelper: 'Écouter {helper}'
    },
    ar: {
      worlds: 'العوالم', recipes: 'الوصفات', kitchen: 'مطبخ ٣٦٠°', about: 'عن الموقع', saved: 'المحفوظة', recipe: 'وصفة',
      siteName: 'كان يا ما كان طبق',
      footerBrand: 'كان يا ما كان طبق · مغامرات كبيرة للطهاة الصغار',
      footerCopy: 'لكل طاهٍ صغير · AR / FR / EN',
      skip: 'تخطَّ إلى المحتوى',
      savedToast: 'حُفظت في صندوق وصفاتك',
      viewSaved: 'عرض المحفوظة',
      removedToast: 'أُزيلت من الوصفات المحفوظة',
      undo: 'تراجع',
      entering: 'جاري الدخول إلى {world}…',
      pageLoaded: 'صفحة {page}',
      zoomGroup: 'التكبير', zoomIn: 'تكبير', zoomOut: 'تصغير', zoomReset: 'إعادة التكبير ({z}×)', zoomStatus: 'التكبير {z}×',
      a11yMagnify: 'تكبير مطبخ ٣٦٠° (تقريب، وحلقات وتسميات أكبر)',
      zoomHelp: 'كبّر أو صغّر بأزرار العدسة، أو بمفتاحي + و −، أو بقرص الشاشة بإصبعين، أو بعجلة الفأرة.',
      questLookUp: 'انظر للأعلى', questLookDown: 'انظر للأسفل',
      a11yWand: 'مؤشر العصا السحرية مع البريق',
      selectAll: 'تحديد الكل', unselectAll: 'إلغاء تحديد الكل',
      allergiesGroup: 'تحديد الحساسيات والأنظمة الغذائية', a11yGroup: 'خيارات إمكانية الوصول',
      allOnStatus: 'تم تحديد كل الخيارات ({n})', allOffStatus: 'تم إلغاء تحديد كل الخيارات',
      appNav: 'تنقل التطبيق', installApp: 'أضِف إلى الشاشة الرئيسية', installTitle: 'ضع «كان يا ما كان طبق» على شاشتك الرئيسية',
      installIOS: 'في Safari، اضغط زر المشاركة <span aria-hidden="true">(□↑)</span>، ثم اختر <strong>إضافة إلى الشاشة الرئيسية</strong>. سيفتح التطبيق بملء الشاشة مثل أي تطبيق حقيقي.',
      installOther: 'افتح قائمة المتصفح <span aria-hidden="true">(⋮)</span> واختر <strong>تثبيت التطبيق</strong> أو <strong>إضافة إلى الشاشة الرئيسية</strong>.',
      mainNav: 'التنقل الرئيسي',
      kitchenStageLabel: 'مطبخ تفاعلي بزاوية ٣٦٠ درجة',
      kitchenItemsLabel: 'عناصر المطبخ',
      kitchenWorldsLabel: 'عوالم المطبخ',
      helperAsideLabel: 'مساعد الطهي',
      trayLabel: 'صينية المكوّنات',
      cookingStepsLabel: 'خطوات الطهي',
      closeBtn: 'إغلاق',
      voiceOn: 'صوت {helper}: مفعّل',
      voiceOff: 'صوت {helper}: متوقف',
      voiceShortOn: 'صوت {helper}',
      voiceShortOff: 'الصوت متوقف',
      listenBtn: 'استمع',
      stopBtn: 'إيقاف',
      helperSays: 'تعليمات {helper}',
      listenToHelper: 'استمع إلى {helper}'
    }
  };

  var data = null;
  var catalog = [];
  var settings = Object.assign({}, DEFAULT_SETTINGS);
  var collected = [];
  var hintedItemId = null;
  var helperState = 'neutral';
  var helperCustomMsg = null;
  // phones start with the helper tucked away so the kitchen view stays clear (tap the portrait to open)
  var helperCollapsed = !!(window.matchMedia && window.matchMedia('(max-width: 720px)').matches);
  var activeActionItem = null;
  var activeActionBtn = null;
  var activeGame = null;
  var activeGameDone = false;
  var lastInputWasKeyboard = false;
  var toastTimer = null;
  var siteToastTimer = null;
  var isSpeaking = false;
  var currentAudio = null;
  var lastFocused = null;
  var bleedTimers = [];
  var suppressRouteSync = false;
  var firstRouteDone = false;
  var lastQuestKey = '';
  var revealObserver = null;
  var el = {};

  function cacheElements() {
    var ids = [
      'skip-link', 'floating-foods', 'food-pop-layer', 'world-backdrop', 'world-bleed', 'world-bleed-paint', 'world-bleed-label',
      'route-announcer', 'site-toast', 'site-toast-text', 'site-toast-actions',
      'site-brand-text', 'tab-bar', 'tab-saved', 'tab-saved-count', 'tab-worlds-label', 'tab-recipes-label', 'tab-kitchen-label', 'tab-saved-label', 'tab-about-label',
      'btn-install', 'btn-install-label', 'nav-worlds', 'nav-worlds-label', 'nav-recipes', 'nav-recipes-label',
      'nav-kitchen', 'nav-kitchen-label', 'nav-about', 'nav-about-label', 'nav-saved', 'nav-saved-label', 'nav-saved-count',
      'settings-menu-wrap', 'settings-menu-btn', 'settings-menu-label', 'menu-lang-tag', 'settings-popover',
      'popover-lang-label', 'btn-allergies', 'btn-allergies-label', 'allergy-count', 'allergy-count-inner',
      'btn-a11y', 'btn-a11y-label',
      'site-view', 'kitchen-view',
      'tab-disney', 'tab-ghibli', 'tab-cartoon',
      'kitchen-stage', 'hotspot-layer', 'sparkle-layer',
      'drag-hint', 'drag-hint-text',
      'btn-hint', 'btn-hint-label', 'btn-help', 'btn-help-label',
      'btn-voice-toggle', 'btn-voice-icon', 'btn-voice-label',
      'quest-card', 'quest-icon', 'quest-step', 'quest-title', 'quest-dir', 'quest-adult', 'quest-adult-text', 'quest-show', 'quest-show-label',
      'edge-left', 'edge-right', 'edge-left-icon', 'edge-right-icon',
      'btn-pan-left', 'btn-pan-right',
      'gentle-toast', 'gentle-toast-text',
      'helper-portrait-toggle', 'helper-avatar', 'helper-mood-badge', 'helper-bubble', 'helper-name',
      'btn-collapse-helper', 'collapse-helper-label', 'btn-expand-helper', 'expand-helper-label',
      'helper-message', 'btn-read-aloud', 'read-icon', 'read-label', 'reading-status', 'reading-status-text',
      'overlay-intro', 'intro-dish-img', 'intro-franchise', 'intro-title', 'intro-helper',
      'intro-quest-title', 'intro-quest-list', 'intro-minigames', 'intro-minigames-text',
      'intro-howto-title', 'intro-howto-1', 'intro-howto-2', 'intro-howto-3',
      'intro-read-toggle', 'intro-read-label', 'btn-start', 'btn-start-label',
      'overlay-complete', 'confetti', 'complete-dish-photo', 'complete-helper-img', 'btn-complete-listen', 'complete-title', 'complete-subtitle', 'complete-dish-name',
      'complete-scene-label', 'complete-scene-text',
      'overlay-step-action', 'step-action-media', 'step-action-game', 'step-action-eyebrow',
      'step-action-voice', 'step-action-char-avatar', 'step-action-char-label',
      'btn-step-action-listen', 'step-action-listen-icon', 'step-action-listen-label',
      'step-action-img', 'step-action-pill', 'step-action-heading', 'step-action-desc',
      'step-action-swap', 'step-action-swap-text', 'step-action-adult', 'step-action-adult-text',
      'step-action-progress-fill', 'btn-step-action-back', 'btn-step-action-do',
      'btn-cook-again', 'btn-cook-again-label', 'btn-see-recipe', 'btn-see-recipe-label',
      'btn-learn-origin', 'btn-learn-origin-label', 'btn-other-world', 'btn-other-world-label',
      'dish-name', 'progress-text', 'progress-fill', 'ingredient-tray',
      'origin-section', 'origin-img', 'origin-media-badge', 'origin-franchise-eyebrow', 'origin-source',
      'origin-heading', 'origin-text', 'origin-safety-note',
      'btn-try-kitchen', 'btn-try-kitchen-label', 'origin-recipe-link', 'origin-recipe-label',
      'footer-brand', 'footer-copy',
      'modal-help', 'help-title', 'help-controls-title', 'help-controls-text', 'help-tip-title',
      'help-step-tip', 'help-hint-btn', 'help-hint-btn-label', 'help-close-btn',
      'modal-site', 'site-modal-title', 'site-modal-body',
      'drawer-allergies', 'allergies-title', 'allergies-intro', 'allergies-note', 'allergies-disclaimer',
      'allergen-checkboxes', 'btn-clear-allergies',
      'drawer-a11y', 'a11y-title', 'a11y-textsize-label', 'size-normal', 'size-large', 'size-xlarge',
      'toggle-dyslexia', 'label-dyslexia', 'toggle-contrast', 'label-contrast',
      'toggle-colorblind', 'label-colorblind', 'toggle-reduced-motion', 'label-reduced-motion',
      'toggle-read-default', 'label-read-default', 'a11y-saved-note', 'toggle-magnify', 'label-magnify', 'toggle-wand', 'label-wand', 'wand-sparkles',
      'btn-select-all-allergies', 'allergies-status', 'btn-a11y-all-on', 'btn-a11y-all-off', 'a11y-status',
      'zoom-controls', 'btn-zoom-in', 'btn-zoom-out', 'btn-zoom-reset', 'zoom-level-val', 'zoom-status',
      'drawer-backdrop'
    ];
    ids.forEach(function (id) { el[id] = document.getElementById(id); });
  }

  /* ------------------------------------------------------------ settings */
  function loadSettings() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') settings = Object.assign({}, DEFAULT_SETTINGS, parsed);
      }
    } catch (e) {}
    try {
      var params = new URLSearchParams(window.location.search);
      var w = params.get('world');
      if (w && WORLD_IDS.indexOf(w) >= 0) settings.franchise = w;
      var l = params.get('lang');
      if (l && ['en', 'fr', 'ar'].indexOf(l) >= 0) settings.lang = l;
      if (params.get('contrast') === 'high') settings.contrast = true;
      var demoPrefs = params.get('demoPrefs');
      if (demoPrefs) settings.allergies = demoPrefs.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    } catch (e) {}
    if (!Array.isArray(settings.favorites)) settings.favorites = [];
    // drop favourites that no longer exist in the catalog (e.g. removed recipes)
    settings.favorites = settings.favorites.filter(function (id) { return catalog.some(function (r) { return r.id === id; }); });
  }
  function saveSettings() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)); } catch (e) {} }

  function ui(key, vars) {
    var pack = (data && data.ui && data.ui[settings.lang]) || data.ui.en;
    var text = pack[key] !== undefined ? pack[key] : (data.ui.en[key] !== undefined ? data.ui.en[key] : key);
    if (vars) Object.keys(vars).forEach(function (k) { text = text.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]); });
    return text;
  }
  function ex(key, vars) {
    var pack = EXTRA_UI[settings.lang] || EXTRA_UI.en;
    var text = pack[key] || EXTRA_UI.en[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { text = text.replace('{' + k + '}', vars[k]); });
    return text;
  }
  function tr(obj) {
    if (!obj) return '';
    return typeof obj === 'string' ? obj : (obj[settings.lang] || obj.en || '');
  }
  function getFranchise() { return data.franchises[settings.franchise] || data.franchises.disney; }
  function getNextItem() {
    var items = getFranchise().items;
    for (var i = 0; i < items.length; i++) if (collected.indexOf(items[i].id) === -1) return items[i];
    return null;
  }
  function getSwap(item) {
    if (!item || !item.swaps || !settings.allergies.length) return null;
    for (var i = 0; i < settings.allergies.length; i++) {
      var k = settings.allergies[i];
      if (item.swaps[k]) return { allergen: k, text: tr(item.swaps[k]) };
    }
    return null;
  }
  function itemLabel(item) { var sw = getSwap(item); return sw ? sw.text : tr(item.name); }
  function dishRecipe() {
    var id = getFranchise().dish.recipeId;
    return catalog.find(function (r) { return r.id === id; }) || null;
  }
  function isKitchenVisible() { return !el['kitchen-view'].hidden; }
  function overlaysOpen() {
    return !el['overlay-intro'].hidden || !el['overlay-complete'].hidden || !el['overlay-step-action'].hidden;
  }

  /* ------------------------------------------------------------ routing */
  function parseRoute() {
    var raw = window.location.hash.replace(/^#/, '');
    if (!raw) {
      try {
        var p = new URLSearchParams(window.location.search);
        if (p.get('view') === 'kitchen' || p.get('demoStep') || p.get('demoAction') || p.get('state') === 'complete') {
          return { page: 'kitchen', part: settings.franchise || 'disney' };
        }
      } catch (e) {}
      return { page: 'worlds', part: '' };
    }
    var parts = raw.split('/');
    var page = parts[0] || 'worlds';
    if (['worlds', 'recipes', 'recipe', 'kitchen', 'about', 'saved'].indexOf(page) === -1) page = 'worlds';
    return { page: page, part: parts[1] || '' };
  }
  function worldOfCatalogRecipe(recipe) {
    if (!recipe || !recipe.world) return '';
    return recipe.world === 'Disney' ? 'disney' : (recipe.world === 'Ghibli' ? 'ghibli' : 'cartoon');
  }

  /* ------------------------------------------------------------ ambient */
  function renderFloatingFoods() {
    if (window.OnceSite && typeof window.OnceSite.renderFloatingFoods === 'function') {
      window.OnceSite.renderFloatingFoods(el['floating-foods'], settings.franchise, settings.lang);
    }
  }
  function spawnFoodPop(btn) {
    if (!btn || !el['food-pop-layer'] || btn.classList.contains('is-popped')) return;
    btn.classList.add('is-popped');
    var rect = btn.getBoundingClientRect();
    var cx = rect.left + rect.width / 2;
    var cy = rect.top + rect.height / 2;
    var pill = document.createElement('span');
    pill.className = 'food-pop-pill';
    pill.textContent = (btn.getAttribute('data-food-label') || '') + ' ✨';
    pill.style.left = Math.max(60, Math.min(window.innerWidth - 60, cx)) + 'px';
    pill.style.top = Math.max(40, cy) + 'px';
    el['food-pop-layer'].appendChild(pill);
    setTimeout(function () { pill.remove(); }, 950);
    if (!settings.reducedMotion) {
      ['✦', '✨', '⭐', '💫'].forEach(function (sym, i) {
        var angle = (Math.PI * 2 * i) / 4 + 0.4;
        var dist = 34 + (i % 2) * 14;
        var sp = document.createElement('span');
        sp.className = 'food-pop-spark';
        sp.textContent = sym;
        sp.style.left = cx + 'px';
        sp.style.top = cy + 'px';
        sp.style.setProperty('--dx', Math.round(Math.cos(angle) * dist) + 'px');
        sp.style.setProperty('--dy', Math.round(Math.sin(angle) * dist) + 'px');
        el['food-pop-layer'].appendChild(sp);
        setTimeout(function () { sp.remove(); }, 680);
      });
    }
    setTimeout(function () {
      btn.classList.remove('is-popped');
      btn.classList.add('is-respawning');
      setTimeout(function () { btn.classList.remove('is-respawning'); }, 460);
    }, 1600);
  }
  function attachInteractiveTilt(container) {
    if (!container || settings.reducedMotion) return;
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;
    container.querySelectorAll('[data-tilt]').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--rx', ((0.5 - py) * 7).toFixed(2) + 'deg');
        card.style.setProperty('--ry', ((px - 0.5) * 9).toFixed(2) + 'deg');
        card.style.setProperty('--gx', Math.round(px * 100) + '%');
        card.style.setProperty('--gy', Math.round(py * 100) + '%');
      });
      card.addEventListener('pointerleave', function () {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }
  // Cards rise gently into view as you scroll (skipped with reduced motion)
  function attachReveal(container) {
    if (!container) return;
    var targets = container.querySelectorAll('.recipe-card, .tasting-card, .world-card, .saved-card, .story-card, .detail-section, .detail-box, .saved-empty');
    if (settings.reducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach(function (t) { t.classList.add('is-revealed'); });
      return;
    }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-revealed'); revealObserver.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    targets.forEach(function (t, i) {
      t.classList.add('reveal');
      t.style.setProperty('--reveal-delay', (i % 4) * 60 + 'ms');
      revealObserver.observe(t);
    });
  }

  function updateDocumentTitle(page) {
    document.title = ex('siteName') + ' — ' + ex(page === 'recipe' ? 'recipe' : page);
  }

  /* ------------------------------------------------------------ backdrop */
  function setBackdrop(world) {
    if (!el['world-backdrop']) return;
    el['world-backdrop'].querySelectorAll('.world-backdrop-layer').forEach(function (layer) {
      layer.classList.toggle('is-active', layer.getAttribute('data-world') === world);
    });
  }

  function updateSavedBadge(bump) {
    var n = settings.favorites.length;
    el['nav-saved-count'].hidden = n === 0;
    el['nav-saved-count'].textContent = String(n);
    el['nav-saved'].setAttribute('aria-label', ex('saved') + (n ? ' (' + n + ')' : ''));
    el['tab-saved-count'].hidden = n === 0;
    el['tab-saved-count'].textContent = String(n);
    el['tab-saved'].setAttribute('aria-label', ex('saved') + (n ? ' (' + n + ')' : ''));
    if (bump && !settings.reducedMotion) {
      el['nav-saved'].classList.remove('is-bumped');
      void el['nav-saved'].offsetWidth;
      el['nav-saved'].classList.add('is-bumped');
      el['tab-saved'].classList.remove('is-bumped');
      void el['tab-saved'].offsetWidth;
      el['tab-saved'].classList.add('is-bumped');
    }
  }

  function applySettingsToDOM() {
    var html = document.documentElement;
    html.lang = settings.lang;
    html.dir = settings.lang === 'ar' ? 'rtl' : 'ltr';
    html.setAttribute('data-kitchen-theme', settings.franchise);
    html.setAttribute('data-text-size', settings.textSize);
    html.setAttribute('data-dyslexia', String(!!settings.dyslexia));
    html.setAttribute('data-contrast', settings.contrast ? 'high' : 'normal');
    html.setAttribute('data-colorblind', String(!!settings.colorblind));
    html.setAttribute('data-reduced-motion', String(!!settings.reducedMotion));
    html.setAttribute('data-kitchen-magnify', String(!!settings.kitchenMagnify));
    // the wand gives way to the system cursor in high-contrast mode (clearer, follows OS pointer size)
    html.setAttribute('data-wand', String(settings.wandCursor !== false && !settings.contrast));
    setBackdrop(settings.franchise);

    el['menu-lang-tag'].textContent = settings.lang.toUpperCase();
    document.querySelectorAll('.lang-option').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === settings.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('.world-pill-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-franchise') === settings.franchise;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('.seg-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-text-size') === settings.textSize;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    el['toggle-dyslexia'].checked = !!settings.dyslexia;
    el['toggle-contrast'].checked = !!settings.contrast;
    el['toggle-colorblind'].checked = !!settings.colorblind;
    el['toggle-reduced-motion'].checked = !!settings.reducedMotion;
    el['toggle-read-default'].checked = settings.readAloudDefault !== false;
    el['toggle-magnify'].checked = !!settings.kitchenMagnify;
    el['toggle-wand'].checked = settings.wandCursor !== false;
    updateBulkButtons();

    var count = settings.allergies.length;
    el['allergy-count'].hidden = count === 0;
    el['allergy-count'].textContent = String(count);
    el['allergy-count-inner'].hidden = count === 0;
    el['allergy-count-inner'].textContent = String(count);
    updateSavedBadge(false);
    updateDocumentTitle(parseRoute().page);
  }

  function renderText() {
    el['skip-link'].textContent = ex('skip');
    el['site-brand-text'].textContent = ex('siteName');
    el['nav-worlds-label'].textContent = ex('worlds');
    el['nav-recipes-label'].textContent = ex('recipes');
    el['nav-kitchen-label'].textContent = ex('kitchen');
    el['nav-saved-label'].textContent = ex('saved');
    el['nav-about-label'].textContent = ex('about');
    el['tab-worlds-label'].textContent = ex('worlds');
    el['tab-recipes-label'].textContent = ex('recipes');
    el['tab-kitchen-label'].textContent = ex('kitchen');
    el['tab-saved-label'].textContent = ex('saved');
    el['tab-about-label'].textContent = ex('about');
    el['tab-bar'].setAttribute('aria-label', ex('appNav'));
    var navEl = document.getElementById('site-nav'); if (navEl) navEl.setAttribute('aria-label', ex('mainNav'));
    el['kitchen-stage'].setAttribute('aria-label', ex('kitchenStageLabel'));
    el['hotspot-layer'].setAttribute('aria-label', ex('kitchenItemsLabel'));
    var fTabs = document.getElementById('franchise-tablist'); if (fTabs) fTabs.setAttribute('aria-label', ex('kitchenWorldsLabel'));
    var hPanel = document.getElementById('helper-panel'); if (hPanel) hPanel.setAttribute('aria-label', ex('helperAsideLabel'));
    var tPill = document.getElementById('tray-pill'); if (tPill) tPill.setAttribute('aria-label', ex('trayLabel'));
    el['ingredient-tray'].setAttribute('aria-label', ex('cookingStepsLabel'));
    document.querySelectorAll('.close-btn').forEach(function (b) { b.setAttribute('aria-label', ex('closeBtn')); });
    el['btn-install-label'].textContent = ex('installApp');
    el['settings-menu-label'].textContent = ui('menuLabel');
    el['popover-lang-label'].textContent = ui('langLabel');
    el['btn-allergies-label'].textContent = ui('btnAllergies');
    el['btn-a11y-label'].textContent = ui('btnA11y');
    el['footer-brand'].textContent = ex('footerBrand');
    el['footer-copy'].textContent = ex('footerCopy');

    el['drag-hint-text'].textContent = ui('dragHint');
    el['btn-pan-left'].setAttribute('aria-label', ui('panLeft'));
    el['btn-pan-right'].setAttribute('aria-label', ui('panRight'));
    el['btn-hint-label'].textContent = ui('btnHint');
    el['btn-help-label'].textContent = ui('btnHelp');
    el['quest-show-label'].textContent = ui('questShowMe');
    el['quest-adult-text'].textContent = ui('adultBadge');
    el['reading-status-text'].textContent = ui('btnReading');
    el['intro-quest-title'].textContent = ui('introQuestTitle');
    el['intro-minigames-text'].textContent = ui('introMiniGames');
    el['intro-howto-title'].textContent = ui('introHowToTitle');
    el['intro-howto-1'].textContent = ui('introHowTo1');
    el['intro-howto-2'].textContent = ui('introHowTo2');
    el['intro-howto-3'].textContent = ui('introHowTo3');
    el['btn-start-label'].textContent = ui('btnStart');
    el['complete-title'].textContent = ui('completeTitle');
    el['complete-subtitle'].textContent = ui('completeSubtitle');
    el['complete-scene-label'].textContent = ui('completeSceneLabel');
    el['btn-cook-again-label'].textContent = ui('btnCookAgain');
    el['btn-see-recipe-label'].textContent = ui('btnSeeRecipe');
    el['btn-learn-origin-label'].textContent = ui('btnLearnOrigin');
    el['btn-other-world-label'].textContent = ui('btnOtherWorld');
    el['origin-heading'].textContent = ui('originTitle');
    el['origin-media-badge'].textContent = ui('originMediaBadge');
    el['btn-try-kitchen-label'].textContent = ui('btnTryKitchen');
    el['origin-recipe-label'].textContent = ui('btnSeeFullRecipe');
    el['origin-safety-note'].innerHTML = '<span aria-hidden="true">⚠️</span> <span>' + ui('allergiesNote') + '</span>';
    el['help-title'].textContent = ui('helpTitle');
    el['help-controls-title'].textContent = ui('helpControlsTitle');
    el['help-controls-text'].textContent = ui('helpControls') + ' ' + ex('zoomHelp');
    el['help-tip-title'].textContent = ui('helpTipTitle');
    el['help-hint-btn-label'].textContent = ui('helpTryHint');
    el['help-close-btn'].textContent = ui('helpClose');
    el['allergies-title'].textContent = ui('allergiesTitle');
    el['allergies-intro'].textContent = ui('allergiesIntro');
    el['allergies-note'].textContent = ui('allergiesNote');
    el['allergies-disclaimer'].textContent = ui('allergiesDisclaimer');
    el['btn-clear-allergies'].textContent = ex('unselectAll');
    el['btn-select-all-allergies'].textContent = ex('selectAll');
    el['btn-a11y-all-on'].textContent = ex('selectAll');
    el['btn-a11y-all-off'].textContent = ex('unselectAll');
    el['btn-select-all-allergies'].parentNode.setAttribute('aria-label', ex('allergiesGroup'));
    el['btn-a11y-all-on'].parentNode.setAttribute('aria-label', ex('a11yGroup'));
    el['a11y-title'].textContent = ui('a11yTitle');
    el['a11y-textsize-label'].textContent = ui('a11yTextSize');
    el['size-normal'].textContent = ui('sizeNormal');
    el['size-large'].textContent = ui('sizeLarge');
    el['size-xlarge'].textContent = ui('sizeXLarge');
    el['label-dyslexia'].textContent = ui('a11yDyslexia');
    el['label-contrast'].textContent = ui('a11yContrast');
    el['label-colorblind'].textContent = ui('a11yColorblind');
    el['label-reduced-motion'].textContent = ui('a11yReducedMotion');
    el['label-read-default'].textContent = ui('a11yReadAloudDefault');
    el['label-magnify'].textContent = ex('a11yMagnify');
    el['label-wand'].textContent = ex('a11yWand');
    el['zoom-controls'].setAttribute('aria-label', ex('zoomGroup'));
    el['btn-zoom-in'].setAttribute('aria-label', ex('zoomIn'));
    el['btn-zoom-out'].setAttribute('aria-label', ex('zoomOut'));
    el['btn-zoom-in'].title = ex('zoomIn') + ' (+)';
    el['btn-zoom-out'].title = ex('zoomOut') + ' (−)';
    updateZoomUI(window.KitchenScene.getZoom ? window.KitchenScene.getZoom() : 1, false);
    el['a11y-saved-note'].textContent = ui('a11ySavedNote');
    WORLD_IDS.forEach(function (fid) {
      el['tab-' + fid].querySelector('.franchise-name').textContent = tr(data.franchises[fid].name);
    });
    updateHelperCollapseUI();
    updateReadButtonUI();
  }

  function renderAllergenCheckboxes() {
    el['allergen-checkboxes'].innerHTML = '';
    var legend = document.createElement('legend');
    legend.className = 'sr-only';
    legend.textContent = ui('allergiesTitle');
    el['allergen-checkboxes'].appendChild(legend);
    data.allergens.forEach(function (alg) {
      var label = document.createElement('label');
      label.className = 'toggle-item';
      var cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.value = alg.id;
      cb.checked = settings.allergies.indexOf(alg.id) >= 0;
      cb.addEventListener('change', function () {
        if (cb.checked) { if (settings.allergies.indexOf(alg.id) === -1) settings.allergies.push(alg.id); }
        else settings.allergies = settings.allergies.filter(function (x) { return x !== alg.id; });
        saveSettings(); applySettingsToDOM(); renderHotspots(); renderTray(); updateQuest(true); refreshCurrentSitePage();
      });
      var icon = document.createElement('span');
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = alg.icon;
      var txt = document.createElement('span');
      txt.textContent = tr(alg.label);
      label.appendChild(cb); label.appendChild(icon); label.appendChild(txt);
      el['allergen-checkboxes'].appendChild(label);
    });
  }

  /* ------------------------------------------------------------ kitchen meta */
  function renderFranchiseMeta() {
    var f = getFranchise();
    var dishName = tr(f.dish.name);
    var helperName = tr(f.helper.name);
    var recipe = dishRecipe();
    el['dish-name'].textContent = dishName;
    el['intro-dish-img'].src = recipe ? 'assets/recipe-photos/' + recipe.id + '.webp' : f.dish.image;
    el['intro-dish-img'].alt = dishName;
    el['intro-franchise'].textContent = tr(f.name) + (recipe ? ' · ' + tr(recipe.source) : '');
    el['intro-title'].textContent = dishName;
    el['intro-helper'].textContent = ui('introHelperLine', { helper: helperName });

    // Quest preview: the five steps you're about to do, in order
    var hasGames = f.items.some(function (it) { return it.miniGame; });
    el['intro-minigames'].hidden = !hasGames;
    el['intro-quest-list'].innerHTML = '';
    f.items.forEach(function (item, i) {
      var li = document.createElement('li');
      li.className = 'intro-quest-item' + (item.adultCheck ? ' is-adult' : '');
      li.innerHTML = '<span class="iq-num" aria-hidden="true"></span><img alt="" /><span class="iq-name"></span>';
      li.querySelector('.iq-num').textContent = String(i + 1);
      li.querySelector('img').src = item.iconSvg || 'assets/images/items/bowl.svg';
      li.querySelector('.iq-name').textContent = tr(item.actionTitle) || itemLabel(item);
      if (item.adultCheck) {
        var a = document.createElement('span');
        a.className = 'iq-adult';
        a.textContent = '⚠ ' + ui('adultBadge');
        li.appendChild(a);
      }
      el['intro-quest-list'].appendChild(li);
    });

    el['complete-helper-img'].src = f.helper.avatars.happy;
    el['complete-helper-img'].alt = helperName;
    el['complete-dish-photo'].src = recipe ? 'assets/recipe-photos/' + recipe.id + '.webp' : f.dish.image;
    el['complete-dish-photo'].alt = dishName;
    el['complete-dish-name'].textContent = dishName;
    el['complete-scene-text'].textContent = tr(f.dish.origin);
    el['helper-name'].textContent = helperName;

    // "The scene this dish comes from" card
    el['origin-img'].src = f.dish.originImage || f.dish.image;
    el['origin-img'].alt = dishName;
    el['origin-franchise-eyebrow'].textContent = tr(f.name) + ' · ' + dishName;
    el['origin-source'].textContent = recipe ? tr(recipe.source) + (recipe.story ? ' — ' + tr(recipe.story.where) : '') : '';
    el['origin-source'].removeAttribute('lang');
    el['origin-text'].textContent = tr(f.dish.origin);
    el['origin-recipe-link'].href = '#recipe/' + (f.dish.recipeId || 'tiana-beignets');
  }

  function renderHotspots() {
    var f = getFranchise();
    var nextItem = getNextItem();
    el['hotspot-layer'].innerHTML = '';
    var sceneList = [];
    f.items.forEach(function (item, i) {
      var isDone = collected.indexOf(item.id) >= 0;
      var isCurrent = !!(nextItem && nextItem.id === item.id);
      var isHinted = hintedItemId === item.id && !isDone;
      var swap = getSwap(item);
      var name = itemLabel(item);

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hotspot';
      if (isDone) btn.classList.add('is-collected');
      else if (isCurrent) btn.classList.add('is-current');
      else btn.classList.add('is-later');
      if (isHinted) btn.classList.add('is-hinted');
      btn.setAttribute('data-visible', 'true');
      btn.setAttribute('aria-label',
        ui('trayGoTo', { n: i + 1, item: name }) +
        (isDone ? ' — ' + ui('collectedLabel') : '') + (isCurrent ? ' — ' + ui('nextItemLabel') : '') + (swap ? ' — ' + ui('swapBadge') : ''));

      var ring = document.createElement('span');
      ring.className = 'hotspot-ring';
      ring.setAttribute('aria-hidden', 'true');
      ring.textContent = isDone ? '✓' : String(i + 1);
      btn.appendChild(ring);

      var tip = document.createElement('span');
      tip.className = 'hotspot-tooltip';
      tip.setAttribute('aria-hidden', 'true');
      tip.textContent = (isDone ? '✓ ' : (isCurrent ? '👉 ' : '')) + name + (swap ? ' · ⇄' : '');
      btn.appendChild(tip);

      btn.addEventListener('focus', function () {
        if (!lastInputWasKeyboard) return;
        window.KitchenScene.markInteracted();
        window.KitchenScene.lookAtUV(item.pos.u, item.pos.v, false);
      });
      btn.addEventListener('click', function () { handleHotspotClick(item, btn); });
      el['hotspot-layer'].appendChild(btn);
      sceneList.push({ id: item.id, u: item.pos.u, v: item.pos.v, el: btn });
    });
    window.KitchenScene.setHotspots(sceneList);
  }

  // The tray doubles as a step list: each slot is a button that turns the camera to that item
  function renderTray() {
    var f = getFranchise();
    var nextItem = getNextItem();
    var total = f.items.length;
    var done = collected.length;
    el['progress-text'].textContent = ui('progressText', { done: done, total: total });
    el['progress-fill'].style.width = ((done / total) * 100) + '%';
    el['ingredient-tray'].innerHTML = '';
    f.items.forEach(function (item, i) {
      var li = document.createElement('li');
      var isDone = collected.indexOf(item.id) >= 0;
      var isNext = nextItem && nextItem.id === item.id;
      var swap = getSwap(item);
      var name = itemLabel(item);
      li.className = 'tray-circle' + (isDone ? ' is-filled' : (isNext ? ' is-next' : ''));
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'tray-btn';
      b.setAttribute('aria-label', ui('trayGoTo', { n: i + 1, item: name }) + (isDone ? ' — ' + ui('collectedLabel') : (isNext ? ' — ' + ui('nextItemLabel') : '')));
      b.setAttribute('title', ui('trayGoTo', { n: i + 1, item: name }));
      if (isNext) b.setAttribute('aria-current', 'step');
      var img = document.createElement('img');
      img.src = item.iconSvg || 'assets/images/items/bowl.svg';
      img.alt = '';
      b.appendChild(img);
      b.addEventListener('click', function () {
        window.KitchenScene.markInteracted();
        window.KitchenScene.lookAtUV(item.pos.u, item.pos.v, false);
        if (!isDone) { hintedItemId = item.id; renderHotspots(); }
      });
      li.appendChild(b);
      if (isDone) {
        var check = document.createElement('span');
        check.className = 'tray-check-pip';
        check.setAttribute('aria-hidden', 'true');
        check.textContent = '✓';
        li.appendChild(check);
      } else {
        var num = document.createElement('span');
        num.className = 'tray-num-pip';
        num.setAttribute('aria-hidden', 'true');
        num.textContent = String(i + 1);
        li.appendChild(num);
      }
      if (swap && (isDone || isNext)) {
        var sp = document.createElement('span');
        sp.className = 'tray-swap-pip';
        sp.setAttribute('aria-hidden', 'true');
        sp.textContent = '⇄';
        li.appendChild(sp);
      }
      el['ingredient-tray'].appendChild(li);
    });
  }

  /* ------------------------------------------------------------ installable app (PWA) */
  var deferredInstall = null;
  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  }
  function isIOS() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }
  function updateInstallUI() {
    // Offer "Add to Home Screen" on phones/tablets that aren't already running the installed app
    var touch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    el['btn-install'].hidden = isStandalone() || !(deferredInstall || isIOS() || touch);
  }
  function installApp() {
    closeMenuPopover();
    if (deferredInstall) {
      deferredInstall.prompt();
      deferredInstall.userChoice.then(function () { deferredInstall = null; updateInstallUI(); }).catch(function () {});
      return;
    }
    window.OnceSite && siteContext().openSiteModal(ex('installTitle'),
      '<p class="install-steps">' + (isIOS() ? ex('installIOS') : ex('installOther')) + '</p>' +
      '<img src="assets/app/icon-192.png" alt="" class="install-icon" width="96" height="96" />');
  }
  function initAppShell() {
    document.documentElement.classList.toggle('is-standalone', isStandalone());
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferredInstall = e; updateInstallUI(); });
    window.addEventListener('appinstalled', function () { deferredInstall = null; updateInstallUI(); });
    updateInstallUI();
  }

  /* ------------------------------------------------------------ select all / unselect all */
  // every on/off switch in the Accessibility drawer (text size is a separate choice, not included)
  var A11Y_FLAGS = ['kitchenMagnify', 'wandCursor', 'dyslexia', 'contrast', 'colorblind', 'reducedMotion', 'readAloudDefault'];
  function updateBulkButtons() {
    if (!data || !el['btn-select-all-allergies']) return;
    var nAlg = settings.allergies.length, totalAlg = data.allergens.length;
    el['btn-select-all-allergies'].setAttribute('aria-disabled', String(nAlg >= totalAlg));
    el['btn-clear-allergies'].setAttribute('aria-disabled', String(nAlg === 0));
    var onCount = A11Y_FLAGS.filter(function (k) { return (k === 'wandCursor' || k === 'readAloudDefault') ? settings[k] !== false : !!settings[k]; }).length;
    el['btn-a11y-all-on'].setAttribute('aria-disabled', String(onCount === A11Y_FLAGS.length));
    el['btn-a11y-all-off'].setAttribute('aria-disabled', String(onCount === 0));
  }

  /* ------------------------------------------------------------ magic wand sparkles */
  var wandFinePointer = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : null;
  function wandFxOn() {
    return settings.wandCursor !== false && !settings.contrast && !settings.reducedMotion && !!(wandFinePointer && wandFinePointer.matches);
  }
  function spawnSpark(x, y, dx, dy, big) {
    var layer = el['wand-sparkles'];
    if (!layer || layer.childElementCount > 40) return;
    var sp = document.createElement('span');
    var colors = ['#fff6c8', '#ffd76a', '#ffffff', '#cde9ff', '#f7c6ff'];
    sp.className = 'wand-spark' + (Math.random() < 0.35 ? ' is-star' : '');
    sp.style.left = x + 'px';
    sp.style.top = y + 'px';
    sp.style.setProperty('--dx', dx.toFixed(1) + 'px');
    sp.style.setProperty('--dy', dy.toFixed(1) + 'px');
    sp.style.setProperty('--s', ((big ? 9 : 5) + Math.random() * (big ? 7 : 5)).toFixed(1) + 'px');
    sp.style.setProperty('--c', colors[Math.floor(Math.random() * colors.length)]);
    sp.addEventListener('animationend', function () { sp.remove(); });
    layer.appendChild(sp);
  }
  function initWandSparkles() {
    var lastX = 0, lastY = 0, lastT = 0;
    document.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse' || !wandFxOn()) return;
      var now = e.timeStamp || Date.now();
      var dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);
      if (dist < 16 || now - lastT < 40) return;
      lastX = e.clientX; lastY = e.clientY; lastT = now;
      // sparkles fall gently from the wand's star tip
      spawnSpark(e.clientX + (Math.random() * 8 - 4), e.clientY + (Math.random() * 8 - 4), Math.random() * 16 - 8, 14 + Math.random() * 18, false);
    }, { passive: true });
    document.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || !wandFxOn()) return;
      for (var i = 0; i < 9; i++) {
        var a = (i / 9) * Math.PI * 2 + Math.random() * 0.4;
        var r = 22 + Math.random() * 18;
        spawnSpark(e.clientX, e.clientY, Math.cos(a) * r, Math.sin(a) * r, true);
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------ magnifier / zoom */
  var zoomSaveTimer = null;
  var zoomAnnounceTimer = null;
  function fmtZoom(z) {
    var r = Math.round(z * 10) / 10;
    return (r % 1 === 0 ? r.toFixed(0) : r.toFixed(1));
  }
  function setKitchenZoom(z) { window.KitchenScene.setZoom(z, false); }
  function stepZoom(dir) {
    var cur = window.KitchenScene.getZoom();
    var target = dir > 0
      ? (ZOOM_LEVELS.filter(function (l) { return l > cur + 0.05; })[0] || ZOOM_LEVELS[ZOOM_LEVELS.length - 1])
      : (ZOOM_LEVELS.filter(function (l) { return l < cur - 0.05; }).pop() || ZOOM_LEVELS[0]);
    setKitchenZoom(target);
  }
  function updateZoomUI(z, fromUser) {
    if (!el['zoom-level-val']) return;
    var label = fmtZoom(z);
    el['zoom-level-val'].textContent = label + '×';
    el['btn-zoom-reset'].setAttribute('aria-label', ex('zoomReset', { z: label }));
    el['btn-zoom-reset'].title = ex('zoomReset', { z: label }) + ' (0)';
    // aria-disabled (not disabled) so keyboard focus is never dropped at the limits
    el['btn-zoom-in'].setAttribute('aria-disabled', String(z >= ZOOM_LEVELS[ZOOM_LEVELS.length - 1] - 0.05));
    el['btn-zoom-out'].setAttribute('aria-disabled', String(z <= 1.05));
    el['zoom-controls'].classList.toggle('is-zoomed', Math.abs(z - 1) > 0.05);
    if (!fromUser) return;
    clearTimeout(zoomAnnounceTimer);
    zoomAnnounceTimer = setTimeout(function () { el['zoom-status'].textContent = ex('zoomStatus', { z: label }); }, 350);
    clearTimeout(zoomSaveTimer);
    zoomSaveTimer = setTimeout(function () { settings.kitchenZoom = Math.round(z * 100) / 100; saveSettings(); }, 400);
    lastQuestKey = '';
    updateQuest(false);
  }

  /* ------------------------------------------------------------ quest card & pointers */
  function updateQuest(force) {
    if (!data || !isKitchenVisible()) return;
    var next = getNextItem();
    var playing = !overlaysOpen();
    var f = getFranchise();
    if (!next || !playing) {
      el['quest-card'].hidden = true;
      el['edge-left'].hidden = true;
      el['edge-right'].hidden = true;
      lastQuestKey = '';
      return;
    }
    var idx = f.items.indexOf(next);
    var delta = window.KitchenScene.yawDeltaTo ? window.KitchenScene.yawDeltaTo(next.pos.u) : 0;
    var pDelta = window.KitchenScene.pitchDeltaTo ? window.KitchenScene.pitchDeltaTo(next.pos.v) : 0;
    var half = window.KitchenScene.viewHalfAngles ? window.KitchenScene.viewHalfAngles() : { h: 45, v: 34 };
    var yawLimit = Math.min(28, half.h * 0.85);
    var dirState = Math.abs(delta) >= yawLimit ? (delta > 0 ? 'left' : 'right')
      : (Math.abs(pDelta) > half.v * 0.72 ? (pDelta > 0 ? 'up' : 'down') : 'in');
    var key = next.id + '|' + dirState + '|' + settings.lang + '|' + playing + '|' + settings.allergies.join(',');
    if (key === lastQuestKey && !force) return;
    lastQuestKey = key;

    var name = itemLabel(next);
    el['quest-card'].hidden = false;
    el['quest-icon'].src = next.iconSvg || 'assets/images/items/bowl.svg';
    el['quest-step'].textContent = ui('stepActionTitle', { n: idx + 1, total: f.items.length });
    el['quest-title'].textContent = ui('questFind', { item: name });
    el['quest-adult'].hidden = !next.adultCheck;
    el['quest-card'].setAttribute('data-dir', dirState);
    el['quest-dir'].textContent = dirState === 'in' ? ui('questInView')
      : dirState === 'left' ? '⬅ ' + ui('questTurnLeft')
      : dirState === 'right' ? ui('questTurnRight') + ' ➡'
      : dirState === 'up' ? '⬆ ' + ex('questLookUp') : '⬇ ' + ex('questLookDown');
    el['quest-show'].hidden = dirState === 'in';

    var showEdges = dirState === 'left' || dirState === 'right';
    el['edge-left'].hidden = !(showEdges && dirState === 'left');
    el['edge-right'].hidden = !(showEdges && dirState === 'right');
    el['edge-left-icon'].src = el['edge-right-icon'].src = next.iconSvg || 'assets/images/items/bowl.svg';
    var edgeLabel = ui('questShowMe') + ': ' + name + ' (' + (dirState === 'left' ? ui('questTurnLeft') : ui('questTurnRight')) + ')';
    el['edge-left'].setAttribute('aria-label', edgeLabel);
    el['edge-right'].setAttribute('aria-label', edgeLabel);
  }

  function showMeNext() {
    var next = getNextItem();
    if (!next) return;
    window.KitchenScene.markInteracted();
    hintedItemId = next.id;
    window.KitchenScene.lookAtUV(next.pos.u, next.pos.v, false);
    renderHotspots();
  }

  /* ------------------------------------------------------------ helper */
  function updateHelperCollapseUI() {
    var helperName = tr(getFranchise().helper.name);
    el['helper-bubble'].hidden = helperCollapsed;
    el['btn-expand-helper'].hidden = !helperCollapsed;
    el['collapse-helper-label'].textContent = ui('btnHideHelper');
    el['expand-helper-label'].textContent = ui('btnShowHelper', { helper: helperName });
    el['btn-collapse-helper'].setAttribute('aria-expanded', String(!helperCollapsed));
    el['helper-portrait-toggle'].setAttribute('aria-expanded', String(!helperCollapsed));
    el['helper-portrait-toggle'].setAttribute('aria-label', helperCollapsed ? ui('btnShowHelper', { helper: helperName }) : ui('btnHideHelper') + ' ' + helperName);
  }
  function updateHelper(autoSpeak) {
    var f = getFranchise();
    var nextItem = getNextItem();
    var message = '';
    if (helperCustomMsg) message = helperCustomMsg;
    else if (!nextItem) { helperState = 'happy'; message = tr(f.helper.completeMessage); }
    else if (collected.length === 0) { helperState = 'neutral'; message = tr(f.helper.introMessage); }
    else { helperState = 'happy'; message = tr(nextItem.helperPrompt); }
    el['helper-avatar'].src = f.helper.avatars[helperState] || f.helper.avatars.neutral;
    el['helper-avatar'].alt = tr(f.helper.name);
    el['helper-portrait-toggle'].setAttribute('data-helper-mood', helperState);
    el['helper-mood-badge'].textContent = helperState === 'happy' ? '🎉' : (helperState === 'thinking' ? '💡' : '✨');
    if (el['helper-message'].textContent !== message) {
      el['helper-message'].textContent = message;
      el['helper-bubble'].classList.remove('is-new'); void el['helper-bubble'].offsetWidth; el['helper-bubble'].classList.add('is-new');
    }
    if (autoSpeak && settings.readAloudDefault !== false && isKitchenVisible() && el['overlay-intro'].hidden) speakText(message, settings.franchise);
  }

  function showToast(text) {
    el['gentle-toast-text'].textContent = text;
    el['gentle-toast'].hidden = false;
    el['gentle-toast'].classList.remove('is-in'); void el['gentle-toast'].offsetWidth; el['gentle-toast'].classList.add('is-in');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el['gentle-toast'].hidden = true; }, 4200);
  }

  function spawnSparkles(targetBtn) {
    if (settings.reducedMotion || !targetBtn) return;
    var sr = el['kitchen-stage'].getBoundingClientRect();
    var rr = targetBtn.getBoundingClientRect();
    if (!rr.width) return;
    var cx = rr.left + rr.width / 2 - sr.left;
    var cy = rr.top + rr.height / 2 - sr.top;
    ['✨', '⭐', '✦', '🌟', '✨', '💫'].forEach(function (sym, i) {
      var a = (Math.PI * 2 * i) / 6;
      var d = 48 + (i % 2) * 18;
      var dot = document.createElement('span');
      dot.className = 'sparkle-dot';
      dot.textContent = sym;
      dot.style.left = cx + 'px'; dot.style.top = cy + 'px';
      dot.style.setProperty('--dx', Math.round(Math.cos(a) * d) + 'px');
      dot.style.setProperty('--dy', Math.round(Math.sin(a) * d) + 'px');
      el['sparkle-layer'].appendChild(dot);
      setTimeout(function () { dot.remove(); }, 760);
    });
  }

  // A little "fly to tray" animation so you can see where the item went
  function flyToTray(item, fromBtn) {
    if (settings.reducedMotion) return;
    var f = getFranchise();
    var idx = f.items.indexOf(item);
    var slot = el['ingredient-tray'].children[idx];
    var sr = el['kitchen-stage'].getBoundingClientRect();
    var to = slot ? slot.getBoundingClientRect() : null;
    if (!to) return;
    var from = fromBtn && fromBtn.getBoundingClientRect().width ? fromBtn.getBoundingClientRect() : { left: sr.left + sr.width / 2, top: sr.top + sr.height / 2, width: 0, height: 0 };
    var img = document.createElement('img');
    img.src = item.iconSvg || 'assets/images/items/bowl.svg';
    img.alt = '';
    img.className = 'fly-item';
    img.style.left = (from.left + from.width / 2 - sr.left) + 'px';
    img.style.top = (from.top + from.height / 2 - sr.top) + 'px';
    img.style.setProperty('--fx', (to.left + to.width / 2 - (from.left + from.width / 2)) + 'px');
    img.style.setProperty('--fy', (to.top + to.height / 2 - (from.top + from.height / 2)) + 'px');
    el['sparkle-layer'].appendChild(img);
    setTimeout(function () { img.remove(); }, 760);
  }

  /* ------------------------------------------------------------ step action (mini-games) */
  function openStepAction(item, btnEl) {
    var f = getFranchise();
    var idx = f.items.indexOf(item);
    activeActionItem = item;
    activeActionBtn = btnEl;
    activeGameDone = false;
    if (activeGame) { activeGame.destroy(); activeGame = null; }

    var sw = getSwap(item);
    var stepLabel = ui('stepActionTitle', { n: idx + 1, total: f.items.length });
    var hasGame = !!(item.miniGame && window.MiniGames && window.MiniGames.has(item.miniGame));

    el['step-action-heading'].textContent = tr(item.actionTitle) || tr(item.name);
    el['step-action-pill'].textContent = stepLabel;
    el['step-action-eyebrow'].textContent = stepLabel;
    el['step-action-eyebrow'].hidden = !hasGame;
    el['step-action-media'].hidden = hasGame;
    el['step-action-game'].hidden = !hasGame;
    el['step-action-desc'].hidden = hasGame;
    el['step-action-progress-fill'].parentNode.hidden = hasGame;
    el['overlay-step-action'].querySelector('.step-action-card').classList.toggle('has-game', hasGame);

    if (sw) {
      el['step-action-swap'].hidden = false;
      el['step-action-swap-text'].textContent = ui('stepActionSwapBadge') + ' ' + sw.text;
    } else el['step-action-swap'].hidden = true;
    el['step-action-adult'].hidden = !item.adultCheck;
    el['step-action-adult-text'].textContent = ui('adultBanner');
    el['btn-step-action-back'].textContent = ui('stepActionBack');

    var helperName = tr(f.helper.name);
    if (el['step-action-char-avatar']) {
      el['step-action-char-avatar'].src = f.helper.avatars.neutral || f.helper.avatars.happy;
      el['step-action-char-avatar'].alt = helperName;
    }
    if (el['step-action-char-label']) {
      el['step-action-char-label'].textContent = ex('helperSays', { helper: helperName });
    }

    var doBtn = el['btn-step-action-do'];
    doBtn.disabled = false;
    if (hasGame) {
      doBtn.textContent = ui('mgDoForMe');
      doBtn.className = 'ui-btn ui-btn-secondary';
      el['overlay-step-action'].hidden = false;
      activeGame = window.MiniGames.mount(item.miniGame, el['step-action-game'], {
        lang: settings.lang,
        swapped: !!sw,
        itemName: itemLabel(item),
        image: item.actionImage,
        reducedMotion: !!settings.reducedMotion,
        onSpeak: function (msg) {
          if (settings.readAloudDefault !== false) speakText(msg, settings.franchise);
        },
        onComplete: function () {
          activeGameDone = true;
          doBtn.disabled = false;
          doBtn.className = 'ui-btn ui-btn-primary mg-ready';
          doBtn.innerHTML = '<span aria-hidden="true">🧺</span> ' + ui('mgAddToTray');
          setTimeout(function () { doBtn.focus(); }, settings.reducedMotion ? 0 : 450);
        }
      });
      var first = el['step-action-game'].querySelector('.mg-controls button:not([hidden]), .mg-gate button');
      (first || doBtn).focus();
    } else {
      el['step-action-img'].src = item.actionImage || f.dish.originImage || f.dish.image;
      el['step-action-img'].alt = tr(item.actionTitle) || tr(item.name);
      el['step-action-desc'].textContent = tr(item.helperPrompt) || tr(item.tip);
      el['step-action-progress-fill'].style.width = '0%';
      doBtn.className = 'ui-btn ui-btn-primary';
      doBtn.textContent = tr(item.actionBtn) || ui('stepActionDefaultBtn');
      el['overlay-step-action'].hidden = false;
      doBtn.focus();
      if (settings.readAloudDefault !== false) {
        speakText(tr(item.helperPrompt) || tr(item.tip), settings.franchise, item.id + '-prompt');
      }
    }
    updateQuest(true);
  }

  function closeStepAction() {
    stopSpeech();
    if (activeGame) { activeGame.destroy(); activeGame = null; }
    el['overlay-step-action'].hidden = true;
    var back = activeActionBtn;
    activeActionItem = null; activeActionBtn = null;
    updateQuest(true);
    if (back && document.body.contains(back)) back.focus();
    else el['kitchen-stage'].focus();
  }

  function completeActiveStepAction() {
    if (!activeActionItem) return;
    // Mini-game not finished yet: "Do it for me" plays it out automatically
    if (activeGame && !activeGameDone) {
      el['btn-step-action-do'].disabled = true;
      activeGame.autoComplete();
      return;
    }
    var item = activeActionItem;
    var btnEl = activeActionBtn;
    el['btn-step-action-do'].disabled = true;
    el['step-action-progress-fill'].style.width = '100%';
    var finish = function () {
      if (activeGame) { activeGame.destroy(); activeGame = null; }
      el['overlay-step-action'].hidden = true;
      activeActionItem = null; activeActionBtn = null;
      if (collected.indexOf(item.id) === -1) collected.push(item.id);
      hintedItemId = null;
      spawnSparkles(btnEl);
      showToast('✓ ' + ui('collectedMessage', { item: itemLabel(item) }));
      helperState = 'happy';
      helperCustomMsg = tr(item.helperDone);
      renderHotspots(); renderTray(); updateHelper(true);
      flyToTray(item, btnEl);
      updateQuest(true);
      if (!getNextItem()) {
        setTimeout(showComplete, settings.reducedMotion ? 50 : 700);
      } else {
        el['kitchen-stage'].focus();
      }
    };
    if (settings.reducedMotion) finish(); else setTimeout(finish, 260);
  }

  function showComplete() {
    el['overlay-complete'].hidden = false;
    el['quest-card'].hidden = true;
    el['edge-left'].hidden = el['edge-right'].hidden = true;
    launchConfetti();
    el['btn-cook-again'].focus();
    var f = getFranchise();
    if (settings.readAloudDefault !== false) {
      speakText(tr(f.helper.completeMessage), settings.franchise, 'complete');
    }
  }

  function launchConfetti() {
    var box = el['confetti'];
    box.innerHTML = '';
    if (settings.reducedMotion) return;
    var colors = ['#f2c04c', '#e63956', '#3d9be9', '#4caf7a', '#b06ad6', '#ff8a00'];
    for (var i = 0; i < 36; i++) {
      var s = document.createElement('span');
      s.style.left = (Math.random() * 100) + '%';
      s.style.background = colors[i % colors.length];
      s.style.setProperty('--d', (900 + Math.random() * 1300) + 'ms');
      s.style.setProperty('--delay', (Math.random() * 400) + 'ms');
      s.style.setProperty('--spin', (Math.random() * 720 - 360) + 'deg');
      s.style.setProperty('--drift', (Math.random() * 120 - 60) + 'px');
      box.appendChild(s);
    }
    setTimeout(function () { box.innerHTML = ''; }, 2900);
  }

  function handleHotspotClick(item, btnEl) {
    window.KitchenScene.markInteracted();
    if (collected.indexOf(item.id) >= 0) return;
    var nextItem = getNextItem();
    if (!nextItem) return;
    if (item.id !== nextItem.id) {
      // Explain *why* it's not this one, and point to the right one
      var f = getFranchise();
      var msg = ui('wrongOrderSmart', { clicked: itemLabel(item), n: f.items.indexOf(item) + 1, item: itemLabel(nextItem) });
      helperState = 'thinking'; helperCustomMsg = msg;
      updateHelper(true); showToast(msg);
      el['quest-card'].classList.remove('is-nudged'); void el['quest-card'].offsetWidth; el['quest-card'].classList.add('is-nudged');
      return;
    }
    openStepAction(item, btnEl);
  }

  function triggerHint() {
    var nextItem = getNextItem();
    if (!nextItem) return;
    showMeNext();
    var msg = ui('hintMessage', { item: itemLabel(nextItem) });
    helperState = 'thinking'; helperCustomMsg = msg;
    helperCollapsed = false; updateHelperCollapseUI();
    updateHelper(true); showToast(msg);
  }

  /* ------------------------------------------------------------ character voices & speech */
  var CHAR_VOICES = {
    disney: {
      pitch: 1.12,
      rate: 0.96,
      hints: {
        en: ['aria', 'jenny', 'samantha', 'victoria', 'ava', 'zira', 'google us english', 'female'],
        fr: ['denise', 'amélie', 'amelie', 'hortense', 'celine', 'audrey', 'female'],
        ar: ['zariyah', 'salma', 'mariam', 'laila', 'female']
      }
    },
    ghibli: {
      pitch: 1.00,
      rate: 0.88,
      hints: {
        en: ['sonia', 'libby', 'hazel', 'karen', 'moira', 'serena', 'google uk english female', 'emma', 'female'],
        fr: ['celeste', 'eloise', 'julie', 'marie', 'brigitte', 'hortense', 'female'],
        ar: ['salma', 'rana', 'amina', 'laila', 'zariyah', 'female']
      }
    },
    cartoon: {
      pitch: 0.70,
      rate: 0.82,
      hints: {
        en: ['guy', 'christopher', 'eric', 'david', 'daniel', 'mark', 'alex', 'george', 'ryan', 'google uk english male', 'male'],
        fr: ['henri', 'paul', 'thomas', 'remy', 'claude', 'alain', 'male'],
        ar: ['hamed', 'shakir', 'naayf', 'majed', 'tarik', 'male']
      }
    }
  };
  var cachedVoices = [];
  function refreshVoices() {
    if (!('speechSynthesis' in window)) return;
    try { cachedVoices = window.speechSynthesis.getVoices() || []; } catch (e) {}
  }
  if ('speechSynthesis' in window) {
    refreshVoices();
    try {
      if (window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
      else window.speechSynthesis.onvoiceschanged = refreshVoices;
    } catch (e) {}
  }
  function pickCharacterVoice(world, loc) {
    if (!cachedVoices.length) refreshVoices();
    var profile = CHAR_VOICES[world] || CHAR_VOICES.disney;
    var candidates = cachedVoices.filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(loc) === 0; });
    if (!candidates.length) return null;
    var hints = (profile.hints && profile.hints[loc]) || [];
    var scored = candidates.map(function (v, idx) {
      var name = (v.name || '').toLowerCase();
      var score = 0;
      for (var i = 0; i < hints.length; i++) {
        if (name.indexOf(hints[i]) >= 0) { score += 100 - i * 4; break; }
      }
      if (/natural|online|neural|premium/.test(name)) score += 12;
      if (world === 'cartoon' && /female|zira|hazel|aria|jenny|sonia|denise|hortense|zariyah|salma/.test(name)) score -= 60;
      if (world !== 'cartoon' && /\bmale\b|david|mark|guy|daniel|george|henri|paul|thomas|hamed|shakir/.test(name)) score -= 40;
      return { v: v, score: score, idx: idx };
    });
    scored.sort(function (a, b) { return b.score - a.score || a.idx - b.idx; });
    // If Tiana and Sophie tie on the same top voice and >=2 voices exist, give Sophie the second best
    if (world === 'ghibli' && scored.length >= 2 && scored[0].score === scored[1].score) return scored[1].v;
    return scored[0].v;
  }
  function syncSpeakingVisuals() {
    document.documentElement.setAttribute('data-speaking', String(isSpeaking));
    ['helper-portrait-toggle', 'step-action-char-avatar', 'complete-helper-img'].forEach(function (id) {
      if (el[id]) el[id].classList.toggle('is-speaking', isSpeaking);
    });
    var compBtn = document.getElementById('companion-avatar-btn');
    if (compBtn) compBtn.classList.toggle('is-speaking', isSpeaking);
  }
  function normalizeVoiceKey(text) {
    return String(text || '').replace(/\s+/g, ' ').trim();
  }
  function findVoiceClip(text, world, loc, clipId) {
    var clips = window.VOICE_CLIPS;
    if (!clips) return null;
    if (clipId) {
      var direct = 'assets/audio/' + world + '/' + loc + '/' + clipId + '.mp3';
      var vals = Object.values(clips);
      if (vals.indexOf(direct) >= 0) return direct;
    }
    var key = world + '|' + loc + '|' + normalizeVoiceKey(text);
    return clips[key] || null;
  }
  function speakWithWebSpeech(text, targetWorld, loc) {
    if (!('speechSynthesis' in window)) { showToast(ui('noSpeechSupport')); return; }
    var profile = CHAR_VOICES[targetWorld] || CHAR_VOICES.disney;
    var utter = new SpeechSynthesisUtterance(text);
    utter.lang = loc === 'ar' ? 'ar-SA' : (loc === 'fr' ? 'fr-FR' : 'en-US');
    utter.rate = profile.rate;
    utter.pitch = profile.pitch;
    try {
      var m = pickCharacterVoice(targetWorld, loc);
      if (m) utter.voice = m;
    } catch (e) {}
    utter.onstart = function () { isSpeaking = true; syncSpeakingVisuals(); updateReadButtonUI(); };
    utter.onend = function () { isSpeaking = false; syncSpeakingVisuals(); updateReadButtonUI(); };
    utter.onerror = function () { isSpeaking = false; syncSpeakingVisuals(); updateReadButtonUI(); };
    isSpeaking = true; syncSpeakingVisuals(); updateReadButtonUI();
    window.speechSynthesis.speak(utter);
  }
  function stopSpeech() {
    if (currentAudio) {
      try { currentAudio.pause(); currentAudio.currentTime = 0; } catch (e) {}
      currentAudio = null;
    }
    if ('speechSynthesis' in window) try { window.speechSynthesis.cancel(); } catch (e) {}
    isSpeaking = false;
    syncSpeakingVisuals();
    updateReadButtonUI();
  }
  function updateReadButtonUI() {
    var helperName = data && data.franchises ? tr(getFranchise().helper.name) : '';
    var voiceOn = settings.readAloudDefault !== false;
    el['btn-read-aloud'].setAttribute('aria-pressed', String(isSpeaking));
    el['read-label'].textContent = isSpeaking ? ui('btnStopReading') : ui('btnReadAloud');
    el['read-icon'].textContent = isSpeaking ? '⏹' : '🔊';
    el['reading-status'].hidden = !isSpeaking;
    el['intro-read-toggle'].setAttribute('aria-pressed', String(voiceOn));
    el['intro-read-label'].textContent = voiceOn ? ex('voiceOn', { helper: helperName }) : ex('voiceOff', { helper: helperName });
    if (el['btn-voice-toggle']) {
      el['btn-voice-toggle'].setAttribute('aria-pressed', String(voiceOn));
      el['btn-voice-toggle'].setAttribute('aria-label', voiceOn ? ex('voiceOn', { helper: helperName }) : ex('voiceOff', { helper: helperName }));
      el['btn-voice-icon'].textContent = voiceOn ? '🔊' : '🔇';
      el['btn-voice-label'].textContent = voiceOn ? ex('voiceShortOn', { helper: helperName }) : ex('voiceShortOff');
    }
    if (el['btn-step-action-listen']) {
      el['btn-step-action-listen'].setAttribute('aria-pressed', String(isSpeaking));
      el['step-action-listen-icon'].textContent = isSpeaking ? '⏹' : '🔊';
      el['step-action-listen-label'].textContent = isSpeaking ? ex('stopBtn') : ex('listenBtn');
    }
    if (el['btn-complete-listen']) {
      el['btn-complete-listen'].setAttribute('aria-label', isSpeaking ? ex('stopBtn') : ex('listenToHelper', { helper: helperName }));
      el['btn-complete-listen'].setAttribute('aria-pressed', String(isSpeaking));
      el['btn-complete-listen'].textContent = isSpeaking ? '⏹' : '🔊';
    }
  }
  function speakText(text, world, clipId) {
    if (!text) return;
    stopSpeech();
    var targetWorld = CHAR_VOICES[world] ? world : settings.franchise;
    var loc = settings.lang === 'ar' ? 'ar' : (settings.lang === 'fr' ? 'fr' : 'en');
    var clipUrl = findVoiceClip(text, targetWorld, loc, clipId);
    if (clipUrl) {
      var audio = new Audio(clipUrl);
      currentAudio = audio;
      isSpeaking = true; syncSpeakingVisuals(); updateReadButtonUI();
      audio.onended = function () {
        if (currentAudio !== audio) return;
        currentAudio = null; isSpeaking = false; syncSpeakingVisuals(); updateReadButtonUI();
      };
      audio.onerror = function () {
        if (currentAudio !== audio) return;
        currentAudio = null; isSpeaking = false; syncSpeakingVisuals(); updateReadButtonUI();
        speakWithWebSpeech(text, targetWorld, loc);
      };
      try {
        var playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(function (err) {
            if (currentAudio !== audio) return;
            currentAudio = null; isSpeaking = false; syncSpeakingVisuals(); updateReadButtonUI();
            if (!(err && err.name === 'NotAllowedError')) {
              speakWithWebSpeech(text, targetWorld, loc);
            }
          });
        }
      } catch (e) {
        currentAudio = null;
        speakWithWebSpeech(text, targetWorld, loc);
      }
      return;
    }
    speakWithWebSpeech(text, targetWorld, loc);
  }

  /* ------------------------------------------------------------ dialogs */
  function closeMenuPopover() {
    el['settings-popover'].hidden = true;
    el['settings-menu-btn'].setAttribute('aria-expanded', 'false');
  }
  function closeAllDialogs() {
    stopSpeech();
    closeMenuPopover();
    ['modal-help', 'modal-site', 'drawer-allergies', 'drawer-a11y'].forEach(function (id) { el[id].hidden = true; });
    el['drawer-backdrop'].hidden = true;
    el['btn-allergies'].setAttribute('aria-expanded', 'false');
    el['btn-a11y'].setAttribute('aria-expanded', 'false');
    if (lastFocused && typeof lastFocused.focus === 'function' && document.body.contains(lastFocused)) { lastFocused.focus(); }
    lastFocused = null;
  }
  function openDialog(id, trigger) {
    closeAllDialogs();
    lastFocused = trigger || document.activeElement;
    if (id === 'modal-help') {
      var next = getNextItem();
      el['help-step-tip'].textContent = next ? tr(next.tip) : tr(getFranchise().helper.completeMessage);
    }
    el[id].hidden = false;
    if (id === 'drawer-allergies' || id === 'drawer-a11y') {
      el['drawer-backdrop'].hidden = false;
      if (trigger) trigger.setAttribute('aria-expanded', 'true');
    }
    var cb = el[id].querySelector('.close-btn');
    if (cb) cb.focus();
  }

  // Keep Tab inside whichever dialog / overlay is on top
  function topmostTrap() {
    var order = ['modal-site', 'modal-help', 'drawer-allergies', 'drawer-a11y'];
    for (var i = 0; i < order.length; i++) if (!el[order[i]].hidden) return el[order[i]];
    if (isKitchenVisible()) {
      if (!el['overlay-step-action'].hidden) return el['overlay-step-action'];
      if (!el['overlay-complete'].hidden) return el['overlay-complete'];
      if (!el['overlay-intro'].hidden) return el['overlay-intro'];
    }
    return null;
  }
  function trapTab(e) {
    var box = topmostTrap();
    if (!box) return;
    var f = Array.prototype.filter.call(
      box.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'),
      function (n) { return n.offsetParent !== null && !n.closest('[hidden]'); }
    );
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (!box.contains(document.activeElement)) { e.preventDefault(); first.focus(); return; }
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ------------------------------------------------------------ site toast */
  function showSiteToast(text, actions) {
    var t = el['site-toast'];
    el['site-toast-text'].textContent = text;
    var box = el['site-toast-actions'];
    box.innerHTML = '';
    (actions || []).forEach(function (a) {
      var n;
      if (a.href) { n = document.createElement('a'); n.href = a.href; }
      else { n = document.createElement('button'); n.type = 'button'; }
      n.className = 'site-toast-btn';
      n.textContent = a.label;
      n.addEventListener('click', function () { hideSiteToast(); if (a.onClick) a.onClick(); });
      box.appendChild(n);
    });
    t.hidden = false;
    t.classList.remove('is-in'); void t.offsetWidth; t.classList.add('is-in');
    if (siteToastTimer) clearTimeout(siteToastTimer);
    siteToastTimer = setTimeout(hideSiteToast, 6000);
  }
  function hideSiteToast() { el['site-toast'].hidden = true; }

  /* ------------------------------------------------------------ worlds */
  function loadFranchise(id, showIntroOverlay) {
    stopSpeech();
    settings.franchise = id;
    collected = []; hintedItemId = null; helperState = 'neutral'; helperCustomMsg = null;
    if (activeGame) { activeGame.destroy(); activeGame = null; }
    el['gentle-toast'].hidden = true; el['overlay-complete'].hidden = true; el['overlay-step-action'].hidden = true;
    activeActionItem = null; activeActionBtn = null;
    el['drag-hint'].classList.remove('is-hidden');
    saveSettings(); applySettingsToDOM(); renderText(); renderFranchiseMeta();
    var f = getFranchise();
    window.KitchenScene.setPanorama(f.panorama);
    window.KitchenScene.setView(f.initialView.yaw, f.initialView.pitch, true);
    renderHotspots(); renderTray(); updateHelper(false);
    el['overlay-intro'].hidden = !showIntroOverlay;
    lastQuestKey = '';
    updateQuest(true);
    if (showIntroOverlay) setTimeout(function () { el['btn-start'].focus(); }, 30);
    requestAnimationFrame(function () { window.KitchenScene.refreshSize(); });
    setTimeout(function () { window.KitchenScene.refreshSize(); }, 80);
  }

  function clearBleedTimers() { bleedTimers.forEach(clearTimeout); bleedTimers = []; }

  // Picking a world: its painting bleeds out from where you clicked,
  // fills the screen, then settles in behind the page as the background.
  function switchWorldWithWipe(targetWorld, opts) {
    opts = opts || {};
    if (WORLD_IDS.indexOf(targetWorld) === -1) return;

    function commitWorldChange() {
      settings.franchise = targetWorld;
      saveSettings();
      applySettingsToDOM();
      renderFloatingFoods();
      renderText();
      renderFranchiseMeta();
      if (opts.navigateHash) {
        var desiredHash = '#' + opts.navigateHash.replace(/^#/, '');
        if (window.location.hash !== desiredHash) {
          suppressRouteSync = true;
          window.location.hash = opts.navigateHash.replace(/^#/, '');
          setTimeout(function () { suppressRouteSync = false; }, 0);
        }
        applyRoute(true);
      } else {
        var route = parseRoute();
        if (route.page === 'kitchen') loadFranchise(targetWorld, opts.showIntro !== false);
        else {
          refreshCurrentSitePage();
          el['site-view'].classList.remove('world-just-entered');
          void el['site-view'].offsetWidth;
          el['site-view'].classList.add('world-just-entered');
          bleedTimers.push(setTimeout(function () { el['site-view'].classList.remove('world-just-entered'); }, 700));
        }
      }
      var info = window.OnceSite && window.OnceSite.WORLD_INFO[targetWorld];
      if (info) el['route-announcer'].textContent = ex('entering', { world: tr(info.name) });
    }

    if (settings.reducedMotion || settings.contrast || opts.instant || (targetWorld === settings.franchise && !opts.forceWipe)) {
      commitWorldChange();
      return;
    }

    clearBleedTimers();
    var info = window.OnceSite.WORLD_INFO[targetWorld];
    var bleed = el['world-bleed'];
    var x = (typeof opts.originX === 'number' && opts.originX > 0) ? opts.originX : window.innerWidth / 2;
    var y = (typeof opts.originY === 'number' && opts.originY > 0) ? opts.originY : window.innerHeight / 2;
    bleed.style.setProperty('--bx', Math.round(x) + 'px');
    bleed.style.setProperty('--by', Math.round(y) + 'px');
    el['world-bleed-paint'].style.backgroundImage = 'url("' + info.worldPhoto + '")';
    el['world-bleed-label'].innerHTML =
      '<img src="' + info.portrait + '" alt="" style="object-position:' + info.portraitPos + '" />' +
      '<span></span>';
    el['world-bleed-label'].querySelector('span').textContent = ex('entering', { world: tr(info.name) });
    bleed.className = 'world-bleed bleed-' + targetWorld;
    bleed.hidden = false;
    void bleed.offsetWidth;
    bleed.classList.add('is-bleeding');

    bleedTimers.push(setTimeout(function () {
      commitWorldChange();
      bleed.classList.add('is-settling');
    }, 820));
    bleedTimers.push(setTimeout(function () {
      bleed.hidden = true;
      bleed.className = 'world-bleed';
    }, 1500));
  }

  function siteContext() {
    if (!Array.isArray(settings.favorites)) settings.favorites = [];
    return {
      lang: settings.lang,
      world: settings.franchise,
      allergies: settings.allergies,
      favorites: settings.favorites,
      reducedMotion: !!settings.reducedMotion,
      readAloudDefault: settings.readAloudDefault !== false,
      catalog: catalog,
      switchWorld: switchWorldWithWipe,
      speakText: speakText,
      stopSpeech: stopSpeech,
      toggleFavorite: function (recipeId) {
        var idx = settings.favorites.indexOf(recipeId);
        var recipe = catalog.find(function (r) { return r.id === recipeId; });
        var title = recipe ? (recipe.title[settings.lang] || recipe.title.en) : '';
        if (idx >= 0) {
          settings.favorites.splice(idx, 1);
          saveSettings(); updateSavedBadge(false);
          if (parseRoute().page === 'saved') refreshCurrentSitePage();
          showSiteToast(ex('removedToast') + (title ? ' · ' + title : ''), [{
            label: ex('undo'),
            onClick: function () {
              if (settings.favorites.indexOf(recipeId) === -1) settings.favorites.splice(Math.min(idx, settings.favorites.length), 0, recipeId);
              saveSettings(); updateSavedBadge(true); refreshCurrentSitePage();
            }
          }]);
          return false;
        }
        settings.favorites.push(recipeId);
        saveSettings(); updateSavedBadge(true);
        showSiteToast('♥ ' + ex('savedToast') + (title ? ' · ' + title : ''), parseRoute().page === 'saved' ? [] : [{ label: ex('viewSaved'), href: '#saved' }]);
        return true;
      },
      openAllergies: function () { openDialog('drawer-allergies', el['settings-menu-btn']); },
      openSiteModal: function (title, html) {
        el['site-modal-title'].textContent = title;
        el['site-modal-body'].innerHTML = html;
        openDialog('modal-site');
      },
      closeSiteModal: closeAllDialogs
    };
  }
  function refreshCurrentSitePage() {
    var route = parseRoute();
    if (route.page !== 'kitchen') {
      window.OnceSite.render(el['site-view'], route, siteContext());
      attachInteractiveTilt(el['site-view']);
      attachReveal(el['site-view']);
    }
  }

  function announceAndFocusPage(page) {
    if (!firstRouteDone) { firstRouteDone = true; return; }
    el['route-announcer'].textContent = ex('pageLoaded', { page: ex(page) });
    var h = document.getElementById('page-heading') || document.getElementById('home-heading');
    if (page === 'kitchen') h = el['kitchen-stage'];
    if (h) { try { h.focus({ preventScroll: true }); } catch (e) { h.focus(); } }
  }

  function applyRoute(fromWipe) {
    if (suppressRouteSync && !fromWipe) return;
    var route = parseRoute();
    var activeNav = route.page === 'recipe' ? 'recipes' : route.page;
    document.body.classList.toggle('is-kitchen-route', route.page === 'kitchen');
    document.querySelectorAll('.site-nav-link, .tab-link').forEach(function (a) {
      var active = a.getAttribute('data-route') === activeNav;
      a.classList.toggle('is-active', active);
      if (active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    if (route.page === 'recipes' && WORLD_IDS.indexOf(route.part) >= 0 && route.part !== settings.franchise) {
      settings.franchise = route.part;
      saveSettings(); applySettingsToDOM(); renderFloatingFoods(); renderText();
    } else if (route.page === 'recipe') {
      var rw = worldOfCatalogRecipe(catalog.find(function (r) { return r.id === route.part; }));
      if (rw && rw !== settings.franchise) {
        settings.franchise = rw;
        saveSettings(); applySettingsToDOM(); renderFloatingFoods(); renderText();
      }
    }
    updateDocumentTitle(route.page);
    hideSiteToast();

    if (route.page === 'kitchen') {
      el['site-view'].hidden = true;
      el['kitchen-view'].hidden = false;
      var targetWorld = WORLD_IDS.indexOf(route.part) >= 0 ? route.part : settings.franchise;
      var skipIntro = false, showCompleteState = false, openMenu = false, openDrawer = '', demoStep = 0, demoAction = false;
      try {
        var p = new URLSearchParams(window.location.search);
        skipIntro = p.get('skipIntro') === '1';
        showCompleteState = p.get('state') === 'complete';
        openMenu = p.get('menu') === 'open';
        openDrawer = p.get('drawer') || '';
        demoStep = parseInt(p.get('demoStep') || '0', 10) || 0;
        demoAction = p.get('demoAction') === '1';
      } catch (e) {}
      loadFranchise(targetWorld, !skipIntro && !showCompleteState && !demoStep && !demoAction);
      renderFloatingFoods();
      requestAnimationFrame(function () { window.KitchenScene.refreshSize(); });
      setTimeout(function () { window.KitchenScene.refreshSize(); }, 80);
      if (demoStep > 1 && demoStep <= 5) {
        var items = getFranchise().items;
        collected = items.slice(0, demoStep - 1).map(function (i) { return i.id; });
        renderHotspots(); renderTray(); updateHelper(false); updateQuest(true);
        if (demoAction && items[demoStep - 1]) openStepAction(items[demoStep - 1], null);
      } else if (demoAction && getNextItem()) {
        openStepAction(getNextItem(), null);
      }
      if (showCompleteState) {
        collected = getFranchise().items.map(function (i) { return i.id; });
        renderHotspots(); renderTray(); updateHelper(false);
        showComplete();
      }
      if (openMenu) { el['settings-popover'].hidden = false; el['settings-menu-btn'].setAttribute('aria-expanded', 'true'); }
      if (openDrawer === 'allergies') openDialog('drawer-allergies', el['settings-menu-btn']);
    } else {
      stopSpeech();
      el['kitchen-view'].hidden = true;
      el['site-view'].hidden = false;
      window.OnceSite.render(el['site-view'], route, siteContext());
      attachInteractiveTilt(el['site-view']);
      attachReveal(el['site-view']);
      if (!settings.reducedMotion) {
        el['site-view'].classList.remove('page-enter');
        void el['site-view'].offsetWidth;
        el['site-view'].classList.add('page-enter');
      }
    }
    window.scrollTo(0, 0);
    announceAndFocusPage(route.page);
  }

  /* ------------------------------------------------------------ events */
  function bindEvents() {
    window.addEventListener('hashchange', function () { applyRoute(false); });

    el['floating-foods'].addEventListener('click', function (e) {
      var btn = e.target.closest('.float-food');
      if (btn) spawnFoodPop(btn);
    });

    el['settings-menu-btn'].addEventListener('click', function (e) {
      e.stopPropagation();
      var open = el['settings-popover'].hidden;
      el['settings-popover'].hidden = !open;
      el['settings-menu-btn'].setAttribute('aria-expanded', String(open));
      if (open) { var f = el['settings-popover'].querySelector('.lang-option.is-active'); if (f) f.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (!el['settings-menu-wrap'].contains(e.target)) closeMenuPopover();
    });

    document.querySelectorAll('.lang-option').forEach(function (btn) {
      btn.addEventListener('click', function () {
        stopSpeech();
        settings.lang = btn.getAttribute('data-lang');
        saveSettings();
        applySettingsToDOM(); renderFloatingFoods(); renderText(); renderAllergenCheckboxes();
        renderFranchiseMeta(); renderHotspots(); renderTray(); updateHelper(false); updateQuest(true);
        refreshCurrentSitePage();
      });
    });

    document.querySelectorAll('.world-pill-btn').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        var fid = btn.getAttribute('data-franchise');
        if (fid === settings.franchise) { loadFranchise(fid, true); return; }
        switchWorldWithWipe(fid, { originX: e.clientX, originY: e.clientY, navigateHash: 'kitchen/' + fid, showIntro: true });
      });
    });

    function toggleHelper() { helperCollapsed = !helperCollapsed; updateHelperCollapseUI(); }
    el['btn-collapse-helper'].addEventListener('click', toggleHelper);
    el['btn-expand-helper'].addEventListener('click', toggleHelper);
    el['helper-portrait-toggle'].addEventListener('click', toggleHelper);

    el['btn-try-kitchen'].addEventListener('click', function () {
      el['kitchen-stage'].scrollIntoView({ behavior: settings.reducedMotion ? 'auto' : 'smooth' });
      el['kitchen-stage'].focus({ preventScroll: true });
    });

    el['btn-allergies'].addEventListener('click', function () { openDialog('drawer-allergies', el['btn-allergies']); });
    el['btn-a11y'].addEventListener('click', function () { openDialog('drawer-a11y', el['btn-a11y']); });
    el['btn-install'].addEventListener('click', installApp);
    el['drawer-backdrop'].addEventListener('click', closeAllDialogs);
    document.querySelectorAll('[data-close]').forEach(function (btn) { btn.addEventListener('click', closeAllDialogs); });
    ['modal-help', 'modal-site'].forEach(function (id) {
      el[id].addEventListener('click', function (e) { if (e.target === el[id]) closeAllDialogs(); });
    });
    function setAllAllergies(on) {
      settings.allergies = on ? data.allergens.map(function (a) { return a.id; }) : [];
      saveSettings(); applySettingsToDOM();
      renderAllergenCheckboxes(); renderHotspots(); renderTray(); updateQuest(true); refreshCurrentSitePage();
      el['allergies-status'].textContent = on ? ex('allOnStatus', { n: data.allergens.length }) : ex('allOffStatus');
    }
    el['btn-select-all-allergies'].addEventListener('click', function () { if (this.getAttribute('aria-disabled') !== 'true') setAllAllergies(true); });
    el['btn-clear-allergies'].addEventListener('click', function () { if (this.getAttribute('aria-disabled') !== 'true') setAllAllergies(false); });
    function setAllA11y(on) {
      A11Y_FLAGS.forEach(function (k) { settings[k] = on; });
      saveSettings(); applySettingsToDOM(); updateReadButtonUI();
      setKitchenZoom(on ? Math.max(2, window.KitchenScene.getZoom()) : 1);
      if (!on) stopSpeech();
      el['a11y-status'].textContent = on ? ex('allOnStatus', { n: A11Y_FLAGS.length }) : ex('allOffStatus');
    }
    el['btn-a11y-all-on'].addEventListener('click', function () { if (this.getAttribute('aria-disabled') !== 'true') setAllA11y(true); });
    el['btn-a11y-all-off'].addEventListener('click', function () { if (this.getAttribute('aria-disabled') !== 'true') setAllA11y(false); });

    document.querySelectorAll('.seg-btn').forEach(function (btn) {
      btn.addEventListener('click', function () { settings.textSize = btn.getAttribute('data-text-size'); saveSettings(); applySettingsToDOM(); });
    });
    el['toggle-dyslexia'].addEventListener('change', function (e) { settings.dyslexia = e.target.checked; saveSettings(); applySettingsToDOM(); });
    el['toggle-contrast'].addEventListener('change', function (e) { settings.contrast = e.target.checked; saveSettings(); applySettingsToDOM(); });
    el['toggle-colorblind'].addEventListener('change', function (e) { settings.colorblind = e.target.checked; saveSettings(); applySettingsToDOM(); });
    el['toggle-reduced-motion'].addEventListener('change', function (e) { settings.reducedMotion = e.target.checked; saveSettings(); applySettingsToDOM(); });
    el['toggle-read-default'].addEventListener('change', function (e) { settings.readAloudDefault = e.target.checked; saveSettings(); updateReadButtonUI(); updateBulkButtons(); });

    el['btn-pan-left'].addEventListener('click', function () { window.KitchenScene.panBy(35, 0); });
    el['btn-pan-right'].addEventListener('click', function () { window.KitchenScene.panBy(-35, 0); });
    el['quest-show'].addEventListener('click', showMeNext);
    el['edge-left'].addEventListener('click', showMeNext);
    el['edge-right'].addEventListener('click', showMeNext);

    document.addEventListener('pointerdown', function () { lastInputWasKeyboard = false; }, true);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Tab' || e.key.indexOf('Arrow') === 0) lastInputWasKeyboard = true;
      if (e.key === 'Tab') { trapTab(e); return; }
      if (e.key === 'Escape') {
        if (!el['settings-popover'].hidden) { closeMenuPopover(); el['settings-menu-btn'].focus(); return; }
        if (topmostTrap() && topmostTrap().classList.contains('modal-backdrop') || !el['drawer-allergies'].hidden || !el['drawer-a11y'].hidden) { closeAllDialogs(); return; }
        if (!el['overlay-step-action'].hidden) { closeStepAction(); return; }
        if (!el['site-toast'].hidden) { hideSiteToast(); return; }
        return;
      }
      if (!isKitchenVisible()) return;
      var tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (overlaysOpen()) return;
      if (!el['modal-help'].hidden || !el['drawer-allergies'].hidden || !el['drawer-a11y'].hidden) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); window.KitchenScene.panBy(24, 0); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); window.KitchenScene.panBy(-24, 0); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); window.KitchenScene.panBy(0, 14); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); window.KitchenScene.panBy(0, -14); }
      else if (e.key === '+' || e.key === '=') { e.preventDefault(); stepZoom(1); }
      else if (e.key === '-' || e.key === '_') { e.preventDefault(); stepZoom(-1); }
      else if (e.key === '0') { e.preventDefault(); setKitchenZoom(1); }
    });

    el['btn-zoom-in'].addEventListener('click', function () { stepZoom(1); });
    el['btn-zoom-out'].addEventListener('click', function () { stepZoom(-1); });
    el['btn-zoom-reset'].addEventListener('click', function () { setKitchenZoom(1); });
    el['toggle-wand'].addEventListener('change', function (e) { settings.wandCursor = e.target.checked; saveSettings(); applySettingsToDOM(); });
    el['toggle-magnify'].addEventListener('change', function (e) {
      settings.kitchenMagnify = e.target.checked;
      saveSettings(); applySettingsToDOM();
      // magnifier on: start at 2× (or keep a bigger zoom); off: back to normal
      setKitchenZoom(settings.kitchenMagnify ? Math.max(2, window.KitchenScene.getZoom()) : 1);
    });

    el['btn-hint'].addEventListener('click', triggerHint);
    el['btn-help'].addEventListener('click', function () { openDialog('modal-help', el['btn-help']); });
    el['help-hint-btn'].addEventListener('click', function () { closeAllDialogs(); triggerHint(); });
    el['btn-read-aloud'].addEventListener('click', function () { if (isSpeaking) stopSpeech(); else speakText(el['helper-message'].textContent, settings.franchise); });
    if (el['btn-voice-toggle']) {
      el['btn-voice-toggle'].addEventListener('click', function () {
        settings.readAloudDefault = !(settings.readAloudDefault !== false);
        saveSettings();
        el['toggle-read-default'].checked = settings.readAloudDefault;
        updateBulkButtons();
        updateReadButtonUI();
        if (settings.readAloudDefault) speakText(el['helper-message'].textContent, settings.franchise);
        else stopSpeech();
      });
    }
    if (el['btn-step-action-listen']) {
      el['btn-step-action-listen'].addEventListener('click', function () {
        if (isSpeaking) { stopSpeech(); return; }
        var mgInstr = !el['step-action-game'].hidden && el['step-action-game'].querySelector('.mg-instruction');
        var msg = mgInstr ? mgInstr.textContent : (el['step-action-heading'].textContent + '. ' + el['step-action-desc'].textContent);
        speakText(msg, settings.franchise);
      });
    }
    if (el['btn-complete-listen']) {
      el['btn-complete-listen'].addEventListener('click', function () {
        if (isSpeaking) { stopSpeech(); return; }
        var f = getFranchise();
        speakText(tr(f.helper.completeMessage), settings.franchise, 'complete');
      });
    }
    el['intro-read-toggle'].addEventListener('click', function () {
      settings.readAloudDefault = !(settings.readAloudDefault !== false);
      saveSettings();
      el['toggle-read-default'].checked = settings.readAloudDefault;
      updateBulkButtons();
      updateReadButtonUI();
      if (settings.readAloudDefault) speakText(el['intro-title'].textContent + '. ' + el['intro-helper'].textContent, settings.franchise);
      else stopSpeech();
    });
    el['btn-start'].addEventListener('click', function () {
      el['overlay-intro'].hidden = true;
      updateHelper(true);
      lastQuestKey = '';
      updateQuest(true);
      el['kitchen-stage'].focus({ preventScroll: true });
    });
    el['btn-step-action-back'].addEventListener('click', closeStepAction);
    el['btn-step-action-do'].addEventListener('click', completeActiveStepAction);
    el['btn-cook-again'].addEventListener('click', function () { loadFranchise(settings.franchise, false); el['kitchen-stage'].focus(); });
    el['btn-see-recipe'].addEventListener('click', function () {
      window.location.hash = 'recipe/' + (getFranchise().dish.recipeId || 'tiana-beignets');
    });
    el['btn-learn-origin'].addEventListener('click', function () {
      el['overlay-complete'].hidden = true;
      el['origin-section'].scrollIntoView({ behavior: settings.reducedMotion ? 'auto' : 'smooth' });
      el['origin-heading'].setAttribute('tabindex', '-1');
      el['origin-heading'].focus({ preventScroll: true });
    });
    el['btn-other-world'].addEventListener('click', function (e) {
      var next = WORLD_IDS[(WORLD_IDS.indexOf(settings.franchise) + 1) % WORLD_IDS.length];
      switchWorldWithWipe(next, { originX: e.clientX, originY: e.clientY, navigateHash: 'kitchen/' + next, showIntro: true });
    });
  }

  function start(loadedKitchenData, loadedCatalog) {
    data = loadedKitchenData;
    catalog = loadedCatalog || [];
    cacheElements();
    loadSettings();
    window.KitchenScene.init({
      onFirstInteract: function () { el['drag-hint'].classList.add('is-hidden'); },
      onViewChange: function () { updateQuest(false); },
      onZoomChange: function (z) { updateZoomUI(z, true); }
    });
    window.KitchenScene.setZoom(settings.kitchenZoom || 1, true);
    bindEvents();
    initAppShell();
    initWandSparkles();
    applySettingsToDOM();
    // Show the backdrop without animating on first paint
    el['world-backdrop'].classList.add('is-ready');
    renderFloatingFoods();
    renderText();
    renderAllergenCheckboxes();
    applyRoute(false);
  }

  function boot() {
    if (window.location.protocol === 'file:') {
      start(window.KITCHEN_DATA_FALLBACK, window.CATALOG_DATA_FALLBACK || []);
      return;
    }
    Promise.all([
      fetch('data/kitchen-data.json').then(function (r) { return r.json(); }).catch(function () { return window.KITCHEN_DATA_FALLBACK; }),
      fetch('data/catalog-data.json').then(function (r) { return r.json(); }).catch(function () { return window.CATALOG_DATA_FALLBACK || []; })
    ]).then(function (res) { start(res[0], res[1]); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
