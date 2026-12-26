/* ============================================================================
   js/site.js — Renders the "Once Upon a Dish" pages with per-world themes:
     #worlds     — Main landing page: dynamic world hero + 3 world portal cards
                   + signature dishes tasting menu + world-wipe switching
     #recipes    — Recipe Book with automatic preference adaptation badges
     #recipe/:id — Recipe Detail with IMMEDIATE persistent preference swaps,
                   personalized banner, "Replaces: ..." notes, and guided Cook
     #about      — About page with layered Wand illustration + helpers
   Also exports renderFloatingFoods() and getWipeMarkup() for app.js.
   ============================================================================ */
(function () {
  'use strict';

  var WORLDS = ['disney', 'ghibli', 'cartoon'];

  var WORLD_INFO = {
    disney: {
      name: { en: 'Disney', fr: 'Disney', ar: 'ديزني' },
      icon: '✦',
      color: '#693b60',
      shape: 'assets/figma/eb4b97d212585c38.svg',
      emblem: 'assets/figma/cbec078357b2c622.svg',
      badge: 'assets/figma/a957f0770af16404.svg',
      eyebrow: {
        en: 'Enchanted Storybook Kitchen',
        fr: 'Cuisine enchantée des contes',
        ar: 'مطبخ الحكايات المسحور'
      },
      heroTitle: {
        en: 'Whip up fairy-tale magic!',
        fr: 'Cuisine la magie des contes !',
        ar: 'اصنع سحر الحكايات في المطبخ!'
      },
      heroCopy: {
        en: 'Join Tiana in candlelit New Orleans and enchanted castles for golden beignets, savory gumbo, and royal treats.',
        fr: 'Rejoins Tiana à La Nouvelle-Orléans et dans les châteaux enchantés pour des beignets dorés et des plats royaux.',
        ar: 'انضم إلى تيانا في نيو أورلينز والقلاع المسحورة لتحضير البينيه الذهبي وأشهى الأطباق الملكية.'
      },
      tagline: { en: 'Storybook magic and sweet treats.', fr: 'Magie des contes et douceurs.', ar: 'سحر الحكايات وأطباق حلوة.' },
      helper: { en: 'Tiana', fr: 'Tiana', ar: 'تيانا' },
      portrait: 'assets/characters/tiana.jpg',
      portraitPos: '50% 18%',
      worldPhoto: 'assets/worlds/disney-world.jpg',
      worldPhotoPos: '50% 42%',
      featuredRecipe: 'tiana-beignets',
      quotes: [
        { en: 'A little powdered sugar makes every beignet feel like a wish come true!', fr: 'Un nuage de sucre glace transforme chaque beignet en rêve !', ar: 'رشة من السكر الناعم تجعل كل بينيه كأنه أمنية تتحقق!' },
        { en: 'Good gumbo takes patience, dancing, and a big wooden spoon.', fr: 'Un bon gumbo demande de la patience et une grande cuillère en bois.', ar: 'الغامبو اللذيذ يحتاج إلى الصبر وملعقة خشبية كبيرة.' },
        { en: 'Always double-check ingredients with a grown-up before you start!', fr: 'Vérifie toujours les ingrédients avec un adulte avant de commencer !', ar: 'تحقّق دائمًا من المكوّنات مع شخص بالغ قبل البدء!' },
        { en: 'Click any floating treat around the page for a tasty sparkle!', fr: 'Clique sur une friandise flottante pour une étincelle gourmande !', ar: 'انقر على أي طعام عائم في الصفحة لمشاهدة بريق لذيذ!' }
      ]
    },
    ghibli: {
      name: { en: 'Ghibli', fr: 'Ghibli', ar: 'جيبلي' },
      icon: '🌿',
      color: '#285141',
      shape: 'assets/figma/d711dcd0b9a84682.svg',
      emblem: 'assets/figma/3690a300f78f086a.svg',
      badge: 'assets/figma/41f96328224a11c6.svg',
      eyebrow: {
        en: 'Hearth, Sky & Meadow',
        fr: 'Foyer, ciel et prairie',
        ar: 'الموقد والسماء والمروج'
      },
      heroTitle: {
        en: 'Cozy dishes full of wonder.',
        fr: 'Des plats douillets pleins de merveilles.',
        ar: 'أطباق دافئة مليئة بالعجائب.'
      },
      heroCopy: {
        en: 'Step into Sophie’s sunlit cottage for sizzling cast-iron breakfasts, steaming storm-day ramen, and comforting rice balls.',
        fr: 'Entre dans le chalet ensoleillé de Sophie pour des œufs au bacon, des ramen fumants et de doux onigiri.',
        ar: 'ادخل كوخ صوفي المشمس لتحضير فطور المقلاة الساخن والرامن الدافئ وكرات الأرز اللذيذة.'
      },
      tagline: { en: 'Cozy kitchens and nature-inspired dishes.', fr: 'Cuisines douillettes et plats inspirés de la nature.', ar: 'مطابخ دافئة وأطباق مستوحاة من الطبيعة.' },
      helper: { en: 'Sophie', fr: 'Sophie', ar: 'صوفي' },
      portrait: 'assets/characters/sophie.jpg',
      portraitPos: '58% 22%',
      worldPhoto: 'assets/worlds/ghibli-world.jpg',
      worldPhotoPos: '50% 54%',
      featuredRecipe: 'howl-breakfast',
      quotes: [
        { en: 'Calcifer loves keeping our cast-iron skillet warm for eggs and toast!', fr: 'Calcifer adore chauffer la poêle pour les œufs et le pain grillé !', ar: 'يحب كالسيفير إبقاء المقلاة دافئة للبيض والخبز المحمّص!' },
        { en: 'Steaming ramen tastes even cozier when a storm rolls by outside.', fr: 'Les ramen fumants sont encore meilleurs quand il pleut dehors.', ar: 'الرامن الدافئ يكون ألذ عندما تهب عاصفة في الخارج.' },
        { en: 'Simple rice balls made with care can brighten a whole adventure.', fr: 'Des onigiri simples faits avec soin illuminent toute une aventure.', ar: 'كرات الأرز البسيطة المصنوعة بحب تُبهج أي مغامرة.' },
        { en: 'Tap a floating dish to see it pop — then cook it with a grown-up!', fr: 'Touche un plat flottant pour le faire éclater !', ar: 'انقر على أي طبق عائم لتفجيره باللمعان!' }
      ]
    },
    cartoon: {
      name: { en: 'Cartoon Network', fr: 'Cartoon Network', ar: 'كرتون نتوورك' },
      icon: '★',
      color: '#171717',
      shape: '',
      emblem: '',
      badge: '',
      eyebrow: {
        en: 'Saturday Morning Pop Kitchen',
        fr: 'Cuisine pop du samedi matin',
        ar: 'مطبخ الرسوم المتحرّكة المرح'
      },
      heroTitle: {
        en: 'Big laughs. Bold bites!',
        fr: 'Grands rires. Bouchées gourmandes !',
        ar: 'ضحكات كبيرة ونكهات جريئة!'
      },
      heroCopy: {
        en: 'Cook alongside Ice Bear with stacked bacon pancakes, Cookie Cat treats, and playful snacks straight from your favorite shows.',
        fr: 'Cuisine avec Ice Bear des pancakes au bacon, des Cookie Cats et des goûters ludiques de tes dessins animés.',
        ar: 'اطبخ مع آيس بير بانكيك شهي وكوكي كات ووجبات مرحة من رسومك المفضلة.'
      },
      tagline: { en: 'Playful bites from your favorite cartoons.', fr: 'Des recettes ludiques de tes dessins animés préférés.', ar: 'أطباق مرحة من رسومك المتحرّكة المفضّلة.' },
      helper: { en: 'Ice Bear', fr: 'Ice Bear', ar: 'آيس بير' },
      portrait: 'assets/characters/icebear.jpg',
      portraitPos: '50% 28%',
      worldPhoto: 'assets/worlds/cartoon-world.jpg',
      worldPhotoPos: '50% 48%',
      featuredRecipe: 'bacon-pancakes',
      quotes: [
        { en: 'Ice Bear flips pancakes with maximum precision.', fr: 'Ice Bear retourne les pancakes avec une précision maximale.', ar: 'آيس بير يقلب البانكيك بدقة فائقة.' },
        { en: 'Ice Bear recommends Cookie Cat for emergency snacking.', fr: 'Ice Bear recommande Cookie Cat en cas de petite faim.', ar: 'آيس بير ينصح بكوكي كات كوجبة خفيفة سريعة.' },
        { en: 'Ice Bear always wipes the counter clean after cooking.', fr: 'Ice Bear nettoie toujours le plan de travail après la cuisine.', ar: 'آيس بير ينظف الطاولة دائمًا بعد الطهي.' },
        { en: 'Ice Bear approves of popping the floating snacks.', fr: 'Ice Bear approuve quand tu éclates les snacks flottants.', ar: 'آيس بير يوافق على فرقعة الوجبات العائمة.' }
      ]
    }
  };

  var PREF_LABELS = {
    nuts: { en: 'Nuts', fr: 'Noix', ar: 'المكسرات' },
    dairy: { en: 'Dairy', fr: 'Produits laitiers', ar: 'الألبان' },
    eggs: { en: 'Eggs', fr: 'Œufs', ar: 'البيض' },
    gluten: { en: 'Gluten', fr: 'Gluten', ar: 'الغلوتين' },
    vegetarian: { en: 'Vegetarian', fr: 'Végétarien', ar: 'نباتي' },
    vegan: { en: 'Vegan', fr: 'Végétalien', ar: 'نباتي صرف' },
    halal: { en: 'Halal', fr: 'Halal', ar: 'حلال' }
  };

  var SPELL_ASSETS = {
    seal: ['7c90be68faf4ed9d.svg', '08ccb1d2a2050d36.svg', '6dc505599b9edc4c.svg', '#fff8ed'],
    disney: ['2ff17bc4132ae161.svg', '436b5d6a91e66c69.svg', '0df2aa775a18ce04.svg', '#693b60'],
    ghibli: ['3a349ff4c7ac2bb1.svg', '1025c7edbefaa955.svg', 'a6d6db71b3000402.svg', '#285141']
  };

  var ALLERGEN_LABELS = {
    milk: { icon: '◉', en: 'Milk', fr: 'Lait', ar: 'حليب' },
    egg: { icon: '⬭', en: 'Egg', fr: 'Œuf', ar: 'بيض' },
    wheat: { icon: '◇', en: 'Wheat / gluten', fr: 'Blé / gluten', ar: 'قمح / غلوتين' },
    soy: { icon: '◆', en: 'Soy', fr: 'Soja', ar: 'صويا' },
    peanut: { icon: '◈', en: 'Peanut', fr: 'Arachide', ar: 'فول سوداني' },
    treeNut: { icon: '△', en: 'Tree nuts', fr: 'Fruits à coque', ar: 'مكسرات' },
    fish: { icon: '⟷', en: 'Fish', fr: 'Poisson', ar: 'سمك' },
    shellfish: { icon: '◐', en: 'Shellfish', fr: 'Crustacés', ar: 'قشريات' },
    sesame: { icon: '⋮', en: 'Sesame', fr: 'Sésame', ar: 'سمسم' },
    celery: { icon: '♧', en: 'Celery', fr: 'Céleri', ar: 'كرفس' },
    mustard: { icon: '✧', en: 'Mustard', fr: 'Moutarde', ar: 'خردل' }
  };

  var DRAWER_TO_CATALOG = {
    nuts: ['peanut', 'treeNut'],
    dairy: ['milk'],
    eggs: ['egg'],
    gluten: ['wheat'],
    vegan: ['milk', 'egg', 'fish', 'shellfish']
  };

  var SITE_TEXT = {
    eyebrow: { en: 'A little adventure. A lot of delicious.', fr: 'Un peu d’aventure. Beaucoup de saveurs.', ar: 'قليل من المغامرة، وكثير من النكهات.' },
    hero1: { en: 'Every world has a recipe.', fr: 'Chaque monde a sa recette.', ar: 'لكل عالم وصفة.' },
    hero2: { en: 'Every recipe is an adventure!', fr: 'Chaque recette est une aventure !', ar: 'وكل وصفة مغامرة!' },
    heroCopy: { en: 'Cook, play, and learn together with child-friendly recipes, friendly helpers, and a safe virtual kitchen.', fr: 'Cuisine, joue et apprends avec des recettes pour enfants, des guides et une cuisine virtuelle sûre.', ar: 'اطبخوا والعبوا وتعلّموا معًا مع وصفات للأطفال ومساعدين ودودين ومطبخ افتراضي آمن.' },
    exploreWorlds: { en: 'Explore the worlds', fr: 'Explorer les mondes', ar: 'استكشف العوالم' },
    allergyBtn: { en: 'Allergies & diets', fr: 'Allergies et régimes', ar: 'الحساسية والأنظمة الغذائية' },
    pickWorld: { en: 'Pick your world', fr: 'Choisis ton monde', ar: 'اختر عالمك' },
    explorePrefix: { en: 'Explore ', fr: 'Explorer ', ar: 'استكشف ' },
    activeTheme: { en: 'Active world', fr: 'Monde actif', ar: 'العالم الحالي' },
    enterWorld: { en: 'Enter this world', fr: 'Entrer dans ce monde', ar: 'ادخل هذا العالم' },
    enterKitchen360: { en: 'Enter 360° Kitchen', fr: 'Cuisine 360°', ar: 'ادخل مطبخ ٣٦٠°' },
    exploreWorldRecipes: { en: 'Explore {world} recipes', fr: 'Recettes {world}', ar: 'استكشف وصفات {world}' },
    tastingMenuTitle: { en: 'Signature dishes from {world}', fr: 'Plats emblématiques · {world}', ar: 'أطباق مميزة من {world}' },
    seeAllRecipes: { en: 'See all {world} recipes', fr: 'Toutes les recettes {world}', ar: 'كل وصفات {world}' },
    enteringWorld: { en: 'Entering {world}...', fr: 'Entrée dans {world}...', ar: 'جاري الدخول إلى {world}...' },
    helperLabel: { en: 'Kitchen helper', fr: 'Guide culinaire', ar: 'مساعد المطبخ' },
    switchHint: { en: 'Pick a world and its painting becomes the background of the whole site.', fr: 'Choisis un monde : son tableau devient le décor de tout le site.', ar: 'اختر عالمًا وستصبح لوحته خلفية الموقع بالكامل.' },
    storyTitle: { en: 'The scene in the story', fr: 'La scène dans l’histoire', ar: 'المشهد في القصة' },
    lookFor: { en: 'Look for', fr: 'À repérer', ar: 'انتبه إلى' },
    recipeWorldsNav: { en: 'Recipe worlds', fr: 'Mondes de recettes', ar: 'عوالم الوصفات' },
    filterRecipesLabel: { en: 'Filter recipes', fr: 'Filtrer les recettes', ar: 'تصفية الوصفات' },
    savedEyebrow: { en: 'Your recipe box', fr: 'Ta boîte à recettes', ar: 'صندوق وصفاتك' },
    savedTitle: { en: 'Saved recipes', fr: 'Recettes enregistrées', ar: 'الوصفات المحفوظة' },
    savedCopy: { en: 'Every recipe you tap ♥ on lands here, from every world.', fr: 'Chaque recette marquée d’un ♥ arrive ici, de tous les mondes.', ar: 'كل وصفة تضغط على ♥ فيها تُحفظ هنا، من كل العوالم.' },
    savedEmptyTitle: { en: 'Your recipe box is empty', fr: 'Ta boîte à recettes est vide', ar: 'صندوق وصفاتك فارغ' },
    savedEmptyCopy: { en: 'Tap the ♡ heart on any recipe to save it here for later.', fr: 'Touche le cœur ♡ d’une recette pour l’enregistrer ici.', ar: 'اضغط على القلب ♡ في أي وصفة لحفظها هنا.' },
    browseRecipes: { en: 'Browse recipes', fr: 'Parcourir les recettes', ar: 'تصفّح الوصفات' },
    savedCount: { en: '{n} saved', fr: '{n} enregistrée(s)', ar: '{n} محفوظة' },
    sortWorld: { en: 'By world', fr: 'Par monde', ar: 'حسب العالم' },
    sortRecent: { en: 'Recently saved', fr: 'Récemment', ar: 'الأحدث' },
    sortQuick: { en: 'Quickest', fr: 'Les plus rapides', ar: 'الأسرع' },
    sortLabel: { en: 'Sort saved recipes', fr: 'Trier les recettes', ar: 'ترتيب الوصفات' },
    surpriseDish: { en: 'Surprise Dish!', fr: 'Plat surprise !', ar: 'طبق مفاجئ!' },
    surpriseTitle: { en: 'Magic Dish Spinner', fr: 'Roue magique des plats', ar: 'دوّار الأطباق السحري' },
    spinAgain: { en: 'Spin again', fr: 'Relancer', ar: 'دوّر مجددًا' },
    nextTip: { en: 'Next tip', fr: 'Autre astuce', ar: 'نصيحة أخرى' },
    favorites: { en: 'Favorites', fr: 'Favoris', ar: 'المفضّلة' },
    filterAll: { en: 'All', fr: 'Tout', ar: 'الكل' },
    filterEasy: { en: 'Easy', fr: 'Facile', ar: 'سهل' },
    filterMedium: { en: 'Medium', fr: 'Moyen', ar: 'متوسط' },
    filterSafe: { en: 'No base allergens', fr: 'Sans allergènes de base', ar: 'بدون مسبّبات حساسية' },
    noFilterMatch: { en: 'No recipes match this filter yet — try another!', fr: 'Aucune recette ne correspond à ce filtre — essaie un autre !', ar: 'لا توجد وصفات مطابقة لهذا التصفية — جرّب خيارًا آخر!' },
    saveFavorite: { en: 'Save favorite', fr: 'Ajouter aux favoris', ar: 'أضف إلى المفضّلة' },
    removeFavorite: { en: 'Remove favorite', fr: 'Retirer des favoris', ar: 'إزالة من المفضّلة' },
    allCheckedMsg: { en: 'All ingredients ready! Time to cook!', fr: 'Tous les ingrédients sont prêts ! À table !', ar: 'كل المكوّنات جاهزة! لنبدأ الطهي!' },
    bookEyebrow: { en: 'The recipe book', fr: 'Le livre de recettes', ar: 'كتاب الوصفات' },
    bookTitle: { en: 'Explore Recipes', fr: 'Explorer les recettes', ar: 'استكشف الوصفات' },
    bookCopy: { en: 'Pick a world. Cook up a little magic.', fr: 'Choisis un monde. Cuisine un peu de magie.', ar: 'اختر عالمًا وأضف لمسة من السحر إلى الطهي.' },
    recipesCount: { en: 'recipes', fr: 'recettes', ar: 'وصفات' },
    from: { en: 'From', fr: 'Dans', ar: 'من' },
    time: { en: 'Time', fr: 'Temps', ar: 'الوقت' },
    servings: { en: 'Servings', fr: 'Portions', ar: 'الحصص' },
    difficulty: { en: 'Difficulty', fr: 'Difficulté', ar: 'الصعوبة' },
    halal: { en: 'Halal', fr: 'Halal', ar: 'حلال' },
    halalDefaultNote: { en: 'Check product labels for halal-certified ingredients (no lard, pork, gelatin, or alcohol-based extracts).', fr: 'Vérifiez les étiquettes pour des ingrédients certifiés halal.', ar: 'تحقّق من ملصقات المنتجات للتأكد من أن المكوّنات حلال.' },
    adaptedBannerTitle: { en: 'Adapted for your saved preferences:', fr: 'Adapté à vos préférences enregistrées :', ar: 'تم تعديل الوصفة لتناسب تفضيلاتك المحفوظة:' },
    adaptedBannerSub: { en: 'Affected ingredients below are automatically replaced with alternatives to accommodate your preferences. Always double-check product labels with a grown-up.', fr: 'Les ingrédients concernés sont automatiquement remplacés par des alternatives adaptées. Vérifiez toujours les étiquettes avec un adulte.', ar: 'تم استبدال المكوّنات المتأثرة تلقائيًا ببدائل تناسب تفضيلاتك. تحقّق دائمًا من الملصقات مع شخص بالغ.' },
    editPrefs: { en: 'Edit preferences', fr: 'Modifier les préférences', ar: 'تعديل التفضيلات' },
    adaptedFor: { en: 'Adapted for', fr: 'Adapté pour', ar: 'بديل لـ' },
    replacesLabel: { en: 'Replaces', fr: 'Remplace', ar: 'بدلًا من' },
    adaptedCardChip: { en: 'Adapted for your preferences ({n})', fr: 'Adapté à vos préférences ({n})', ar: 'معدّلة لتفضيلاتك ({n})' },
    usingAltStep: { en: 'Using your alternative:', fr: 'Avec votre alternative :', ar: 'باستخدام البديل:' },
    allergyFriendly: { en: 'No base allergens', fr: 'Sans allergènes de base', ar: 'بدون مسبّبات حساسية أساسية' },
    adult: { en: 'Grown-up step', fr: 'Étape pour un adulte', ar: 'خطوة لشخص بالغ' },
    contains: { en: 'Contains', fr: 'Contient', ar: 'يحتوي على' },
    viewRecipe: { en: 'View recipe', fr: 'Voir la recette', ar: 'عرض الوصفة' },
    practice360: { en: 'Practice in 360° Kitchen', fr: 'S’entraîner en cuisine 360°', ar: 'تدرّب في مطبخ ٣٦٠°' },
    allergens: { en: 'Allergens', fr: 'Allergènes', ar: 'مسبّبات الحساسية' },
    mayContain: { en: 'May contain / check the label:', fr: 'Peut contenir / vérifier l’étiquette :', ar: 'قد يحتوي / تحقّق من الملصق:' },
    noneListed: { en: 'None listed for the base recipe.', fr: 'Aucun indiqué pour la recette de base.', ar: 'لم تُذكر مسبّبات حساسية في الوصفة الأساسية.' },
    noChecks: { en: 'No specific checks listed.', fr: 'Aucune mention particulière.', ar: 'لا توجد تعليمات تحقّق محدّدة.' },
    parentNote: { en: "Parents: always check product labels. We can't guarantee a recipe is safe for every allergy.", fr: 'Parents : vérifiez toujours les étiquettes. Nous ne pouvons pas garantir qu’une recette convient à toutes les allergies.', ar: 'للأهل: تحقّقوا دائمًا من ملصقات المنتجات. لا يمكننا ضمان ملاءمة الوصفة لكل حالات الحساسية.' },
    swapsBtn: { en: 'View all allergy swaps', fr: 'Voir les alternatives', ar: 'عرض كل البدائل' },
    noSwaps: { en: 'No swaps are listed for this recipe.', fr: 'Aucune alternative indiquée.', ar: 'لا توجد بدائل مذكورة.' },
    safetyFirst: { en: 'Safety first', fr: 'Sécurité avant tout', ar: 'السلامة أولًا' },
    ingredients: { en: 'Ingredients', fr: 'Ingrédients', ar: 'المكوّنات' },
    steps: { en: 'Step-by-step', fr: 'Étape par étape', ar: 'خطوة بخطوة' },
    startCooking: { en: 'Start cooking', fr: 'Commencer à cuisiner', ar: 'ابدأ الطهي' },
    aboutTitle: { en: 'About', fr: 'À propos', ar: 'عن الموقع' },
    siteName: { en: 'Once Upon a Dish', fr: 'Il était un plat', ar: 'كان يا ما كان طبق' },
    aboutCopy: { en: 'A recipe book and illustrated practice kitchen for little chefs and their grown-ups. These are cookable, fan-made adaptations, not official recipes or an affiliated product.', fr: 'Un livre de recettes et une cuisine d’entraînement illustrée pour les petits chefs et leurs adultes. Les recettes sont des adaptations de fans, sans affiliation officielle.', ar: 'كتاب وصفات ومطبخ تدريبي مرسوم للطهاة الصغار ومرافقيهم. الوصفات من إعداد المعجبين، وليست وصفات رسمية أو منتجًا معتمدًا.' },
    meetHelpers: { en: 'Meet the kitchen helpers', fr: 'Rencontre les guides', ar: 'تعرّف على مساعدي المطبخ' },
    wandCaption: { en: 'Magical wand', fr: 'Baguette magique', ar: 'العصا السحرية' },
    stepWord: { en: 'Step', fr: 'Étape', ar: 'الخطوة' },
    allDone: { en: 'All done!', fr: 'C’est prêt !', ar: 'انتهيت!' },
    niceWork: { en: 'Nice work, little chef!', fr: 'Bravo, petit chef !', ar: 'أحسنت أيها الطاهي الصغير!' },
    askAdult: { en: 'Ask a grown-up to do this step.', fr: 'Demande à un adulte de faire cette étape.', ar: 'اطلب من شخص بالغ تنفيذ هذه الخطوة.' },
    readAloud: { en: 'Read aloud', fr: 'Lire à voix haute', ar: 'اقرأ بصوت عالٍ' },
    listenStep: { en: 'Listen to {helper} read step {n}', fr: 'Écouter {helper} lire l’étape {n}', ar: 'استمع للخطوة {n} بصوت {helper}' },
    listenAll: { en: 'Listen with {helper}', fr: 'Écouter avec {helper}', ar: 'استمع بصوت {helper}' },
    back: { en: 'Back', fr: 'Retour', ar: 'السابق' },
    next: { en: 'Next', fr: 'Suivant', ar: 'التالي' },
    finish: { en: 'Finish', fr: 'Terminer', ar: 'إنهاء' },
    close: { en: 'Close', fr: 'Fermer', ar: 'إغلاق' },
    checkedStatus: { en: '{c} of {t} checked', fr: '{c} sur {t} cochés', ar: 'تم تحديد {c} من {t}' }
  };

  var DIFF_MAP = {
    Easy: { en: 'Easy', fr: 'Facile', ar: 'سهل' },
    Medium: { en: 'Medium', fr: 'Moyen', ar: 'متوسط' },
    Hard: { en: 'Hard', fr: 'Difficile', ar: 'صعب' }
  };

  // Automatic ingredient substitution rules driven by persistent preferences
  var SUB_RULES = [
    { match: /\b(shortening)\b/i, prefs: ['halal'], re: /vegetable shortening/i, text: { en: '100% vegetable shortening (halal, no lard)', fr: 'Matière grasse 100 % végétale (halal, sans saindoux)', ar: 'سمن نباتي ١٠٠٪ (حلال، بدون دهن خنزير)' }, keyword: 'shortening' },
    { match: /\b(bacon)\b/i, prefs: ['vegan', 'vegetarian'], text: { en: 'Smoky maple-glazed mushroom or plant-based bacon strips', fr: 'Lamelles de champignons fumés à l’érable ou bacon végétal', ar: 'شرائح فطر مدخّن بالقيقب أو شرائح نباتية بديلة' }, keyword: 'bacon' },
    { match: /\b(bacon)\b/i, prefs: ['halal'], text: { en: 'Halal-certified beef or turkey bacon strips', fr: 'Tranches de bacon de bœuf ou de dinde certifié halal', ar: 'شرائح لحم بقري أو ديك رومي مقدد معتمد حلال' }, keyword: 'bacon' },
    { match: /\b(ham)\b/i, prefs: ['vegan', 'vegetarian'], text: { en: 'Smoky tofu or plant-based deli slices', fr: 'Tranches de tofu fumé ou charcuterie végétale', ar: 'شرائح توفو مدخّن أو شرائح نباتية' }, keyword: 'ham' },
    { match: /\b(ham)\b/i, prefs: ['halal'], text: { en: 'Halal-certified chicken or turkey ham', fr: 'Jambon de poulet ou de dinde certifié halal', ar: 'شرائح دجاج أو ديك رومي مدخّن حلال' }, keyword: 'ham' },
    { match: /\b(sausage|chicken)\b/i, prefs: ['vegan', 'vegetarian'], text: { en: 'Plant-based protein strips or seasoned chickpeas', fr: 'Lanières végétales protéinées ou pois chiches assaisonnés', ar: 'شرائح بروتين نباتي أو حمّص متبّل' }, keyword: 'sausage' },
    { match: /\b(sausage|chicken)\b/i, prefs: ['halal'], text: { en: 'Halal-certified beef sausage or chicken', fr: 'Saucisse de bœuf ou poulet certifié halal', ar: 'نقانق لحم بقري أو دجاج معتمد حلال' }, keyword: 'sausage' },
    { match: /\b(herring|tuna|salmon)\b/i, prefs: ['vegan', 'vegetarian'], text: { en: 'Flaked white beans or seasoned chickpeas', fr: 'Haricots blancs écrasés ou pois chiches assaisonnés', ar: 'فاصوليا بيضاء مهروسة أو حمّص متبّل' }, keyword: 'herring' },
    { match: /\b(honey)\b/i, prefs: ['vegan'], text: { en: 'Pure maple syrup or agave nectar (vegan)', fr: 'Sirop d’érable pur ou sirop d’agave (végétalien)', ar: 'شراب القيقب النقي أو رحيق الأغاف (نباتي صرف)' }, keyword: 'honey' },
    { match: /\b(cream)\b/i, prefs: ['dairy', 'vegan'], text: { en: 'Oat cream (dairy-free alternative)', fr: 'Crème d’avoine (alternative sans produits laitiers)', ar: 'كريمة الشوفان (بديل خالٍ من الألبان)' }, keyword: 'cream' },
    { match: /\b(cold milk|milk)\b/i, prefs: ['dairy', 'vegan'], text: { en: 'Oat or soy milk (dairy-free alternative)', fr: 'Lait d’avoine ou de soja (sans produits laitiers)', ar: 'حليب الشوفان أو الصويا (بديل خالٍ من الألبان)' }, keyword: 'milk' },
    { match: /\b(butter)\b/i, prefs: ['dairy', 'vegan'], text: { en: 'Olive oil or plant-based butter (dairy-free alternative)', fr: 'Huile d’olive ou beurre végétal (sans produits laitiers)', ar: 'زيت زيتون أو زبدة نباتية (بديل خالٍ من الألبان)' }, keyword: 'butter' },
    { match: /\b(mozzarella|cheese)\b/i, prefs: ['dairy', 'vegan'], text: { en: 'Dairy-free plant cheese (alternative)', fr: 'Fromage végétal sans produits laitiers', ar: 'جبن نباتي خالٍ من الألبان' }, keyword: 'cheese' },
    { match: /\b(mozzarella|cheese)\b/i, prefs: ['halal'], text: { en: 'Cheese made with non-animal / microbial rennet (halal)', fr: 'Fromage sans présure animale (halal)', ar: 'جبن مصنوع بمنفحة غير حيوانية (حلال)' }, keyword: 'cheese' },
    { match: /\b(ice cream)\b/i, prefs: ['dairy', 'vegan'], text: { en: 'Dairy-free plant-based ice cream (gelatin-free)', fr: 'Glace végétale sans produits laitiers ni gélatine', ar: 'آيس كريم نباتي خالٍ من الألبان والجيلاتين' }, keyword: 'ice cream' },
    { match: /\b(ice cream)\b/i, prefs: ['halal'], text: { en: 'Gelatin-free, halal-certified ice cream', fr: 'Glace certifiée halal et sans gélatine', ar: 'آيس كريم معتمد حلال وخالٍ من الجيلاتين' }, keyword: 'ice cream' },
    { match: /\b(whipped topping)\b/i, prefs: ['dairy', 'vegan'], text: { en: 'Coconut or oat whipped topping (dairy-free)', fr: 'Crème fouettée coco ou avoine (sans produits laitiers)', ar: 'كريمة مخفوقة بجوز الهند أو الشوفان (خالية من الألبان)' }, keyword: 'whipped topping' },
    { match: /\b(pudding mix)\b/i, prefs: ['dairy', 'vegan'], text: { en: 'Plant-based dairy-free pudding mix', fr: 'Préparation pour crème dessert végétale', ar: 'خليط بودينغ نباتي خالٍ من الألبان' }, keyword: 'pudding' },
    { match: /\b(mayonnaise)\b/i, prefs: ['eggs', 'vegan'], text: { en: 'Egg-free plant mayonnaise', fr: 'Mayonnaise végétale sans œuf', ar: 'مايونيز نباتي خالٍ من البيض' }, keyword: 'mayonnaise' },
    { match: /\b(egg yolk|eggs|egg)\b/i, prefs: ['eggs', 'vegan'], text: { en: 'Flax egg replacer (1 tbsp flax + 3 tbsp water per egg)', fr: 'Substitut d’œuf au lin (1 c. à soupe de lin + 3 c. à soupe d’eau)', ar: 'بديل بيضة ببذور الكتان (ملعقة كبيرة كتان + ٣ ملاعق ماء لكل بيضة)' }, keyword: 'egg' },
    { match: /\b(vanilla)\b/i, prefs: ['halal'], text: { en: 'Alcohol-free halal vanilla extract', fr: 'Extrait de vanille halal sans alcool', ar: 'خلاصة فانيليا حلال خالية من الكحول' }, keyword: 'vanilla' },
    { match: /\b(ramen)\b/i, prefs: ['gluten'], text: { en: 'Gluten-free rice noodles with tamari broth', fr: 'Nouilles de riz sans gluten avec bouillon tamari', ar: 'نودلز أرز خالية من الغلوتين مع مرق تماري' }, keyword: 'noodles' },
    { match: /\b(ramen|stock)\b/i, prefs: ['halal'], text: { en: 'Halal-certified or vegetable stock / noodles', fr: 'Bouillon ou nouilles de légumes / certifiés halal', ar: 'مرق أو نودلز خضار أو معتمد حلال' }, keyword: 'stock' },
    { match: /\b(puff pastry)\b/i, prefs: ['gluten'], text: { en: 'Gluten-free puff pastry', fr: 'Pâte feuilletée sans gluten', ar: 'عجينة باف باستري خالية من الغلوتين' }, keyword: 'pastry' },
    { match: /\b(sandwich cookies|sugar cookies|cookies)\b/i, prefs: ['gluten'], text: { en: 'Gluten-free cookies (alternative)', fr: 'Biscuits sans gluten (alternative)', ar: 'بسكويت خالٍ من الغلوتين (بديل)' }, keyword: 'cookies' },
    { match: /\b(bread)\b/i, prefs: ['gluten'], text: { en: 'Gluten-free bread', fr: 'Pain sans gluten', ar: 'خبز خالٍ من الغلوتين' }, keyword: 'bread' },
    { match: /\b(flour)\b/i, prefs: ['gluten'], notRe: /corn flour/i, text: { en: 'Gluten-free 1:1 baking flour', fr: 'Farine pâtissière sans gluten 1:1', ar: 'دقيق خبز خالٍ من الغلوتين (١:١)' }, keyword: 'flour' },
    { match: /\b(oil for frying|frying oil|oil)\b/i, prefs: ['nuts'], notRe: /olive oil/i, text: { en: 'Sunflower or canola oil (nut-free)', fr: 'Huile de tournesol ou de colza (sans fruits à coque)', ar: 'زيت دوار الشمس أو الكانولا (خالٍ من المكسرات)' }, keyword: 'oil' }
  ];

  function enText(obj) { return typeof obj === 'string' ? obj : ((obj && obj.en) || ''); }
  function tr(obj, lang) {
    if (!obj) return '';
    return typeof obj === 'string' ? obj : (obj[lang] || obj.en || '');
  }
  function escapeHtml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function worldOf(recipe) { return recipe.world === 'Disney' ? 'disney' : (recipe.world === 'Ghibli' ? 'ghibli' : 'cartoon'); }
  function isOptional(itemText) { return /^Optional\b/i.test(enText(itemText)); }

  function adaptIngredient(ing, prefs, lang) {
    var enOriginal = enText(ing.item);
    var displayOriginal = tr(ing.item, lang);
    if (!prefs || !prefs.length) return { adapted: false, text: displayOriginal, original: displayOriginal, reasons: [], keyword: '' };
    var reasons = [];
    var chosen = null;
    var keyword = '';

    for (var i = 0; i < SUB_RULES.length; i++) {
      var rule = SUB_RULES[i];
      if (!rule.match.test(enOriginal)) continue;
      if (rule.notRe && rule.notRe.test(enOriginal)) continue;
      var matchedPrefs = rule.prefs.filter(function (p) { return prefs.indexOf(p) >= 0; });
      if (matchedPrefs.length) {
        if (!chosen) { chosen = rule.text; keyword = rule.keyword; }
        matchedPrefs.forEach(function (mp) {
          var lbl = tr(PREF_LABELS[mp], lang);
          if (reasons.indexOf(lbl) === -1) reasons.push(lbl);
        });
      }
    }

    if (!chosen) return { adapted: false, text: displayOriginal, original: displayOriginal, reasons: [], keyword: '' };
    return { adapted: true, text: tr(chosen, lang), original: displayOriginal, reasons: reasons, keyword: keyword };
  }

  function baseAllergens(recipe) {
    var set = {};
    (recipe.contains || []).forEach(function (k) { set[k] = true; });
    (recipe.ingredients || []).forEach(function (ing) {
      if (!isOptional(ing.item)) (ing.allergens || []).forEach(function (k) { set[k] = true; });
    });
    return Object.keys(set);
  }
  function flaggedCatalogKeys(drawerAllergies) {
    var out = {};
    (drawerAllergies || []).forEach(function (k) {
      (DRAWER_TO_CATALOG[k] || []).forEach(function (ck) { out[ck] = true; });
    });
    return out;
  }

  function spellButton(flavor, content, attrs) {
    if (flavor === 'cartoon') return '<a ' + attrs + ' class="spell-cartoon">' + content + '</a>';
    var a = SPELL_ASSETS[flavor] || SPELL_ASSETS.seal;
    return '<a ' + attrs + ' class="spell-btn" style="color:' + a[3] + '">' +
      '<img src="assets/figma/' + a[0] + '" alt="" class="spell-shape" aria-hidden="true" />' +
      '<img src="assets/figma/' + a[1] + '" alt="" class="spell-glint spell-glint-lead" aria-hidden="true" />' +
      '<span class="spell-text">' + content + '</span>' +
      '<img src="assets/figma/' + a[2] + '" alt="" class="spell-glint spell-glint-trail" aria-hidden="true" /></a>';
  }

  function cartoonMarkSvg() {
    return '<svg viewBox="0 0 96 70" class="cn-mark" aria-hidden="true">' +
      '<rect x="7" y="15" width="45" height="45" rx="8" fill="#171717"/>' +
      '<rect x="45" y="9" width="44" height="44" rx="8" fill="#fff" stroke="#171717" stroke-width="4"/>' +
      '<path d="M37 27c-15-8-23 15-6 19l7-2M57 41V21l17 20V21" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke="#171717"/>' +
      '<path d="M37 27c-15-8-23 15-6 19l7-2" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="80" cy="58" r="7" fill="#00a3e0" stroke="#171717" stroke-width="3"/></svg>';
  }

  // 24 real drawn OpenMoji 15.0.0 color food SVGs (8 per world)
  var WORLD_FOODS = {
    disney: [
      { file: 'assets/images/foods/doughnut.svg', label: { en: 'Sweet Doughnut', fr: 'Beignet sucré', ar: 'دونات حلوة' } },
      { file: 'assets/images/foods/croissant.svg', label: { en: 'Golden Croissant', fr: 'Croissant doré', ar: 'كرواسون ذهبي' } },
      { file: 'assets/images/foods/pot-of-food.svg', label: { en: 'Warm Gumbo Pot', fr: 'Marmite de gumbo', ar: 'قدر غامبو دافئ' } },
      { file: 'assets/images/foods/shallow-pan.svg', label: { en: 'Arepa Griddle', fr: 'Plaque à arepas', ar: 'صاج الأريبا' } },
      { file: 'assets/images/foods/cupcake.svg', label: { en: 'Magic Cupcake', fr: 'Cupcake magique', ar: 'كب كيك سحري' } },
      { file: 'assets/images/foods/cookie.svg', label: { en: 'Swirled Cookie', fr: 'Cookie fondant', ar: 'بسكويت لذيذ' } },
      { file: 'assets/images/foods/cheese.svg', label: { en: 'Arepa Cheese', fr: 'Fromage d’arepa', ar: 'جبن الأريبا' } },
      { file: 'assets/images/foods/teapot.svg', label: { en: 'Enchanted Teapot', fr: 'Théière enchantée', ar: 'إبريق شاي سحري' } }
    ],
    ghibli: [
      { file: 'assets/images/foods/ramen.svg', label: { en: 'Ponyo Ramen', fr: 'Ramen de Ponyo', ar: 'رامن بونيو' } },
      { file: 'assets/images/foods/onigiri.svg', label: { en: 'Haku’s Onigiri', fr: 'Onigiri de Haku', ar: 'أونيغيري هاكو' } },
      { file: 'assets/images/foods/fried-egg.svg', label: { en: 'Skillet Egg', fr: 'Œuf au plat', ar: 'بيض مقلي' } },
      { file: 'assets/images/foods/bacon.svg', label: { en: 'Crispy Bacon', fr: 'Bacon croustillant', ar: 'شرائح مقدد' } },
      { file: 'assets/images/foods/bread.svg', label: { en: 'Bakery Loaf', fr: 'Pain chaud', ar: 'رغيف مخبوز' } },
      { file: 'assets/images/foods/pie.svg', label: { en: 'Kiki’s Pie', fr: 'Tourte de Kiki', ar: 'فطيرة كيكي' } },
      { file: 'assets/images/foods/teacup.svg', label: { en: 'Cozy Green Tea', fr: 'Thé vert doux', ar: 'شاي أخضر دافئ' } },
      { file: 'assets/images/foods/bento.svg', label: { en: 'Satsuki’s Bento', fr: 'Bento de Satsuki', ar: 'بينتو ساتسوكي' } }
    ],
    cartoon: [
      { file: 'assets/images/foods/pancakes.svg', label: { en: 'Bacon Pancakes', fr: 'Pancakes au bacon', ar: 'بانكيك شهي' } },
      { file: 'assets/images/foods/fries.svg', label: { en: 'Crispy Fry Bits', fr: 'Frites croustillantes', ar: 'بطاطا مقرمشة' } },
      { file: 'assets/images/foods/ice-cream.svg', label: { en: 'Swirl Ice Cream', fr: 'Glace crémeuse', ar: 'مثلجات كريمية' } },
      { file: 'assets/images/foods/red-apple.svg', label: { en: 'Toffee Apple', fr: 'Pomme d’amour', ar: 'تفاحة الكراميل' } },
      { file: 'assets/images/foods/honey-pot.svg', label: { en: 'Golden Syrup', fr: 'Sirop doré', ar: 'عسل وشراب ذهبي' } },
      { file: 'assets/images/foods/pizza.svg', label: { en: 'Party Pizza', fr: 'Pizza festive', ar: 'بيتزا مرحة' } },
      { file: 'assets/images/foods/burger.svg', label: { en: 'Mega Burger', fr: 'Méga burger', ar: 'برغر رائع' } },
      { file: 'assets/images/foods/pretzel.svg', label: { en: 'Twisty Pretzel', fr: 'Bretzel salé', ar: 'بريتزل مقرمش' } }
    ]
  };

  var FLOAT_SLOTS = [
    { side: 'left', x: '1.8%', y: '14%', size: 64, rot: -10, dur: 13, delay: -2, cls: 'float-a' },
    { side: 'left', x: '5.2%', y: '37%', size: 54, rot: 12, dur: 16, delay: -7, cls: 'float-b float-hide-sm' },
    { side: 'left', x: '1.6%', y: '61%', size: 68, rot: -6, dur: 15, delay: -4, cls: 'float-a float-hide-sm' },
    { side: 'left', x: '4.6%', y: '81%', size: 58, rot: 14, dur: 18, delay: -10, cls: 'float-b' },
    { side: 'right', x: '2%', y: '16%', size: 66, rot: 11, dur: 14, delay: -5, cls: 'float-b' },
    { side: 'right', x: '5%', y: '39%', size: 54, rot: -13, dur: 17, delay: -1, cls: 'float-a float-hide-sm' },
    { side: 'right', x: '1.6%', y: '59%', size: 66, rot: 8, dur: 15.5, delay: -8, cls: 'float-b float-hide-sm' },
    { side: 'right', x: '4.8%', y: '80%', size: 58, rot: -9, dur: 19, delay: -3, cls: 'float-a' }
  ];

  function renderFloatingFoods(container, worldId, lang) {
    if (!container) return;
    var w = WORLDS.indexOf(worldId) >= 0 ? worldId : 'disney';
    var l = lang || 'en';
    var foods = WORLD_FOODS[w] || WORLD_FOODS.disney;
    container.innerHTML = FLOAT_SLOTS.map(function (slot, i) {
      var food = foods[i % foods.length];
      var lbl = tr(food.label, l);
      var posStyle = slot.side + ':' + slot.x + ';top:' + slot.y + ';width:' + slot.size + 'px;height:' + slot.size + 'px;' +
        '--rot:' + slot.rot + 'deg;--dur:' + slot.dur + 's;--delay:' + slot.delay + 's;--drift-y:' + (12 + (i % 4) * 3) + 'px;';
      return '<button type="button" class="float-food ' + slot.cls + '" style="' + posStyle + '" data-food-label="' + escapeHtml(lbl) + '" aria-label="' + escapeHtml(lbl) + '">' +
        '<img src="' + food.file + '" alt="" draggable="false" />' +
      '</button>';
    }).join('');
  }

  // Multi-layer organic dripping SVG spilling-liquid curtain for world transitions
  function getLiquidWipeSvg(worldId) {
    var w = WORLDS.indexOf(worldId) >= 0 ? worldId : 'disney';
    var palettes = {
      disney: {
        frontA: '#fff1b8', frontB: '#e6b64c', frontC: '#8d4185',
        mainA: '#14244d', mainB: '#2e1c4d', mainC: '#55275c',
        glossA: 'rgba(255,232,160,0.34)', glossB: 'rgba(255,232,160,0.06)',
        stroke: 'none', strokeW: '0',
        drop: '#f5cb62', dropStroke: 'rgba(255,248,220,0.65)'
      },
      ghibli: {
        frontA: '#fff3cc', frontB: '#e5be73', frontC: '#8dbb82',
        mainA: '#274f39', mainB: '#447451', mainC: '#7ba677',
        glossA: 'rgba(255,250,224,0.36)', glossB: 'rgba(255,250,224,0.05)',
        stroke: 'none', strokeW: '0',
        drop: '#e5be73', dropStroke: 'rgba(40,81,58,0.4)'
      },
      cartoon: {
        frontA: '#ffd100', frontB: '#ff8a00', frontC: '#ff3b7f',
        mainA: '#00b4f0', mainB: '#009de0', mainC: '#007bc2',
        glossA: 'rgba(255,255,255,0.42)', glossB: 'rgba(255,255,255,0.08)',
        stroke: '#141414', strokeW: '10',
        drop: '#ffd100', dropStroke: '#141414'
      }
    };
    var p = palettes[w];

    // Deep organic spilling drips along bottom edge (pouring IN) & trailing wavy lobes along top edge (draining OUT)
    var frontPath =
      'M0,96 C80,148 165,42 260,92 C350,140 420,28 530,88 C630,144 720,40 840,94 ' +
      'C940,140 1030,36 1135,90 C1235,140 1345,42 1440,96 ' +
      'L1440,1045 C1390,1085 1372,1188 1320,1188 C1268,1188 1255,1078 1200,1074 ' +
      'C1140,1070 1126,1164 1072,1164 C1016,1164 998,1054 934,1054 ' +
      'C864,1054 844,1196 782,1196 C720,1196 706,1082 642,1078 ' +
      'C576,1074 558,1170 494,1170 C432,1170 412,1060 344,1062 ' +
      'C280,1064 260,1192 204,1192 C148,1192 128,1078 72,1072 C36,1068 18,1095 0,1076 Z';

    var mainPath =
      'M0,74 C90,18 180,132 290,78 C395,26 490,136 600,82 C715,24 810,128 920,76 ' +
      'C1025,26 1140,134 1255,78 C1345,34 1400,110 1440,72 ' +
      'L1440,1060 C1382,1112 1352,1162 1296,1158 C1232,1154 1212,1066 1148,1068 ' +
      'C1080,1070 1054,1190 996,1190 C936,1190 916,1060 852,1056 ' +
      'C784,1052 762,1152 698,1152 C632,1152 612,1066 544,1066 ' +
      'C476,1066 452,1196 392,1196 C330,1196 308,1074 238,1070 ' +
      'C168,1066 144,1166 86,1162 C36,1158 18,1100 0,1084 Z';

    var glossPath =
      'M0,108 C140,56 260,134 420,92 C580,50 740,136 900,90 C1060,44 1220,128 1440,86 ' +
      'L1440,1010 C1280,1064 1140,986 980,1034 C820,1082 660,992 500,1040 C320,1090 160,1016 0,1058 Z';

    var drops = [
      { left: '11%', top: '78%', size: 22, delay: '0ms' },
      { left: '24%', top: '86%', size: 16, delay: '45ms' },
      { left: '41%', top: '82%', size: 26, delay: '20ms' },
      { left: '61%', top: '88%', size: 18, delay: '65ms' },
      { left: '76%', top: '80%', size: 24, delay: '10ms' },
      { left: '89%', top: '85%', size: 15, delay: '55ms' }
    ].map(function (dr) {
      return '<svg class="liquid-drop" viewBox="0 0 24 34" style="left:' + dr.left + ';top:' + dr.top + ';width:' + dr.size + 'px;animation-delay:' + dr.delay + ';">' +
        '<path d="M12 2 C12 2 22 15 22 22 A10 10 0 0 1 2 22 C2 15 12 2 12 2 Z" fill="' + p.drop + '" stroke="' + p.dropStroke + '" stroke-width="' + (w === 'cartoon' ? '2.5' : '1.2') + '"/>' +
        '<ellipse cx="8.5" cy="20" rx="2.2" ry="4" transform="rotate(-14 8.5 20)" fill="#ffffff" opacity="0.55"/></svg>';
    }).join('');

    return '' +
      '<div class="liquid-sheet liquid-front">' +
        '<svg viewBox="0 0 1440 1200" preserveAspectRatio="none">' +
          '<defs><linearGradient id="liq-f-' + w + '" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="' + p.frontC + '"/>' +
            '<stop offset="68%" stop-color="' + p.frontB + '"/>' +
            '<stop offset="100%" stop-color="' + p.frontA + '"/>' +
          '</linearGradient></defs>' +
          '<path d="' + frontPath + '" fill="url(#liq-f-' + w + ')" stroke="' + p.stroke + '" stroke-width="' + p.strokeW + '" stroke-linejoin="round"/>' +
        '</svg>' +
      '</div>' +
      '<div class="liquid-sheet liquid-main">' +
        '<svg viewBox="0 0 1440 1200" preserveAspectRatio="none">' +
          '<defs><linearGradient id="liq-m-' + w + '" x1="0" y1="0" x2="0.25" y2="1">' +
            '<stop offset="0%" stop-color="' + p.mainA + '"/>' +
            '<stop offset="52%" stop-color="' + p.mainB + '"/>' +
            '<stop offset="100%" stop-color="' + p.mainC + '"/>' +
          '</linearGradient></defs>' +
          '<path d="' + mainPath + '" fill="url(#liq-m-' + w + ')" stroke="' + p.stroke + '" stroke-width="' + p.strokeW + '" stroke-linejoin="round"/>' +
        '</svg>' +
      '</div>' +
      '<div class="liquid-sheet liquid-gloss">' +
        '<svg viewBox="0 0 1440 1200" preserveAspectRatio="none">' +
          '<defs><linearGradient id="liq-g-' + w + '" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0%" stop-color="' + p.glossA + '"/>' +
            '<stop offset="50%" stop-color="' + p.glossB + '"/>' +
            '<stop offset="100%" stop-color="' + p.glossA + '"/>' +
          '</linearGradient></defs>' +
          '<path d="' + glossPath + '" fill="url(#liq-g-' + w + ')"/>' +
        '</svg>' +
      '</div>' +
      '<div class="liquid-drops">' + drops + '</div>';
  }

  function getWipeMarkup(worldId, lang) {
    var w = WORLDS.indexOf(worldId) >= 0 ? worldId : 'disney';
    var d = WORLD_INFO[w];
    var sparkles = w === 'disney'
      ? '<span class="wipe-sparkle s1">✦</span><span class="wipe-sparkle s2">✨</span><span class="wipe-sparkle s3">✦</span>'
      : (w === 'ghibli' ? '<span class="wipe-sparkle s1">🍃</span><span class="wipe-sparkle s2">🌿</span>' : '<span class="wipe-sparkle s1">★</span><span class="wipe-sparkle s2">⚡</span>');
    return '<div class="wipe-badge wipe-badge-' + w + '">' + sparkles +
      '<div class="wipe-photo-medallion">' +
        '<img src="' + d.worldPhoto + '" alt="" class="wipe-world-photo" style="object-position:' + d.worldPhotoPos + '" />' +
        '<img src="' + d.portrait + '" alt="" class="wipe-char-photo" style="object-position:' + d.portraitPos + '" />' +
      '</div>' +
      '<p class="wipe-label">' + escapeHtml(tr(SITE_TEXT.enteringWorld, lang).replace('{world}', tr(d.name, lang))) + '</p></div>';
  }

  function favButtonHtml(recipeId, isFav, lang) {
    var label = isFav ? tr(SITE_TEXT.removeFavorite, lang) : tr(SITE_TEXT.saveFavorite, lang);
    return '<button type="button" class="fav-btn' + (isFav ? ' is-fav' : '') + '" data-fav-id="' + escapeHtml(recipeId) + '" aria-pressed="' + String(isFav) + '" aria-label="' + escapeHtml(label) + '" title="' + escapeHtml(label) + '">' +
      '<span aria-hidden="true">' + (isFav ? '♥' : '♡') + '</span></button>';
  }

  function renderWorlds(ctx) {
    var lang = ctx.lang;
    var activeWorld = WORLDS.indexOf(ctx.world) >= 0 ? ctx.world : 'disney';
    var wd = WORLD_INFO[activeWorld];
    var worldRecipes = (ctx.catalog || []).filter(function (r) { return worldOf(r) === activeWorld; });
    var heroPreviews = worldRecipes.slice(0, 2);
    var tasting = worldRecipes.slice(0, 4);
    var flagged = flaggedCatalogKeys(ctx.allergies);
    var favs = ctx.favorites || [];
    var firstQuote = tr(wd.quotes[0], lang);

    var miniCards = heroPreviews.map(function (r, idx) {
      return '<a href="#recipe/' + r.id + '" class="hero-mini-dish hero-mini-dish-' + idx + '">' +
        '<img src="assets/recipe-photos/' + r.id + '.webp" alt="' + escapeHtml(r.title[lang] || r.title.en) + '" loading="lazy" />' +
        '<span>' + escapeHtml(r.title[lang] || r.title.en) + '</span></a>';
    }).join('');

    var cards = WORLDS.map(function (w) {
      var d = WORLD_INFO[w];
      var isActive = w === activeWorld;
      var count = (ctx.catalog || []).filter(function (r) { return worldOf(r) === w; }).length;
      var topBadge = isActive
        ? '<span class="world-status-pill is-active"><span aria-hidden="true">' + d.icon + '</span> ' + escapeHtml(tr(SITE_TEXT.activeTheme, lang)) + '</span>'
        : '<span class="world-status-pill">' + escapeHtml(tr(d.icon, lang) || d.icon) + ' ' + escapeHtml(tr(d.name, lang)) + '</span>';
      var primaryAction = isActive
        ? '<a href="#recipes/' + w + '" class="world-switch-btn is-current-cta">' + escapeHtml(tr(SITE_TEXT.exploreWorldRecipes, lang).replace('{world}', tr(d.name, lang))) + ' <span aria-hidden="true" class="dir-arrow">→</span></a>'
        : '<button type="button" class="world-switch-btn" data-switch-world="' + w + '">' + escapeHtml(tr(SITE_TEXT.enterWorld, lang)) + '</button>';

      return '<article class="world-card world-card-' + w + (isActive ? ' is-active-world' : '') + '" data-world-card="' + w + '" data-tilt>' +
        (w === 'cartoon' ? '<div class="cn-checker" aria-hidden="true"></div>' : '') +
        '<div class="world-card-photo">' +
          '<img src="' + d.worldPhoto + '" alt="' + escapeHtml(tr(d.name, lang)) + '" style="object-position:' + d.worldPhotoPos + '" loading="lazy" />' +
          '<div class="world-card-photo-scrim" aria-hidden="true"></div>' +
          topBadge +
        '</div>' +
        '<div class="world-card-avatar-wrap">' +
          '<img src="' + d.portrait + '" alt="' + escapeHtml(tr(d.helper, lang)) + '" class="world-card-avatar" style="object-position:' + d.portraitPos + '" loading="lazy" />' +
        '</div>' +
        '<div class="world-card-body">' +
          '<h3 class="world-card-title">' + escapeHtml(tr(d.name, lang)) + '</h3>' +
          '<p class="world-card-tagline">' + escapeHtml(tr(d.tagline, lang)) + '</p>' +
          '<p class="world-card-meta">' + count + ' ' + escapeHtml(tr(SITE_TEXT.recipesCount, lang)) + ' · ' + escapeHtml(tr(d.helper, lang)) + '</p>' +
          '<div class="world-card-actions">' +
            primaryAction +
            '<a href="#kitchen/' + w + '" class="world-card-kitchen-link" data-nav-world="' + w + '">' + escapeHtml(tr(SITE_TEXT.enterKitchen360, lang)) + '</a>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');

    var tastingCards = tasting.map(function (r) {
      var adaptCount = (r.ingredients || []).filter(function (ing) { return adaptIngredient(ing, ctx.allergies, lang).adapted; }).length;
      var present = baseAllergens(r);
      var isFav = favs.indexOf(r.id) >= 0;
      var badges = '';
      if (adaptCount > 0) {
        badges += '<span class="cat-tag cat-swap"><span aria-hidden="true">⇄</span> ' + escapeHtml(tr(SITE_TEXT.adaptedCardChip, lang).replace('{n}', adaptCount)) + '</span>';
      } else if (!present.length) {
        badges += '<span class="cat-tag cat-ok"><span aria-hidden="true">◇</span> ' + escapeHtml(tr(SITE_TEXT.allergyFriendly, lang)) + '</span>';
      } else {
        present.slice(0, 2).forEach(function (k) { badges += allergenBadge(k, lang, !!flagged[k]); });
      }
      return '<article class="tasting-card tasting-card-' + activeWorld + '">' +
        '<div class="card-media-wrap">' +
          '<a href="#recipe/' + r.id + '" class="tasting-img-link">' +
            '<img src="assets/recipe-photos/' + r.id + '.webp" alt="' + escapeHtml(r.title[lang] || r.title.en) + '" loading="lazy" />' +
          '</a>' +
          favButtonHtml(r.id, isFav, lang) +
        '</div>' +
        '<div class="tasting-body">' +
          '<h3 class="tasting-title">' + escapeHtml(r.title[lang] || r.title.en) + '</h3>' +
          '<p class="tasting-src"><bdi>' + escapeHtml(tr(r.source, lang)) + '</bdi></p>' +
          (r.story ? '<p class="scene-chip"><span aria-hidden="true">🎬</span> <bdi>' + escapeHtml(tr(r.story.moment, lang)) + '</bdi></p>' : '') +
          '<div class="tasting-facts"><span>◷ <bdi>' + escapeHtml(tr(r.time, lang)) + '</bdi></span><span>◇ ' + escapeHtml(tr(DIFF_MAP[r.difficulty], lang)) + '</span></div>' +
          '<div class="tag-row">' + badges + '</div>' +
          '<a href="#recipe/' + r.id + '" class="tasting-cta">' + escapeHtml(tr(SITE_TEXT.viewRecipe, lang)) + ' <span aria-hidden="true" class="dir-arrow">→</span></a>' +
        '</div>' +
      '</article>';
    }).join('');

    return '<div class="figma-wrap worlds-main-wrap">' +
      '<section class="world-hero world-hero-' + activeWorld + '" aria-labelledby="home-heading">' +
        (activeWorld === 'cartoon' ? '<div class="cn-checker cn-checker-top" aria-hidden="true"></div>' : '') +
        '<div class="world-hero-decor" aria-hidden="true">' +
          '<span class="hero-spark sp-1"></span><span class="hero-spark sp-2"></span><span class="hero-spark sp-3"></span><span class="hero-spark sp-4"></span>' +
        '</div>' +
        '<div class="world-hero-inner">' +
          '<div class="world-hero-copy">' +
            '<p class="world-hero-eyebrow"><span aria-hidden="true">' + wd.icon + '</span> ' + escapeHtml(tr(wd.eyebrow, lang)) + '</p>' +
            '<h1 id="home-heading" class="world-hero-heading" tabindex="-1">' + escapeHtml(tr(wd.heroTitle, lang)) + '</h1>' +
            '<p class="world-hero-lead">' + escapeHtml(tr(wd.heroCopy, lang)) + '</p>' +
            '<div class="hero-companion" id="hero-companion">' +
              '<button type="button" class="companion-avatar-btn" id="companion-avatar-btn" aria-label="' + escapeHtml(tr(wd.helper, lang) + ' — ' + tr(SITE_TEXT.nextTip, lang)) + '">' +
                '<img src="' + wd.portrait + '" alt="' + escapeHtml(tr(wd.helper, lang)) + '" style="object-position:' + wd.portraitPos + '" />' +
                '<span class="companion-spark-pip" aria-hidden="true">💬</span>' +
              '</button>' +
              '<div class="companion-bubble">' +
                '<div class="companion-top">' +
                  '<strong>' + escapeHtml(tr(wd.helper, lang)) + '</strong>' +
                  '<div class="companion-mini-btns">' +
                    '<button type="button" class="companion-chip-btn" id="companion-next-tip">' + escapeHtml(tr(SITE_TEXT.nextTip, lang)) + ' ✨</button>' +
                    '<button type="button" class="companion-chip-btn companion-speak-btn" id="companion-speak-btn" aria-label="' + escapeHtml(tr(SITE_TEXT.readAloud, lang)) + '">🔊</button>' +
                  '</div>' +
                '</div>' +
                '<p class="companion-quote" id="companion-quote">' + escapeHtml(firstQuote) + '</p>' +
              '</div>' +
            '</div>' +
            '<div class="hero-actions">' +
              '<a href="#recipes/' + activeWorld + '" class="ui-btn ui-btn-primary">' + escapeHtml(tr(SITE_TEXT.exploreWorldRecipes, lang).replace('{world}', tr(wd.name, lang))) + ' <span aria-hidden="true" class="dir-arrow">→</span></a>' +
              '<a href="#kitchen/' + activeWorld + '" class="ui-btn ui-btn-secondary">' + escapeHtml(tr(SITE_TEXT.enterKitchen360, lang)) + '</a>' +
              '<button type="button" class="ui-btn ui-btn-surprise" id="btn-surprise-dish">🎲 ' + escapeHtml(tr(SITE_TEXT.surpriseDish, lang)) + '</button>' +
              '<button type="button" class="ui-btn ui-btn-soft" id="hero-allergy-btn">' + escapeHtml(tr(SITE_TEXT.allergyBtn, lang)) + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="world-hero-visual">' +
            '<div class="hero-world-frame" data-tilt>' +
              '<img src="' + wd.worldPhoto + '" alt="' + escapeHtml(tr(wd.name, lang)) + '" class="hero-world-photo" style="object-position:' + wd.worldPhotoPos + '" />' +
              '<span class="hero-world-badge">' + escapeHtml(wd.icon + ' ' + tr(wd.name, lang)) + '</span>' +
              '<div class="hero-world-sheen" aria-hidden="true"></div>' +
            '</div>' +
            miniCards +
          '</div>' +
        '</div>' +
      '</section>' +
      '<section class="worlds-section glass-panel" aria-labelledby="world-heading">' +
        '<div class="worlds-section-head">' +
          '<h2 id="world-heading" class="worlds-section-title">' + escapeHtml(tr(SITE_TEXT.pickWorld, lang)) + '</h2>' +
          '<p class="worlds-section-hint">' + escapeHtml(tr(SITE_TEXT.switchHint, lang)) + '</p>' +
        '</div>' +
        '<div class="worlds-grid">' + cards + '</div>' +
      '</section>' +
      '<section class="world-tasting-section glass-panel" aria-labelledby="tasting-heading">' +
        '<div class="tasting-head">' +
          '<h2 id="tasting-heading" class="tasting-heading">' + escapeHtml(tr(SITE_TEXT.tastingMenuTitle, lang).replace('{world}', tr(wd.name, lang))) + '</h2>' +
          '<a href="#recipes/' + activeWorld + '" class="tasting-all-link">' + escapeHtml(tr(SITE_TEXT.seeAllRecipes, lang).replace('{world}', tr(wd.name, lang))) + ' <span aria-hidden="true" class="dir-arrow">→</span></a>' +
        '</div>' +
        '<div class="tasting-grid">' + tastingCards + '</div>' +
      '</section>' +
    '</div>';
  }

  function allergenBadge(key, lang, warn) {
    var info = ALLERGEN_LABELS[key];
    if (!info) return '';
    return '<span class="cat-tag ' + (warn ? 'cat-caution' : 'cat-pass') + '"><span aria-hidden="true">' + (warn ? '⚠' : info.icon) + '</span> ' +
      (warn ? escapeHtml(tr(SITE_TEXT.contains, lang)) + ' ' : '') + escapeHtml(info[lang] || info.en) + '</span>';
  }

  function renderRecipes(ctx, part) {
    var lang = ctx.lang;
    var selected = WORLDS.indexOf(part) >= 0 ? part : (ctx.world || 'disney');
    var w = WORLD_INFO[selected];
    var flagged = flaggedCatalogKeys(ctx.allergies);
    var favs = ctx.favorites || [];
    var list = ctx.catalog.filter(function (r) { return worldOf(r) === selected; });
    var favCount = list.filter(function (r) { return favs.indexOf(r.id) >= 0; }).length;

    var tabs = WORLDS.map(function (id) {
      return '<a href="#recipes/' + id + '" data-world="' + id + '" class="cat-tab cat-tab-' + id + (selected === id ? ' is-selected' : '') + '"' +
        (selected === id ? ' aria-current="page"' : '') + '>' + escapeHtml(tr(WORLD_INFO[id].name, lang)) + '</a>';
    }).join('');

    var filterChips = [
      { id: 'all', label: tr(SITE_TEXT.filterAll, lang) },
      { id: 'easy', label: tr(SITE_TEXT.filterEasy, lang) },
      { id: 'medium', label: tr(SITE_TEXT.filterMedium, lang) },
      { id: 'safe', label: '◇ ' + tr(SITE_TEXT.filterSafe, lang) },
      { id: 'fav', label: '♥ ' + tr(SITE_TEXT.favorites, lang) + ' (' + favCount + ')' }
    ].map(function (f) {
      return '<button type="button" class="filter-chip' + (f.id === 'all' ? ' is-active' : '') + '" data-filter="' + f.id + '" aria-pressed="' + (f.id === 'all') + '">' + escapeHtml(f.label) + '</button>';
    }).join('');

    var cards = list.map(function (r) {
      var present = baseAllergens(r);
      var isFav = favs.indexOf(r.id) >= 0;
      var adaptCount = (r.ingredients || []).filter(function (ing) { return adaptIngredient(ing, ctx.allergies, lang).adapted; }).length;
      var badges = '';
      if (adaptCount > 0) {
        badges += '<span class="cat-tag cat-swap"><span aria-hidden="true">⇄</span> ' + escapeHtml(tr(SITE_TEXT.adaptedCardChip, lang).replace('{n}', adaptCount)) + '</span>';
      }
      if (!present.length && !adaptCount) {
        badges += '<span class="cat-tag cat-ok"><span aria-hidden="true">◇</span> ' + escapeHtml(tr(SITE_TEXT.allergyFriendly, lang)) + '</span>';
      }
      present.forEach(function (k) { badges += allergenBadge(k, lang, !!flagged[k]); });
      return '<article class="recipe-card" data-recipe-id="' + r.id + '" data-difficulty="' + r.difficulty.toLowerCase() + '" data-safe="' + String(!present.length) + '" data-fav="' + String(isFav) + '">' +
        '<div class="card-media-wrap">' +
          '<img src="assets/recipe-photos/' + r.id + '.webp" alt="' + escapeHtml(r.title[lang] || r.title.en) + '" class="recipe-card-img" loading="lazy" />' +
          favButtonHtml(r.id, isFav, lang) +
        '</div>' +
        '<h3 class="recipe-card-title">' + escapeHtml(r.title[lang] || r.title.en) + '</h3>' +
        '<p class="recipe-card-src">' + escapeHtml(tr(SITE_TEXT.from, lang)) + ' <bdi>' + escapeHtml(tr(r.source, lang)) + '</bdi></p>' +
        (r.story ? '<p class="scene-chip"><span aria-hidden="true">🎬</span> <bdi>' + escapeHtml(tr(r.story.moment, lang)) + '</bdi></p>' : '') +
        '<ul class="recipe-facts"><li>◷ <strong>' + escapeHtml(tr(SITE_TEXT.time, lang)) + ':</strong> <bdi>' + escapeHtml(tr(r.time, lang)) + '</bdi></li>' +
        '<li>◎ <strong>' + escapeHtml(tr(SITE_TEXT.servings, lang)) + ':</strong> <bdi>' + escapeHtml(tr(r.servings, lang)) + '</bdi></li>' +
        '<li>◇ <strong>' + escapeHtml(tr(SITE_TEXT.difficulty, lang)) + ':</strong> ' + escapeHtml(tr(DIFF_MAP[r.difficulty], lang)) + '</li></ul>' +
        '<div class="tag-row">' + badges + '</div>' +
        '<a href="#recipe/' + r.id + '" class="cat-primary cat-primary-' + selected + '">' + escapeHtml(tr(SITE_TEXT.viewRecipe, lang)) + '</a></article>';
    }).join('');

    return '<div class="figma-wrap catalog-wrap">' +
      '<header class="catalog-header glass-panel"><p class="catalog-eyebrow">' + escapeHtml(tr(SITE_TEXT.bookEyebrow, lang)) + '</p>' +
      '<h1 class="catalog-title" id="page-heading" tabindex="-1">' + escapeHtml(tr(SITE_TEXT.bookTitle, lang)) + '</h1><p class="figma-copy">' + escapeHtml(tr(SITE_TEXT.bookCopy, lang)) + '</p>' +
      '<nav class="cat-tabs" aria-label="' + escapeHtml(tr(SITE_TEXT.recipeWorldsNav, lang)) + '">' + tabs + '<button type="button" class="cat-tab" id="recipes-allergy-btn">' + escapeHtml(tr(SITE_TEXT.allergyBtn, lang)) + '</button></nav></header>' +
      '<section class="catalog-shelf catalog-shelf-' + selected + '">' +
        (selected === 'cartoon' ? '<div class="cn-checker cn-checker-top" aria-hidden="true"></div>' : '') +
        '<div class="catalog-shelf-inner"><div class="shelf-head">' +
          '<img src="' + w.worldPhoto + '" alt="" class="shelf-world-thumb" style="object-position:' + w.worldPhotoPos + '" />' +
          '<img src="' + w.portrait + '" alt="' + escapeHtml(tr(w.helper, lang)) + '" class="shelf-helper-avatar" style="object-position:' + w.portraitPos + '" />' +
          '<h2>' + escapeHtml(tr(w.name, lang)) + '</h2><span class="shelf-count">' + list.length + ' ' + escapeHtml(tr(SITE_TEXT.recipesCount, lang)) + '</span></div>' +
          '<div class="recipe-filter-bar" role="group" aria-label="' + escapeHtml(tr(SITE_TEXT.filterRecipesLabel, lang)) + '">' + filterChips + '</div>' +
          '<div class="recipe-grid">' + cards + '</div>' +
          '<p class="recipe-filter-empty" id="recipe-filter-empty" hidden>' + escapeHtml(tr(SITE_TEXT.noFilterMatch, lang)) + '</p>' +
        '</div></section></div>';
  }

  function renderRecipeDetail(ctx, recipeId) {
    var lang = ctx.lang;
    var recipe = ctx.catalog.find(function (r) { return r.id === recipeId; });
    if (!recipe) return renderRecipes(ctx, 'disney');

    var w = worldOf(recipe);
    var prefs = ctx.allergies || [];
    var wantHalal = prefs.indexOf('halal') >= 0;
    var flagged = flaggedCatalogKeys(prefs);
    var present = baseAllergens(recipe);

    // Pre-compute automatic personalized swaps for every ingredient
    var adaptedList = recipe.ingredients.map(function (ing) {
      return { ing: ing, adapt: adaptIngredient(ing, prefs, lang) };
    });
    var activeSwaps = adaptedList.filter(function (x) { return x.adapt.adapted; });

    var prefBanner = '';
    if (prefs.length > 0) {
      var prefNames = prefs.map(function (p) { return tr(PREF_LABELS[p], lang) || p; }).join(', ');
      prefBanner = '<aside class="pref-adapted-banner" role="status">' +
        '<div class="pref-adapted-text">' +
          '<strong><span aria-hidden="true">⇄</span> ' + escapeHtml(tr(SITE_TEXT.adaptedBannerTitle, lang)) + ' ' + escapeHtml(prefNames) + '</strong>' +
          '<p>' + escapeHtml(tr(SITE_TEXT.adaptedBannerSub, lang)) + '</p>' +
        '</div>' +
        '<button type="button" class="ui-btn ui-btn-secondary" id="btn-edit-prefs">' + escapeHtml(tr(SITE_TEXT.editPrefs, lang)) + '</button>' +
      '</aside>';
    }

    var ingHtml = adaptedList.map(function (entry, i) {
      var ing = entry.ing;
      var a = entry.adapt;
      if (a.adapted) {
        return '<li><label class="ing-check is-adapted">' +
          '<span class="ing-check-main"><input type="checkbox" class="ing-cb" data-idx="' + i + '" />' +
            '<span class="ing-adapted-stack"><strong>' + escapeHtml(a.text) + '</strong>' +
              '<small class="ing-replaces">' + escapeHtml(tr(SITE_TEXT.replacesLabel, lang)) + ': <bdi>' + escapeHtml(a.original) + '</bdi></small>' +
            '</span></span>' +
          '<span class="cat-tag cat-swap"><span aria-hidden="true">⇄</span> ' + escapeHtml(tr(SITE_TEXT.adaptedFor, lang) + ' ' + a.reasons.join(' / ')) + '</span>' +
        '</label></li>';
      }
      var tags = (ing.allergens || []).map(function (k) { return allergenBadge(k, lang, !!flagged[k]); }).join('');
      return '<li><label class="ing-check">' +
        '<span class="ing-check-main"><input type="checkbox" class="ing-cb" data-idx="' + i + '" /> <bdi>' + escapeHtml(tr(ing.item, lang)) + '</bdi></span>' +
        (tags ? '<span class="tag-row">' + tags + '</span>' : '') + '</label></li>';
    }).join('');

    var stepsHtml = recipe.steps.map(function (s, i) {
      var matchedSwaps = activeSwaps.filter(function (sw) {
        return sw.adapt.keyword && new RegExp('\\b' + sw.adapt.keyword, 'i').test(enText(s.text));
      });
      var swapNotes = matchedSwaps.map(function (sw) {
        return '<div class="step-swap-note"><span aria-hidden="true">⇄</span> ' + escapeHtml(tr(SITE_TEXT.usingAltStep, lang)) + ' <strong>' + escapeHtml(sw.adapt.text) + '</strong></div>';
      }).join('');
      var helperName = tr(WORLD_INFO[w].helper, lang);
      var speakLbl = tr(SITE_TEXT.listenStep, lang).replace('{helper}', helperName).replace('{n}', String(i + 1));
      return '<li class="step-card' + (s.adultOnly ? ' is-adult' : '') + '">' +
        '<span class="step-num" aria-hidden="true">' + (i + 1) + '</span>' +
        '<div class="step-card-body">' + (s.adultOnly ? '<span class="cat-tag cat-caution"><span aria-hidden="true">⚠</span> ' + escapeHtml(tr(SITE_TEXT.adult, lang)) + '</span>' : '') +
        '<p><bdi>' + escapeHtml(tr(s.text, lang)) + '</bdi></p>' + swapNotes + '</div>' +
        '<button type="button" class="step-speak-btn" data-step-idx="' + i + '" aria-label="' + escapeHtml(speakLbl) + '" title="' + escapeHtml(speakLbl) + '"><span aria-hidden="true">🔊</span></button></li>';
    }).join('');

    var allergenHtml = present.length
      ? present.map(function (k) { return allergenBadge(k, lang, !!flagged[k]); }).join('')
      : '<span>' + escapeHtml(tr(SITE_TEXT.noneListed, lang)) + '</span>';
    var mayHtml = recipe.mayContain && recipe.mayContain.length
      ? '<ul class="detail-list">' + recipe.mayContain.map(function (m) { return '<li><bdi>' + escapeHtml(tr(m, lang)) + '</bdi></li>'; }).join('') + '</ul>'
      : '<p>' + escapeHtml(tr(SITE_TEXT.noChecks, lang)) + '</p>';

    return '<article class="figma-wrap detail-wrap glass-panel">' +
      '<nav class="detail-crumb"><a href="#recipes/' + w + '">' + escapeHtml(tr(SITE_TEXT.bookTitle, lang)) + ' · ' + escapeHtml(tr(WORLD_INFO[w].name, lang)) + '</a></nav>' +
      prefBanner +
      '<div class="detail-hero">' +
        '<img src="assets/recipe-photos/' + recipe.id + '.webp" alt="' + escapeHtml(recipe.title[lang] || recipe.title.en) + '" class="detail-img" />' +
        '<div>' +
          (wantHalal ? '<span class="cat-tag cat-ok"><span aria-hidden="true">☪️</span> ' + escapeHtml(tr(SITE_TEXT.halal, lang)) + '</span>' : '') +
          '<h1 class="detail-title" id="page-heading" tabindex="-1">' + escapeHtml(recipe.title[lang] || recipe.title.en) + '</h1>' +
          '<p class="recipe-card-src">' + escapeHtml(tr(SITE_TEXT.from, lang)) + ' <bdi>' + escapeHtml(tr(recipe.source, lang)) + '</bdi></p>' +
          (recipe.story ? '' : '<p class="figma-copy"><bdi>' + escapeHtml(tr(recipe.scene, lang)) + '</bdi></p>') +
          '<ul class="recipe-facts"><li>◷ <strong>' + escapeHtml(tr(SITE_TEXT.time, lang)) + ':</strong> <bdi>' + escapeHtml(tr(recipe.time, lang)) + '</bdi></li>' +
          '<li>◎ <strong>' + escapeHtml(tr(SITE_TEXT.servings, lang)) + ':</strong> <bdi>' + escapeHtml(tr(recipe.servings, lang)) + '</bdi></li>' +
          '<li>◇ <strong>' + escapeHtml(tr(SITE_TEXT.difficulty, lang)) + ':</strong> ' + escapeHtml(tr(DIFF_MAP[recipe.difficulty], lang)) + '</li></ul>' +
          '<div class="detail-cta-row"><button type="button" class="cat-primary cat-primary-' + w + '" id="btn-detail-cook">' + escapeHtml(tr(SITE_TEXT.startCooking, lang)) + '</button>' +
          '<a href="#kitchen/' + w + '" class="cat-secondary">' + escapeHtml(tr(SITE_TEXT.practice360, lang)) + '</a>' +
          favButtonHtml(recipe.id, (ctx.favorites || []).indexOf(recipe.id) >= 0, lang) + '</div>' +
        '</div></div>' +
      storyPanel(recipe, w, lang) +
      '<div class="detail-boxes">' +
        '<section class="detail-box detail-box-' + w + '"><h2>' + escapeHtml(tr(SITE_TEXT.allergens, lang)) + '</h2>' +
          '<p><strong>' + escapeHtml(tr(SITE_TEXT.contains, lang)) + ':</strong></p><div class="tag-row">' + allergenHtml + '</div>' +
          '<p><strong>' + escapeHtml(tr(SITE_TEXT.mayContain, lang)) + '</strong></p>' + mayHtml +
          '<p>' + escapeHtml(tr(SITE_TEXT.parentNote, lang)) + '</p>' +
          '<button type="button" class="cat-primary cat-primary-' + w + '" id="btn-detail-swaps">' + escapeHtml(tr(SITE_TEXT.swapsBtn, lang)) + '</button></section>' +
        '<div class="detail-side-boxes">' +
          (wantHalal ? '<section class="detail-box detail-box-ok"><h2>' + escapeHtml(tr(SITE_TEXT.halal, lang)) + '</h2><p><bdi>' + escapeHtml(tr(recipe.halal, lang) || tr(SITE_TEXT.halalDefaultNote, lang)) + '</bdi></p></section>' : '') +
          (recipe.safety ? '<section class="detail-box detail-box-warn"><h2><span aria-hidden="true">⚠ </span>' + escapeHtml(tr(SITE_TEXT.safetyFirst, lang)) + '</h2><p><bdi>' + escapeHtml(tr(recipe.safety, lang)) + '</bdi></p></section>' : '') +
        '</div></div>' +
      '<section class="detail-section"><div class="ing-head"><h2>' + escapeHtml(tr(SITE_TEXT.ingredients, lang)) + '</h2><span id="ing-count" role="status">' + escapeHtml(tr(SITE_TEXT.checkedStatus, lang).replace('{c}', '0').replace('{t}', recipe.ingredients.length)) + '</span></div>' +
        '<div class="ing-progress-track" aria-hidden="true"><div class="ing-progress-fill" id="ing-progress-fill"></div></div>' +
        '<p class="ing-done-banner" id="ing-done-banner" role="status" hidden>🎉 ' + escapeHtml(tr(SITE_TEXT.allCheckedMsg, lang)) + '</p>' +
        '<ul class="ing-list">' + ingHtml + '</ul></section>' +
      '<section class="detail-section"><h2>' + escapeHtml(tr(SITE_TEXT.steps, lang)) + '</h2><ol class="step-list">' + stepsHtml + '</ol></section></article>';
  }

  function storyPanel(recipe, w, lang) {
    var st = recipe.story;
    if (!st) return '';
    var d = WORLD_INFO[w];
    return '<section class="story-card story-card-' + w + '" aria-labelledby="story-heading">' +
      '<div class="story-media">' +
        '<img src="' + d.worldPhoto + '" alt="" class="story-bg" style="object-position:' + d.worldPhotoPos + '" />' +
        '<img src="assets/recipe-photos/' + recipe.id + '.webp" alt="" class="story-dish" />' +
        '<span class="story-clapper" aria-hidden="true">🎬</span>' +
      '</div>' +
      '<div class="story-body">' +
        '<p class="story-eyebrow">' + escapeHtml(tr(SITE_TEXT.storyTitle, lang)) + '</p>' +
        '<h2 id="story-heading" class="story-moment"><bdi>' + escapeHtml(tr(st.moment, lang)) + '</bdi></h2>' +
        '<p class="story-source"><bdi>' + escapeHtml(tr(recipe.source, lang)) + '</bdi> · <bdi>' + escapeHtml(tr(st.where, lang)) + '</bdi></p>' +
        '<p class="story-text"><bdi>' + escapeHtml(tr(st.text, lang)) + '</bdi></p>' +
        (st.lookFor ? '<p class="story-lookfor"><strong><span aria-hidden="true">👀</span> ' + escapeHtml(tr(SITE_TEXT.lookFor, lang)) + ':</strong> <bdi>' + escapeHtml(tr(st.lookFor, lang)) + '</bdi></p>' : '') +
      '</div>' +
    '</section>';
  }

  function minutesOf(timeStr) {
    var s = enText(timeStr).toLowerCase();
    var h = s.match(/(\d+(?:[.,]\d+)?)\s*h/); var m = s.match(/(\d+)\s*min/);
    var total = (h ? parseFloat(h[1].replace(',', '.')) * 60 : 0) + (m ? parseInt(m[1], 10) : 0);
    return total || 9999;
  }

  function savedCardHtml(r, ctx) {
    var lang = ctx.lang;
    var w = worldOf(r);
    var d = WORLD_INFO[w];
    return '<article class="saved-card saved-card-' + w + '" data-recipe-id="' + r.id + '">' +
      '<a href="#recipe/' + r.id + '" class="saved-card-media">' +
        '<img src="assets/recipe-photos/' + r.id + '.webp" alt="" loading="lazy" />' +
        '<span class="saved-world-pill"><span aria-hidden="true">' + d.icon + '</span> ' + escapeHtml(tr(d.name, lang)) + '</span>' +
      '</a>' +
      favButtonHtml(r.id, true, lang) +
      '<div class="saved-card-body">' +
        '<h3 class="saved-card-title"><a href="#recipe/' + r.id + '">' + escapeHtml(r.title[lang] || r.title.en) + '</a></h3>' +
        '<p class="recipe-card-src"><bdi>' + escapeHtml(tr(r.source, lang)) + '</bdi></p>' +
        (r.story ? '<p class="scene-chip"><span aria-hidden="true">🎬</span> <bdi>' + escapeHtml(tr(r.story.moment, lang)) + '</bdi></p>' : '') +
        '<div class="tasting-facts"><span>◷ <bdi>' + escapeHtml(tr(r.time, lang)) + '</bdi></span><span>◇ ' + escapeHtml(tr(DIFF_MAP[r.difficulty], lang)) + '</span></div>' +
      '</div>' +
    '</article>';
  }

  function renderSaved(ctx, sortMode) {
    var lang = ctx.lang;
    var favs = ctx.favorites || [];
    var list = favs.map(function (id) { return ctx.catalog.find(function (r) { return r.id === id; }); }).filter(Boolean);
    var mode = ['world', 'recent', 'quick'].indexOf(sortMode) >= 0 ? sortMode : 'world';

    var head = '<header class="catalog-header glass-panel saved-header">' +
      '<p class="catalog-eyebrow"><span aria-hidden="true">♥</span> ' + escapeHtml(tr(SITE_TEXT.savedEyebrow, lang)) + '</p>' +
      '<h1 class="catalog-title" id="page-heading" tabindex="-1">' + escapeHtml(tr(SITE_TEXT.savedTitle, lang)) + '</h1>' +
      '<p class="figma-copy">' + escapeHtml(tr(SITE_TEXT.savedCopy, lang)) + '</p></header>';

    if (!list.length) {
      return '<div class="figma-wrap catalog-wrap saved-wrap">' + head +
        '<section class="saved-empty glass-panel">' +
          '<div class="saved-empty-art" aria-hidden="true"><span class="saved-empty-heart">♡</span><span class="saved-empty-book">📖</span></div>' +
          '<h2>' + escapeHtml(tr(SITE_TEXT.savedEmptyTitle, lang)) + '</h2>' +
          '<p>' + escapeHtml(tr(SITE_TEXT.savedEmptyCopy, lang)) + '</p>' +
          '<a href="#recipes" class="ui-btn ui-btn-primary">' + escapeHtml(tr(SITE_TEXT.browseRecipes, lang)) + ' <span aria-hidden="true" class="dir-arrow">→</span></a>' +
        '</section></div>';
    }

    var sortBar = '<div class="saved-toolbar"><span class="shelf-count" aria-live="polite">' + escapeHtml(tr(SITE_TEXT.savedCount, lang).replace('{n}', list.length)) + '</span>' +
      '<div class="recipe-filter-bar saved-sort" role="group" aria-label="' + escapeHtml(tr(SITE_TEXT.sortLabel, lang)) + '">' +
      [['world', SITE_TEXT.sortWorld], ['recent', SITE_TEXT.sortRecent], ['quick', SITE_TEXT.sortQuick]].map(function (o) {
        var on = o[0] === mode;
        return '<button type="button" class="filter-chip' + (on ? ' is-active' : '') + '" data-saved-sort="' + o[0] + '" aria-pressed="' + on + '">' + escapeHtml(tr(o[1], lang)) + '</button>';
      }).join('') + '</div></div>';

    var body = '';
    if (mode === 'world') {
      WORLDS.forEach(function (w) {
        var inWorld = list.filter(function (r) { return worldOf(r) === w; });
        if (!inWorld.length) return;
        var d = WORLD_INFO[w];
        body += '<section class="saved-group saved-group-' + w + '" aria-labelledby="saved-h-' + w + '">' +
          '<div class="saved-group-head"><img src="' + d.portrait + '" alt="" class="saved-group-avatar" style="object-position:' + d.portraitPos + '" />' +
          '<h2 id="saved-h-' + w + '">' + escapeHtml(tr(d.name, lang)) + '</h2><span class="shelf-count">' + inWorld.length + '</span></div>' +
          '<div class="saved-grid">' + inWorld.map(function (r) { return savedCardHtml(r, ctx); }).join('') + '</div></section>';
      });
    } else {
      var sorted = list.slice();
      if (mode === 'recent') sorted.reverse();
      else sorted.sort(function (a, b) { return minutesOf(a.time) - minutesOf(b.time); });
      body = '<div class="saved-grid saved-grid-flat">' + sorted.map(function (r) { return savedCardHtml(r, ctx); }).join('') + '</div>';
    }
    return '<div class="figma-wrap catalog-wrap saved-wrap">' + head + '<div class="glass-panel saved-body">' + sortBar + body + '</div></div>';
  }

  function renderAbout(ctx) {
    var lang = ctx.lang;
    var helpers = WORLDS.map(function (w) {
      var d = WORLD_INFO[w];
      return '<li><a href="#kitchen/' + w + '" data-world="' + w + '" class="helper-chip"><img src="' + d.portrait + '" alt="" class="helper-chip-img" /><span>' + escapeHtml(tr(d.helper, lang)) + ' · ' + escapeHtml(tr(d.name, lang)) + '</span></a></li>';
    }).join('');
    return '<section class="figma-wrap about-wrap glass-panel"><div class="about-grid"><div>' +
      '<p class="figma-eye">' + escapeHtml(tr(SITE_TEXT.siteName, lang)) + '</p>' +
      '<h1 class="hero-heading" id="page-heading" tabindex="-1">' + escapeHtml(tr(SITE_TEXT.aboutTitle, lang)) + '</h1>' +
      '<p class="figma-copy hero-lead">' + escapeHtml(tr(SITE_TEXT.aboutCopy, lang)) + '</p>' +
      '<h2 class="about-sub">' + escapeHtml(tr(SITE_TEXT.meetHelpers, lang)) + '</h2><ul class="helper-chip-list">' + helpers + '</ul></div>' +
      '<div class="wand-card"><div class="wand-art" aria-hidden="true">' +
        '<img src="assets/figma/60e727c4ac4df69c.svg" class="wand-medallion" alt="" /><img src="assets/figma/e7349325d50d1a67.svg" class="wand-handle" alt="" />' +
        '<img src="assets/figma/e00bfbf823ded20f.svg" class="wand-star" alt="" /><img src="assets/figma/aa6d23f18bde1d75.svg" class="wand-g1" alt="" />' +
        '<img src="assets/figma/75692e3f676b648b.svg" class="wand-g2" alt="" /><img src="assets/figma/35205c2c8bbdf9c3.svg" class="wand-g3" alt="" />' +
        '<img src="assets/figma/5c21ee5773e4f1d7.svg" class="wand-g4" alt="" /></div><p class="wand-label">' + escapeHtml(tr(SITE_TEXT.wandCaption, lang)) + '</p></div></div></section>';
  }

  function openSwapsModal(recipe, ctx) {
    var html = '<p>' + escapeHtml(tr(SITE_TEXT.parentNote, ctx.lang)) + '</p>';
    if (recipe.swaps && recipe.swaps.length) {
      html += '<ul class="detail-list">' + recipe.swaps.map(function (s) { return '<li><bdi>' + escapeHtml(tr(s, ctx.lang)) + '</bdi></li>'; }).join('') + '</ul>';
    } else html += '<p>' + escapeHtml(tr(SITE_TEXT.noSwaps, ctx.lang)) + '</p>';
    ctx.openSiteModal(tr(SITE_TEXT.swapsBtn, ctx.lang), html);
  }

  function openCookModal(recipe, ctx) {
    var w = worldOf(recipe);
    var info = WORLD_INFO[w];
    var activeSwaps = recipe.ingredients.map(function (ing) { return adaptIngredient(ing, ctx.allergies || [], ctx.lang); }).filter(function (a) { return a.adapted; });
    var idx = 0;

    function draw() {
      var step = recipe.steps[idx];
      var stepSwap = step ? activeSwaps.filter(function (sw) { return sw.keyword && new RegExp('\\b' + sw.keyword, 'i').test(enText(step.text)); }) : [];
      var swapHtml = stepSwap.map(function (sw) {
        return '<div class="step-swap-note"><span aria-hidden="true">⇄</span> ' + escapeHtml(tr(SITE_TEXT.usingAltStep, ctx.lang)) + ' <strong>' + escapeHtml(sw.text) + '</strong></div>';
      }).join('');
      var html = '<p><strong>' + escapeHtml(recipe.title[ctx.lang] || recipe.title.en) + '</strong></p>' +
        '<p aria-live="polite">' + (step ? escapeHtml(tr(SITE_TEXT.stepWord, ctx.lang) + ' ' + (idx + 1) + ' / ' + recipe.steps.length) : escapeHtml(tr(SITE_TEXT.allDone, ctx.lang))) + '</p>' +
        '<progress max="' + recipe.steps.length + '" value="' + Math.min(idx + 1, recipe.steps.length) + '" class="cook-progress"></progress>' +
        '<div class="cook-row"><img src="' + info.portrait + '" alt="' + escapeHtml(tr(info.helper, ctx.lang)) + '" class="cook-avatar" />' +
        '<div class="cook-bubble' + (step && step.adultOnly ? ' is-warn' : '') + '"><strong>' + escapeHtml(tr(info.helper, ctx.lang)) + '</strong>' +
        (step && step.adultOnly ? '<p><span class="cat-tag cat-caution">⚠ ' + escapeHtml(tr(SITE_TEXT.adult, ctx.lang)) + '</span> ' + escapeHtml(tr(SITE_TEXT.askAdult, ctx.lang)) + '</p>' : '') +
        '<p>' + (step ? '<bdi>' + escapeHtml(tr(step.text, ctx.lang)) + '</bdi>' : escapeHtml(tr(SITE_TEXT.niceWork, ctx.lang))) + '</p>' + swapHtml + '</div></div>' +
        '<div class="cook-actions">' +
          (step ? '<button type="button" class="ui-btn ui-btn-secondary" id="cook-read">🔊 ' + escapeHtml(tr(SITE_TEXT.readAloud, ctx.lang)) + '</button>' : '') +
          (idx > 0 ? '<button type="button" class="ui-btn ui-btn-secondary" id="cook-back">' + escapeHtml(tr(SITE_TEXT.back, ctx.lang)) + '</button>' : '') +
          '<button type="button" class="ui-btn ui-btn-primary" id="cook-next">' + escapeHtml(!step ? tr(SITE_TEXT.close, ctx.lang) : (idx === recipe.steps.length - 1 ? tr(SITE_TEXT.finish, ctx.lang) : tr(SITE_TEXT.next, ctx.lang))) + '</button></div>';
      ctx.openSiteModal(tr(SITE_TEXT.startCooking, ctx.lang), html);
      var rb = document.getElementById('cook-read');
      if (rb) rb.addEventListener('click', function () {
        if (ctx.speakText) ctx.speakText(tr(step.text, ctx.lang), w);
        else if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          var u = new SpeechSynthesisUtterance(tr(step.text, ctx.lang)); u.lang = ctx.lang === 'ar' ? 'ar-SA' : (ctx.lang === 'fr' ? 'fr-FR' : 'en-US'); u.rate = 0.88; window.speechSynthesis.speak(u);
        }
      });
      var bb = document.getElementById('cook-back');
      if (bb) bb.addEventListener('click', function () { idx--; draw(); });
      var nb = document.getElementById('cook-next');
      if (nb) nb.addEventListener('click', function () { if (!step) { if (ctx.stopSpeech) ctx.stopSpeech(); ctx.closeSiteModal(); return; } idx++; draw(); });
      if (ctx.readAloudDefault && ctx.speakText) {
        ctx.speakText(step ? tr(step.text, ctx.lang) : tr(SITE_TEXT.niceWork, ctx.lang), w);
      }
    }
    draw();
  }

  function openSurpriseDishModal(ctx) {
    var lang = ctx.lang;
    var activeWorld = WORLDS.indexOf(ctx.world) >= 0 ? ctx.world : 'disney';
    var pool = (ctx.catalog || []).filter(function (r) { return worldOf(r) === activeWorld; });
    if (!pool.length) pool = ctx.catalog || [];
    if (!pool.length) return;
    var wd = WORLD_INFO[activeWorld];

    var html = '<div class="surprise-stage">' +
      '<div class="surprise-card" id="surprise-card">' +
        '<img id="surprise-img" src="assets/recipe-photos/' + pool[0].id + '.webp" alt="" class="surprise-img" />' +
        '<span class="surprise-badge" id="surprise-badge">' + escapeHtml(wd.icon + ' ' + tr(wd.name, lang)) + '</span>' +
        '<h3 class="surprise-name" id="surprise-name">' + escapeHtml(pool[0].title[lang] || pool[0].title.en) + '</h3>' +
        '<p class="surprise-meta" id="surprise-meta"></p>' +
      '</div>' +
      '<div class="surprise-actions">' +
        '<button type="button" class="ui-btn ui-btn-secondary" id="surprise-spin-again">🎲 ' + escapeHtml(tr(SITE_TEXT.spinAgain, lang)) + '</button>' +
        '<a href="#recipe/' + pool[0].id + '" class="ui-btn ui-btn-primary" id="surprise-go-recipe">' + escapeHtml(tr(SITE_TEXT.viewRecipe, lang)) + ' →</a>' +
        '<a href="#kitchen/' + activeWorld + '" class="ui-btn ui-btn-soft" id="surprise-go-kitchen">' + escapeHtml(tr(SITE_TEXT.enterKitchen360, lang)) + '</a>' +
      '</div></div>';

    ctx.openSiteModal('🎲 ' + tr(SITE_TEXT.surpriseTitle, lang), html);

    var cardEl = document.getElementById('surprise-card');
    var imgEl = document.getElementById('surprise-img');
    var nameEl = document.getElementById('surprise-name');
    var metaEl = document.getElementById('surprise-meta');
    var goEl = document.getElementById('surprise-go-recipe');
    var spinBtn = document.getElementById('surprise-spin-again');
    var timer = null;

    function showRecipe(r) {
      if (!r || !imgEl) return;
      imgEl.src = 'assets/recipe-photos/' + r.id + '.webp';
      imgEl.alt = r.title[lang] || r.title.en;
      nameEl.textContent = r.title[lang] || r.title.en;
      metaEl.textContent = '◷ ' + tr(r.time, lang) + ' · ◇ ' + tr(DIFF_MAP[r.difficulty], lang);
      goEl.href = '#recipe/' + r.id;
    }

    function spin() {
      if (timer) clearInterval(timer);
      var finalPick = pool[Math.floor(Math.random() * pool.length)];
      if (ctx.reducedMotion) {
        showRecipe(finalPick);
        return;
      }
      cardEl.classList.remove('is-landed');
      cardEl.classList.add('is-spinning');
      spinBtn.disabled = true;
      var ticks = 0;
      timer = setInterval(function () {
        ticks++;
        showRecipe(pool[ticks % pool.length]);
        if (ticks >= 10) {
          clearInterval(timer);
          timer = null;
          showRecipe(finalPick);
          cardEl.classList.remove('is-spinning');
          cardEl.classList.add('is-landed');
          spinBtn.disabled = false;
        }
      }, 80);
    }

    if (spinBtn) spinBtn.addEventListener('click', spin);
    if (goEl) goEl.addEventListener('click', function () { ctx.closeSiteModal(); });
    var gk = document.getElementById('surprise-go-kitchen');
    if (gk) gk.addEventListener('click', function () { ctx.closeSiteModal(); });
    spin();
  }

  function wireFavButtons(container, ctx) {
    container.querySelectorAll('.fav-btn[data-fav-id]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var id = btn.getAttribute('data-fav-id');
        if (!id || !ctx.toggleFavorite) return;
        var isFav = ctx.toggleFavorite(id, btn);
        btn.classList.toggle('is-fav', isFav);
        btn.classList.remove('heart-bounce');
        void btn.offsetWidth;
        btn.classList.add('heart-bounce');
        btn.setAttribute('aria-pressed', String(isFav));
        var lbl = isFav ? tr(SITE_TEXT.removeFavorite, ctx.lang) : tr(SITE_TEXT.saveFavorite, ctx.lang);
        btn.setAttribute('aria-label', lbl);
        btn.setAttribute('title', lbl);
        var sp = btn.querySelector('span');
        if (sp) sp.textContent = isFav ? '♥' : '♡';

        var card = btn.closest('.recipe-card');
        if (card) card.setAttribute('data-fav', String(isFav));
        var favChip = container.querySelector('.filter-chip[data-filter="fav"]');
        if (favChip) {
          var favTotal = container.querySelectorAll('.recipe-card[data-fav="true"]').length;
          favChip.textContent = '♥ ' + tr(SITE_TEXT.favorites, ctx.lang) + ' (' + favTotal + ')';
        }
      });
    });
  }

  function render(container, route, ctx) {
    if (route.page === 'recipes') {
      container.innerHTML = renderRecipes(ctx, route.part);
      wireFavButtons(container, ctx);
      var ra = document.getElementById('recipes-allergy-btn');
      if (ra) ra.addEventListener('click', ctx.openAllergies);
      container.querySelectorAll('.cat-tab[data-world]').forEach(function (tab) {
        tab.addEventListener('click', function (e) {
          var targetWorld = tab.getAttribute('data-world');
          if (targetWorld && targetWorld !== ctx.world && ctx.switchWorld) {
            e.preventDefault();
            ctx.switchWorld(targetWorld, { originX: e.clientX, originY: e.clientY, navigateHash: 'recipes/' + targetWorld });
          }
        });
      });
      var emptyMsg = document.getElementById('recipe-filter-empty');
      container.querySelectorAll('.filter-chip[data-filter]').forEach(function (chip) {
        chip.addEventListener('click', function () {
          var mode = chip.getAttribute('data-filter');
          container.querySelectorAll('.filter-chip').forEach(function (c) {
            var act = c === chip;
            c.classList.toggle('is-active', act);
            c.setAttribute('aria-pressed', String(act));
          });
          var visible = 0;
          container.querySelectorAll('.recipe-card').forEach(function (card) {
            var show = mode === 'all' ||
              (mode === 'easy' && card.getAttribute('data-difficulty') === 'easy') ||
              (mode === 'medium' && card.getAttribute('data-difficulty') === 'medium') ||
              (mode === 'safe' && card.getAttribute('data-safe') === 'true') ||
              (mode === 'fav' && card.getAttribute('data-fav') === 'true');
            card.hidden = !show;
            if (show) visible++;
          });
          if (emptyMsg) emptyMsg.hidden = visible > 0;
        });
      });
      return;
    }
    if (route.page === 'recipe') {
      container.innerHTML = renderRecipeDetail(ctx, route.part);
      wireFavButtons(container, ctx);
      var recipe = ctx.catalog.find(function (r) { return r.id === route.part; });
      if (!recipe) return;
      var ep = document.getElementById('btn-edit-prefs');
      if (ep) ep.addEventListener('click', ctx.openAllergies);
      var countEl = document.getElementById('ing-count');
      var progFill = document.getElementById('ing-progress-fill');
      var doneBanner = document.getElementById('ing-done-banner');
      var totalIng = recipe.ingredients.length;
      container.querySelectorAll('.ing-cb').forEach(function (cb) {
        cb.addEventListener('change', function () {
          cb.closest('.ing-check').classList.toggle('is-checked', cb.checked);
          var checked = container.querySelectorAll('.ing-cb:checked').length;
          if (countEl) countEl.textContent = tr(SITE_TEXT.checkedStatus, ctx.lang).replace('{c}', checked).replace('{t}', totalIng);
          if (progFill) progFill.style.width = (totalIng ? Math.round((checked / totalIng) * 100) : 0) + '%';
          if (doneBanner) doneBanner.hidden = !(totalIng > 0 && checked === totalIng);
        });
      });
      var ck = document.getElementById('btn-detail-cook');
      if (ck) ck.addEventListener('click', function () { openCookModal(recipe, ctx); });
      var sw = document.getElementById('btn-detail-swaps');
      if (sw) sw.addEventListener('click', function () { openSwapsModal(recipe, ctx); });
      var rw = worldOf(recipe);
      container.querySelectorAll('.step-speak-btn[data-step-idx]').forEach(function (sb) {
        sb.addEventListener('click', function () {
          var sIdx = parseInt(sb.getAttribute('data-step-idx'), 10);
          var st = recipe.steps[sIdx];
          if (st && ctx.speakText) ctx.speakText(tr(st.text, ctx.lang), rw);
        });
      });
      return;
    }
    if (route.page === 'saved') {
      var sortMode = container.getAttribute('data-saved-sort') || 'world';
      container.innerHTML = renderSaved(ctx, sortMode);
      wireFavButtons(container, ctx);
      container.querySelectorAll('[data-saved-sort]').forEach(function (b) {
        b.addEventListener('click', function () {
          container.setAttribute('data-saved-sort', b.getAttribute('data-saved-sort'));
          render(container, route, ctx);
          var again = container.querySelector('[data-saved-sort="' + b.getAttribute('data-saved-sort') + '"]');
          if (again) again.focus();
        });
      });
      return;
    }
    if (route.page === 'about') {
      container.innerHTML = renderAbout(ctx);
      container.querySelectorAll('.helper-chip[data-world]').forEach(function (chip) {
        chip.addEventListener('click', function (e) {
          var targetWorld = chip.getAttribute('data-world');
          if (targetWorld && targetWorld !== ctx.world && ctx.switchWorld) {
            e.preventDefault();
            ctx.switchWorld(targetWorld, { originX: e.clientX, originY: e.clientY, navigateHash: 'kitchen/' + targetWorld });
          }
        });
      });
      return;
    }

    container.innerHTML = renderWorlds(ctx);
    wireFavButtons(container, ctx);

    var ha = document.getElementById('hero-allergy-btn');
    if (ha) ha.addEventListener('click', ctx.openAllergies);

    var surpriseBtn = document.getElementById('btn-surprise-dish');
    if (surpriseBtn) surpriseBtn.addEventListener('click', function () { openSurpriseDishModal(ctx); });

    // Interactive talking character companion
    var activeWorld = WORLDS.indexOf(ctx.world) >= 0 ? ctx.world : 'disney';
    var wd = WORLD_INFO[activeWorld];
    var quoteIdx = 0;
    var quoteEl = document.getElementById('companion-quote');
    var avatarBtn = document.getElementById('companion-avatar-btn');
    var nextTipBtn = document.getElementById('companion-next-tip');
    var speakBtn = document.getElementById('companion-speak-btn');
    function cycleQuote() {
      quoteIdx = (quoteIdx + 1) % wd.quotes.length;
      if (quoteEl) {
        quoteEl.textContent = tr(wd.quotes[quoteIdx], ctx.lang);
        quoteEl.classList.remove('quote-pop');
        void quoteEl.offsetWidth;
        quoteEl.classList.add('quote-pop');
      }
      if (avatarBtn) {
        avatarBtn.classList.remove('is-hopping');
        void avatarBtn.offsetWidth;
        avatarBtn.classList.add('is-hopping');
      }
    }
    if (avatarBtn) avatarBtn.addEventListener('click', cycleQuote);
    if (nextTipBtn) nextTipBtn.addEventListener('click', cycleQuote);
    if (speakBtn) speakBtn.addEventListener('click', function () {
      if (ctx.speakText && quoteEl) ctx.speakText(quoteEl.textContent, activeWorld);
    });

    container.querySelectorAll('[data-switch-world]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var targetWorld = btn.getAttribute('data-switch-world');
        if (targetWorld && ctx.switchWorld) {
          ctx.switchWorld(targetWorld, { originX: e.clientX, originY: e.clientY });
        }
      });
    });

    container.querySelectorAll('.world-card[data-world-card]').forEach(function (card) {
      card.addEventListener('click', function (e) {
        if (e.target.closest('a, button')) return;
        var targetWorld = card.getAttribute('data-world-card');
        if (targetWorld && targetWorld !== ctx.world && ctx.switchWorld) {
          ctx.switchWorld(targetWorld, { originX: e.clientX, originY: e.clientY });
        }
      });
    });

    container.querySelectorAll('a[data-nav-world]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var targetWorld = link.getAttribute('data-nav-world');
        var href = link.getAttribute('href') || '';
        if (targetWorld && targetWorld !== ctx.world && ctx.switchWorld) {
          e.preventDefault();
          ctx.switchWorld(targetWorld, { originX: e.clientX, originY: e.clientY, navigateHash: href.replace(/^#/, '') });
        }
      });
    });
  }

  window.OnceSite = {
    render: render,
    WORLD_INFO: WORLD_INFO,
    adaptIngredient: adaptIngredient,
    renderFloatingFoods: renderFloatingFoods,
    getLiquidWipeSvg: getLiquidWipeSvg,
    getWipeMarkup: getWipeMarkup
  };
})();
