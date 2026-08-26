// Questionnaire content and flow definition for the "Parasite" collection survey.
// Bilingual: every respondent-facing string is `{ ru, en }`; app.js resolves the active
// one via t(). Trimmed from the source brief to the questions that feed the actual
// design brief (metal form, scent, sensory profile) plus required consent — demographic
// and redundant/lower-impact questions were dropped (see the cut list in app history).

const LANGS = ['ru', 'en'];

const UI = {
  start: { ru: 'Начать', en: 'Start' },
  next: { ru: 'Далее', en: 'Next' },
  back: { ru: 'Назад', en: 'Back' },
  finish: { ru: 'Завершить', en: 'Finish' },
  resetLink: { ru: 'Начать заново', en: 'Start over' },
  resetConfirm: {
    ru: 'Начать анкету заново? Все текущие ответы будут удалены.',
    en: 'Start the questionnaire over? All your current answers will be deleted.',
  },
  errorChoice: { ru: 'Пожалуйста, выберите вариант.', en: 'Please choose an option.' },
  errorChoiceMulti: { ru: 'Пожалуйста, выберите хотя бы один вариант.', en: 'Please choose at least one option.' },
  errorOther: { ru: 'Пожалуйста, опишите свой вариант.', en: 'Please describe your own answer.' },
  errorText: { ru: 'Пожалуйста, заполните это поле.', en: 'Please fill in this field.' },
  errorMatrix: { ru: 'Пожалуйста, оцените каждый пункт.', en: 'Please rate every item.' },
  otherOptionLabel: { ru: 'Другое', en: 'Other' },
  otherPlaceholder: { ru: 'Опишите свой вариант…', en: 'Describe your own answer…' },
  answerPlaceholder: { ru: 'Ваш ответ', en: 'Your answer' },
  matrixOtherPlaceholder: { ru: 'Если да, опишите…', en: 'If yes, describe…' },
  thankYouTitle: { ru: 'Спасибо!', en: 'Thank you!' },
  thankYouBody: {
    ru: 'Ваши ответы сохранены в этом браузере. Скачайте файл с ответами и передайте его организатору исследования, как было указано при приглашении пройти анкету.',
    en: 'Your answers are saved in this browser. Download the answers file and send it to the research organiser, as instructed when you were invited to take this survey.',
  },
  downloadBtn: { ru: 'Скачать ответы (JSON)', en: 'Download answers (JSON)' },
  restartBtn: { ru: 'Пройти анкету заново', en: 'Take the survey again' },
  summaryTitle: { ru: 'Ваш профиль «паразитов»', en: 'Your “parasite” profile' },
  summaryHint: {
    ru: 'Так распределились ваши оценки из раздела 1 — чем длиннее полоса, тем сильнее ощущается паразит.',
    en: 'This is how your ratings from section 1 break down — the longer the bar, the stronger that parasite feels.',
  },
  errorEmail: { ru: 'Пожалуйста, укажите корректный email.', en: 'Please enter a valid email address.' },
  revealTitle: { ru: 'Ваш портрет паразита', en: 'Your Parasite Portrait' },
  revealIntro: {
    ru: 'То, что скрывалось в ваших ответах, обрело форму, запах и голос — знакомьтесь.',
    en: 'What was hiding in your answers has taken on a form, a scent, and a voice — meet it.',
  },
  revealFormLabel: { ru: 'Форма', en: 'Form' },
  revealScentLabel: { ru: 'Запах', en: 'Scent' },
  revealQuoteLabel: { ru: 'В ваших словах', en: 'In your words' },
  revealFallbackText: {
    ru: 'Ваш паразит не уместился в наш список — он настолько свой, что ускользает от готовых образов.',
    en: 'Your parasite did not fit our list — it is so much your own that it slips past any ready-made image.',
  },
};

const SECTIONS = [
  { id: 'parasites', title: { ru: 'Раздел 1. Определение ваших «паразитов»', en: 'Section 1. Identifying your “parasites”' } },
  { id: 'main', title: { ru: 'Раздел 2. Главный паразит', en: 'Section 2. Main parasite' } },
  { id: 'form', title: { ru: 'Раздел 3. Ассоциация формы', en: 'Section 3. Form association' } },
  { id: 'scent', title: { ru: 'Раздел 4. Ассоциация запаха', en: 'Section 4. Scent association' } },
  { id: 'combination', title: { ru: 'Раздел 5. Предложенное сочетание', en: 'Section 5. Suggested combination' } },
  { id: 'sensory', title: { ru: 'Раздел 6. Телесные и эмоциональные детали', en: 'Section 6. Sensory and emotional details' } },
  { id: 'memory', title: { ru: 'Раздел 7. Момент и память', en: 'Section 7. Moment and memory' } },
  { id: 'basic', title: { ru: 'Раздел 8. Основная информация', en: 'Section 8. Basic information' } },
  { id: 'consent', title: { ru: 'Раздел 9. Согласие', en: 'Section 9. Consent' } },
];

const INTRO = {
  title: { ru: 'Анкета для коллекции «Паразит»', en: 'Questionnaire for the “Parasite” collection' },
  paragraphs: [
    {
      ru: '«Паразит» — коллекция украшений о том, что мешает нам быть здесь и сейчас: тревоги и навязчивые мысли, которые превращаются в металл, обвивающий или пронзающий керамическую каплю.',
      en: '“Parasite” is a jewellery collection about what keeps us from being present: worries and intrusive thoughts that turn into metal — wrapping around or piercing a ceramic drop.',
    },
    {
      ru: 'Ответьте на несколько вопросов о том, что «паразитирует» в вашей голове.',
      en: 'Answer a few questions about what “parasitises” your mind.',
    },
    {
      ru: 'Это займёт 7–10 минут. Ответы анонимны и помогут в создании коллекции.',
      en: 'It takes 7–10 minutes. Answers are anonymous and will help shape the collection.',
    },
  ],
  promise: {
    ru: 'В финале вас ждёт именно ваш портрет паразита — форма, аромат и история, рождённые только из ваших ответов.',
    en: 'At the end, your very own parasite portrait awaits — a form, a scent, and a story, born only from your answers.',
  },
  cta: { ru: 'Начать', en: 'Start' },
};

// ---------- icon maps (used for the option-heavy "infographic" questions) ----------

const PARASITE_ICONS = {
  financial: '💰', family: '👪', career: '💼', time: '⏳', health: '🩺', social: '👀',
  loneliness: '🌫️', future: '🔮', guilt: '⚖️', control: '🎯', global: '🌍',
};

const FORM_ICONS = {
  branching: '🌿', spike: '🪡', knot: '🪢', tendrils: '🧶', crack: '💥', spiral: '🌀',
  cluster: '🫧', seam: '➖', hook: '🪝', armor: '🛡️', fragments: '🧩',
};

const SCENT_ICONS = {
  woody: '🌲', resinous: '🕯️', amber: '🍯', citrus: '🍋', herbal: '🌿', mineral: '🌊',
  floral: '🌸', spicy: '🌶️', leather: '🧥', sweet: '🍬', metallic: '⚡',
};

const FORM_REL_ICONS = {
  grow: '🌱', pierce: '🗡️', wrap: '🌀', split: '💥', hollow: '⭕', scar: '〰️', protect: '🛡️', fragments: '🧩',
};

const METAL_TEXTURE_ICONS = {
  polished: '✨', matte: '⬛', oxidized: '🟫', rough: '🪨', liquid: '💧', sharp: '🔪',
  hammered: '🔨', scratched: '➰', burned: '🔥', organic: '🍂', geometric: '🔷',
};

const SENSATION_ICONS = {
  cold: '🥶', hot: '🥵', sharp: '🔪', heavy: '🏋️', tight: '🔒', empty: '🕳️',
  burning: '🔥', numb: '🧊', pulsating: '💓', growing: '🌱', splitting: '💥',
  sinking: '⬇️', crawling: '🐛',
};

const EMOTION_ICONS = {
  fear: '😨', shame: '😳', guilt: '😔', anger: '😠', sadness: '😢', pressure: '🗜️',
  emptiness: '🕳️', control: '🎯', helplessness: '🙇', anxiety: '😰',
};

// ---------- group definitions (used to cluster choice lists with more than 7 options) ----------

const PARASITE_GROUPS = [
  { title: { ru: 'Внешние обстоятельства', en: 'External circumstances' }, values: ['financial', 'career', 'time', 'global'] },
  { title: { ru: 'Отношения с людьми', en: 'Relationships with people' }, values: ['family', 'social', 'loneliness'] },
  { title: { ru: 'Внутреннее состояние', en: 'Inner state' }, values: ['guilt', 'control', 'future', 'health'] },
];

const FORM_GROUPS = [
  { title: { ru: 'Растущие и связывающие формы', en: 'Growing & binding forms' }, values: ['branching', 'tendrils', 'spiral'] },
  { title: { ru: 'Острые и разрушающие формы', en: 'Sharp & breaking forms' }, values: ['spike', 'crack', 'fragments', 'hook'] },
  { title: { ru: 'Плотные и защитные формы', en: 'Dense & protective forms' }, values: ['knot', 'cluster', 'seam', 'armor'] },
];

const SCENT_GROUPS = [
  { title: { ru: 'Тёплые и глубокие', en: 'Warm & deep' }, values: ['woody', 'resinous', 'amber', 'leather'] },
  { title: { ru: 'Свежие и чистые', en: 'Fresh & clean' }, values: ['citrus', 'herbal', 'mineral', 'floral'] },
  { title: { ru: 'Яркие и интенсивные', en: 'Bold & intense' }, values: ['spicy', 'sweet', 'metallic'] },
];

const FORM_REL_GROUPS = [
  { title: { ru: 'Прорастает', en: 'Emerges' }, values: ['grow', 'hollow'] },
  { title: { ru: 'Повреждает', en: 'Damages' }, values: ['pierce', 'split', 'scar'] },
  { title: { ru: 'Окружает', en: 'Surrounds' }, values: ['wrap', 'protect', 'fragments'] },
];

const METAL_TEXTURE_GROUPS = [
  { title: { ru: 'Гладкие поверхности', en: 'Smooth surfaces' }, values: ['polished', 'matte', 'liquid'] },
  { title: { ru: 'Обработанные поверхности', en: 'Worked surfaces' }, values: ['hammered', 'scratched', 'burned', 'oxidized'] },
  { title: { ru: 'Природные и точные формы', en: 'Natural & precise textures' }, values: ['rough', 'organic', 'sharp', 'geometric'] },
];

const SENSATION_GROUPS = [
  { title: { ru: 'Температура и боль', en: 'Temperature & pain' }, values: ['cold', 'hot', 'burning', 'sharp'] },
  { title: { ru: 'Тяжесть и давление', en: 'Weight & pressure' }, values: ['heavy', 'tight', 'sinking'] },
  { title: { ru: 'Движение', en: 'Movement' }, values: ['pulsating', 'growing', 'splitting', 'crawling'] },
  { title: { ru: 'Онемение и пустота', en: 'Numbness & emptiness' }, values: ['numb', 'empty'] },
];

const EMOTION_GROUPS = [
  { title: { ru: 'Страх и тревога', en: 'Fear & anxiety' }, values: ['fear', 'anxiety'] },
  { title: { ru: 'Тяжёлые чувства к себе', en: 'Heavy feelings toward yourself' }, values: ['shame', 'guilt', 'helplessness'] },
  { title: { ru: 'Грусть и пустота', en: 'Sadness & emptiness' }, values: ['sadness', 'emptiness'] },
  { title: { ru: 'Напряжение', en: 'Tension' }, values: ['anger', 'pressure', 'control'] },
];

// ---------- taxonomies ----------

const PARASITE_OPTIONS = [
  { value: 'financial', code: 'FIN', label: { ru: 'Финансовая тревога', en: 'Financial anxiety' } },
  { value: 'family', code: 'FAM', label: { ru: 'Напряжение в семье и отношениях', en: 'Family and relationship tension' } },
  { value: 'career', code: 'CAR', label: { ru: 'Давление карьеры и результативности', en: 'Career and performance pressure' } },
  { value: 'time', code: 'TIM', label: { ru: 'Давление времени', en: 'Time pressure' } },
  { value: 'health', code: 'HLT', label: { ru: 'Тревога о здоровье и теле', en: 'Health and body anxiety' } },
  { value: 'social', code: 'SOC', label: { ru: 'Социальное сравнение и неуверенность в себе', en: 'Social comparison and self-doubt' } },
  { value: 'loneliness', code: 'LON', label: { ru: 'Одиночество или эмоциональная пустота', en: 'Loneliness or emotional emptiness' } },
  { value: 'future', code: 'FUT', label: { ru: 'Неопределённость будущего', en: 'Uncertainty about the future' } },
  { value: 'guilt', code: 'GUL', label: { ru: 'Вина и ответственность', en: 'Guilt and responsibility' } },
  { value: 'control', code: 'CON', label: { ru: 'Контроль и перфекционизм', en: 'Control and perfectionism' } },
  { value: 'global', code: 'GLB', label: { ru: 'Глобальная нестабильность и тревога о мире', en: 'Global instability and world anxiety' } },
];

const FORM_OPTIONS = [
  { value: 'branching', code: 'BRG', label: { ru: 'Ветвящийся рост', en: 'Branching growth' },
    desc: { ru: 'Живой, неконтролируемый рост', en: 'Living, uncontrolled growth' },
    descFull: { ru: 'Форма, которая распространяется как корни, вены, кораллы или неконтролируемый рост. Ощущается органичной, расширяющейся, живой и трудно останавливаемой.',
      en: 'A form that spreads like roots, veins, coral, or uncontrolled growth. It feels organic, expanding, alive, and difficult to stop.' } },
  { value: 'spike', code: 'SPI', label: { ru: 'Острый шип', en: 'Sharp spike' },
    desc: { ru: 'Резкая, внезапная боль', en: 'Sharp, sudden pain' },
    descFull: { ru: 'Тонкая, пронзающая, игольчатая форма. Ощущается болезненной, точной, вторгающейся и внезапной.',
      en: 'A thin, piercing, needle-like form. It feels painful, precise, intrusive, and sudden.' } },
  { value: 'knot', code: 'KNT', label: { ru: 'Тяжёлый узел', en: 'Heavy knot' },
    desc: { ru: 'Тяжело — и не сдвинуть', en: 'Heavy, stuck in place' },
    descFull: { ru: 'Плотная, округлая, компактная масса. Ощущается тяжёлой, застрявшей, концентрированной и трудно устраняемой.',
      en: 'A dense, rounded, compact mass. It feels heavy, stuck, concentrated, and difficult to remove.' } },
  { value: 'tendrils', code: 'ENT', label: { ru: 'Спутанные усики', en: 'Entangled tendrils' },
    desc: { ru: 'Спутанное и зависимое', en: 'Tangled and dependent' },
    descFull: { ru: 'Несколько линий или ветвей, переплетённых друг с другом. Ощущается эмоциональной, связанной с отношениями, зависимой и трудно разделяемой.',
      en: 'Several lines or branches twisted around each other. It feels emotional, relational, dependent, and hard to separate.' } },
  { value: 'crack', code: 'CRK', label: { ru: 'Трещина или разлом', en: 'Crack or split' },
    desc: { ru: 'Давление, рвущееся наружу', en: 'Pressure breaking through' },
    descFull: { ru: 'Резкий разрыв, шрам или разрыв на поверхности. Ощущается как давление, прорывающееся изнутри или снаружи.',
      en: 'A sharp opening, scar, or rupture in the surface. It feels like pressure breaking through from inside or outside.' } },
  { value: 'spiral', code: 'SPL', label: { ru: 'Спираль или виток', en: 'Spiral or coil' },
    desc: { ru: 'Замкнутый повторяющийся цикл', en: 'A repeating, tightening loop' },
    descFull: { ru: 'Круговое, повторяющееся, сжимающееся движение. Ощущается как чрезмерное обдумывание, повторение, спешка или ловушка.',
      en: 'A circular, repetitive, tightening movement. It feels like overthinking, repetition, rushing, or being trapped in a loop.' } },
  { value: 'cluster', code: 'CLU', label: { ru: 'Скопление мелких узелков', en: 'Cluster of small nodules' },
    desc: { ru: 'Тревожно размножается', en: 'Anxious and multiplying' },
    descFull: { ru: 'Небольшие округлые элементы, собранные вместе — как клетки, семена, пузырьки или наросты. Ощущается телесной, тревожной, размножающейся или неконтролируемой.',
      en: 'Small rounded elements gathered together, like cells, seeds, bubbles, or growths. It feels bodily, anxious, multiplying, or uncontrollable.' } },
  { value: 'seam', code: 'SEM', label: { ru: 'Гладкий металлический шов', en: 'Smooth metallic seam' },
    desc: { ru: 'Скрыто, но всегда рядом', en: 'Hidden, but always there' },
    descFull: { ru: 'Тихая линия, встроенная в каплю. Ощущается контролируемой, скрытой, интернализированной — почти невидимой, но всегда присутствующей.',
      en: 'A quiet line embedded into the drop. It feels controlled, hidden, internalised — almost invisible but always present.' } },
  { value: 'hook', code: 'HOK', label: { ru: 'Зазубренный крюк', en: 'Barbed hook' },
    desc: { ru: 'Цепляет и не отпускает', en: 'Grips and won’t let go' },
    descFull: { ru: 'Форма, которая хватает, цепляет или цепляется. Ощущается липкой, трудно отделяемой, эмоционально притягивающей.',
      en: 'A form that grabs, catches, or clings. It feels sticky, difficult to detach from, emotionally pulling.' } },
  { value: 'armor', code: 'ARM', label: { ru: 'Защитная оболочка / броня', en: 'Protective shell / armour' },
    desc: { ru: 'Защита и закрытость', en: 'Guarded and defensive' },
    descFull: { ru: 'Металлическая структура, частично покрывающая или защищающая каплю. Ощущается защитной, настороженной, закрытой или огороженной.',
      en: 'A metal structure that partly covers or protects the drop. It feels defensive, guarded, closed, or shielded.' } },
  { value: 'fragments', code: 'FRG', label: { ru: 'Расколотые фрагменты', en: 'Fractured fragments' },
    desc: { ru: 'Нестабильно и разбито', en: 'Unstable and shattered' },
    descFull: { ru: 'Небольшие сломанные металлические кусочки — как обломки, осколки или части повреждённой оболочки. Ощущается нестабильной, разбитой, внешней или катастрофической.',
      en: 'Small broken metallic pieces, like debris, splinters, or parts of a damaged shell. It feels unstable, shattered, external, or catastrophic.' } },
];

const SCENT_OPTIONS = [
  { value: 'woody', code: 'WDY', label: { ru: 'Древесный / Землистый', en: 'Woody / Earthy' },
    desc: { ru: 'Тяжёлый, естественный, глубокий', en: 'Heavy, natural, deep' },
    descFull: { ru: 'Дерево, корни, почва, сухие листья, кора, кедр, ветивер. Ощущается заземлённым, тяжёлым, естественным, глубоким.',
      en: 'Wood, roots, soil, dry leaves, bark, cedar, vetiver. Feels grounded, heavy, natural, deep.' } },
  { value: 'resinous', code: 'RES', label: { ru: 'Смолистый / Дымный', en: 'Resinous / Smoky' },
    desc: { ru: 'Тёмный и ритуальный', en: 'Dark and ritualistic' },
    descFull: { ru: 'Смола, ладан, дым, дёготь, горелое дерево, зола. Ощущается тёмным, тяжёлым, ритуальным, интенсивным.',
      en: 'Resin, incense, smoke, tar, burnt wood, ash. Feels dark, heavy, ritualistic, intense.' } },
  { value: 'amber', code: 'AMB', label: { ru: 'Амбровый / Тёплый', en: 'Amber / Warm' },
    desc: { ru: 'Тёплый, близкий к телу', en: 'Warm, close to the skin' },
    descFull: { ru: 'Амбра, ваниль, мягкая смола, тепло кожи. Ощущается интимным, эмоциональным, обволакивающим, близким к телу.',
      en: 'Amber, vanilla, soft resin, skin warmth. Feels intimate, emotional, enveloping, close to the body.' } },
  { value: 'citrus', code: 'CIT', label: { ru: 'Цитрусовый / Озоновый', en: 'Citrus / Ozonic' },
    desc: { ru: 'Резкий и нервный', en: 'Sharp and nervous' },
    descFull: { ru: 'Лимон, бергамот, чистый воздух, озон, металлическая свежесть. Ощущается резким, чистым, нервным, ярким.',
      en: 'Lemon, bergamot, clean air, ozone, metallic freshness. Feels sharp, clean, nervous, bright.' } },
  { value: 'herbal', code: 'GRN', label: { ru: 'Травяной / Зелёный', en: 'Herbal / Green' },
    desc: { ru: 'Живой и лекарственный', en: 'Living and medicinal' },
    descFull: { ru: 'Мята, эвкалипт, мох, трава, травы. Ощущается лекарственным, живым, свежим, телесным.',
      en: 'Mint, eucalyptus, moss, grass, herbs. Feels medicinal, living, fresh, bodily.' } },
  { value: 'mineral', code: 'MIN', label: { ru: 'Минеральный / Морской', en: 'Mineral / Marine' },
    desc: { ru: 'Холодный и одинокий', en: 'Cold and distant' },
    descFull: { ru: 'Соль, камень, дождь, холодная вода, мокрый бетон. Ощущается холодным, отстранённым, чистым, одиноким.',
      en: 'Salt, stone, rain, cold water, wet concrete. Feels cold, distant, clean, lonely.' } },
  { value: 'floral', code: 'FLR', label: { ru: 'Цветочный / Альдегидный', en: 'Floral / Aldehydic' },
    desc: { ru: 'Хрупкий и заметный', en: 'Fragile and visible' },
    descFull: { ru: 'Белые цветы, чистое мыло, пудра, «публичный» парфюм. Ощущается социальным, отполированным, заметным, хрупким.',
      en: 'White flowers, clean soap, powder, “public” perfume. Feels social, polished, visible, fragile.' } },
  { value: 'spicy', code: 'SPC', label: { ru: 'Пряный / Тёплый', en: 'Spicy / Warm' },
    desc: { ru: 'Беспокойный и срочный', en: 'Restless and urgent' },
    descFull: { ru: 'Перец, имбирь, кардамон, гвоздика. Ощущается беспокойным, разогретым, срочным, нервным.',
      en: 'Pepper, ginger, cardamom, clove. Feels restless, heated, urgent, nervous.' } },
  { value: 'leather', code: 'LTH', label: { ru: 'Кожаный / Табачный', en: 'Leather / Tobacco' },
    desc: { ru: 'Взрослый и обременённый', en: 'Adult and burdened' },
    descFull: { ru: 'Кожа, табак, сухое тепло, старые вещи. Ощущается взрослым, серьёзным, «финансовым», обременённым.',
      en: 'Leather, tobacco, dry warmth, old objects. Feels adult, serious, financial, burdened.' } },
  { value: 'sweet', code: 'SWT', label: { ru: 'Сладкий / Гурманский', en: 'Sweet / Gourmand' },
    desc: { ru: 'Утешающий, ностальгический', en: 'Comforting, nostalgic' },
    descFull: { ru: 'Карамель, сахар, шоколад, молоко, мягкость. Ощущается утешающим, вызывающим привыкание, ностальгическим.',
      en: 'Caramel, sugar, chocolate, milk, softness. Feels comforting, addictive, nostalgic.' } },
  { value: 'metallic', code: 'MTL', label: { ru: 'Металлический / Электрический', en: 'Metallic / Electric' },
    desc: { ru: 'Напряжённый и тревожный', en: 'Tense and alarming' },
    descFull: { ru: 'Металл, электричество, холодный воздух, провода, озон, гроза. Ощущается напряжённым, внешним, искусственным, тревожным.',
      en: 'Metal, electricity, cold air, wires, ozone, storm. Feels tense, external, artificial, alarming.' } },
];

const SUGGESTIONS = {
  financial: {
    form: { ru: 'Ветвящийся рост, корнеподобные разрастания, тяжёлые элементы, направленные вниз, повторяющиеся отметины.',
      en: 'Branching growth, root-like extensions, downward heavy elements, repetitive marks.' },
    scent: { ru: 'Древесный / землистый, кожаный / табачный, смолистый.', en: 'Woody / earthy, leather / tobacco, resinous.' },
    text: { ru: 'Для финансовой тревоги мы представляем паразита, который растёт как корни или тяжёлые отростки, утягивая каплю вниз. Его запах может быть древесным, землистым, кожаным или смолистым — чем-то тяжёлым, сухим и заземлённым.',
      en: 'For financial anxiety, we imagine a parasite that grows like roots or heavy extensions, pulling the drop downward. Its scent may be woody, earthy, leathery, or resinous — something heavy, dry, and grounded.' },
  },
  family: {
    form: { ru: 'Спутанные усики, обвивающие формы, мягкие ветви, узлы.', en: 'Entangled tendrils, wrapping forms, soft branches, knots.' },
    scent: { ru: 'Амбровый / тёплый, мягкая смола, лёгкий цветочный оттенок.', en: 'Amber / warm, soft resin, subtle floral.' },
    text: { ru: 'Для напряжения в семье и отношениях мы представляем паразита из спутанных линий, усиков или узлов, обвивающих каплю. Его запах может быть тёплым, амбровым, интимным и эмоциональным.',
      en: 'For family and relationship tension, we imagine a parasite made of entangled lines, tendrils, or knots that wrap around the drop. Its scent may be warm, amber-like, intimate, and emotional.' },
  },
  career: {
    form: { ru: 'Острый шип, игла, отполированный шов, линейный разрез.', en: 'Sharp spike, needle, polished seam, linear cut.' },
    scent: { ru: 'Цитрусовый / озоновый, металлическая свежесть, пряные нотки.', en: 'Citrus / ozonic, metallic freshness, spicy notes.' },
    text: { ru: 'Для давления карьеры и результативности мы представляем точного и острого паразита — как игла, отполированный срез или чистый металлический шов. Его запах может быть ярким, озоновым, металлическим или пряным.',
      en: 'For career and performance pressure, we imagine a precise and sharp parasite — like a needle, polished cut, or clean metallic seam. Its scent may be bright, ozonic, metallic, or spicy.' },
  },
  time: {
    form: { ru: 'Спираль, виток, сжимающееся кольцо, сегментированный металл.', en: 'Spiral, coil, tightening ring, segmented metal.' },
    scent: { ru: 'Пряный / тёплый, цитрусовый, имбирь, перец.', en: 'Spicy / warm, citrus, ginger, pepper.' },
    text: { ru: 'Для давления времени мы представляем паразита в форме спирали, витка, сжимающейся петли или сегментированного механизма. Его запах может быть пряным, цитрусовым, резким и беспокойным.',
      en: 'For time pressure, we imagine a parasite shaped like a spiral, coil, tightening loop, or segmented mechanism. Its scent may be spicy, citrusy, sharp, and restless.' },
  },
  health: {
    form: { ru: 'Скопление узелков, клеточный рост, неровный органический металл.', en: 'Cluster of nodules, cellular growth, organic uneven metal.' },
    scent: { ru: 'Травяной / зелёный, минеральный, эвкалипт, мох.', en: 'Herbal / green, mineral, eucalyptus, moss.' },
    text: { ru: 'Для тревоги о здоровье и теле мы представляем органичные скопления, мелкие узелки или неровные клеточные наросты. Его запах может быть травяным, зелёным, минеральным, лекарственным или моховым.',
      en: 'For health and body anxiety, we imagine organic clusters, small nodules, or uneven cellular growths. Its scent may be herbal, green, mineral, medicinal, or mossy.' },
  },
  social: {
    form: { ru: 'Блестящий шов, асимметричный выступ, зеркальный край.', en: 'Shiny seam, asymmetrical protrusion, mirror-like edge.' },
    scent: { ru: 'Цветочный / альдегидный, цитрусовый / озоновый.', en: 'Floral / aldehydic, citrus / ozonic.' },
    text: { ru: 'Для социального сравнения и неуверенности в себе мы представляем паразита, который заметен и отражает свет — отполированный шов, асимметричный блеск или обнажённая поверхность. Его запах может быть чистым, цветочным, альдегидным или цитрусовым.',
      en: 'For social comparison and self-doubt, we imagine a parasite that is visible and reflective — a polished seam, asymmetrical shine, or exposed surface. Its scent may be clean, floral, aldehydic, or citrusy.' },
  },
  loneliness: {
    form: { ru: 'Полая форма, изолированная линия, небольшая отдельная металлическая точка.', en: 'Hollow form, isolated line, small detached metal point.' },
    scent: { ru: 'Минеральный / морской, холодный ладан, сухое дерево.', en: 'Mineral / marine, cold incense, dry wood.' },
    text: { ru: 'Для одиночества и эмоциональной пустоты мы представляем тихий, полый или изолированный металлический элемент. Его запах может быть холодным, минеральным, морским, сухим или отстранённым.',
      en: 'For loneliness or emotional emptiness, we imagine a quiet, hollow, or isolated metal element. Its scent may be cold, mineral, marine, dry, or distant.' },
  },
  future: {
    form: { ru: 'Подвешенный усик, незавершённый рост, неровная ветвь.', en: 'Suspended tendril, unfinished growth, irregular branch.' },
    scent: { ru: 'Дымный, смолистый, минеральный, запах мокрого камня.', en: 'Smoky, resinous, mineral, wet stone.' },
    text: { ru: 'Для неопределённости будущего мы представляем незавершённого, нестабильного или подвешенного паразита — то, что ещё не нашло своего направления. Его запах может быть дымным, минеральным, смолистым или напоминать мокрый камень.',
      en: 'For uncertainty about the future, we imagine an unfinished, unstable, or suspended parasite — something that has not yet found its direction. Its scent may be smoky, mineral, resinous, or like wet stone.' },
  },
  guilt: {
    form: { ru: 'Крюки, цепляющиеся формы, усики, направленные вниз, тяжёлый узел.', en: 'Hooks, clinging forms, downward tendrils, heavy knot.' },
    scent: { ru: 'Амбровый / тёплый, кожа, мягкие дымные нотки.', en: 'Amber / warm, leather, soft smoky notes.' },
    text: { ru: 'Для вины и ответственности мы представляем паразита, который цепляется, крепится крюками или тянет вниз. Его запах может быть тёплым, амбровым, кожаным или мягко дымным.',
      en: 'For guilt and responsibility, we imagine a parasite that clings, hooks, or pulls downward. Its scent may be warm, amber-like, leathery, or softly smoky.' },
  },
  control: {
    form: { ru: 'Чистый раскол, отполированный шов, точный геометрический шип.', en: 'Clean split, polished seam, precise geometric spike.' },
    scent: { ru: 'Озоновый, альдегидный, холодный металлический, сухие травы.', en: 'Ozonic, aldehydic, cold metallic, dry herbs.' },
    text: { ru: 'Для контроля и перфекционизма мы представляем точного, контролируемого паразита — идеальный шов, чистый раскол или геометрический шип. Его запах может быть холодным, металлическим, чистым, травяным или альдегидным.',
      en: 'For control and perfectionism, we imagine a precise, controlled parasite — a perfect seam, clean split, or geometric spike. Its scent may be cold, metallic, clean, herbal, or aldehydic.' },
  },
  global: {
    form: { ru: 'Расколотая оболочка, трещина, защитная клетка, хаотичные ветви, металлические фрагменты.', en: 'Fractured shell, crack, protective cage, chaotic branches, metallic fragments.' },
    scent: { ru: 'Минеральный / морской, дымная смола, металлический / озоновый, сухая земля.', en: 'Mineral / marine, smoky resin, metallic / ozonic, dry earth.' },
    text: { ru: 'Для глобальной нестабильности и тревоги о мире мы представляем паразита, который приходит извне, — трещину, расколотую оболочку, защитную клетку, хаотичные ветви или внешние фрагменты. Его запах может быть холодным, минеральным, дымным, металлическим или напоминать дождь на бетоне после дыма.',
      en: 'For global instability and world anxiety, we imagine a parasite that comes from the outside world — a crack, fractured shell, protective cage, chaotic branches, or external fragments. Its scent may be cold, mineral, smoky, metallic, or like rain on concrete after smoke.' },
  },
};

const withOther = (options) => [...options, { value: 'other' }];

const findByCode = (options, code) => options.find((o) => o.code === code);

const QUESTIONS = [
  // Раздел 1. Определение ваших «паразитов»
  {
    id: 'matrix', section: 'parasites', kind: 'matrix', required: true, groups: PARASITE_GROUPS, icons: PARASITE_ICONS,
    text: { ru: 'Оцените, насколько каждая мысль или тревога присутствует в вашей жизни сейчас.',
      en: 'Rate how present each of these thoughts or worries is in your life right now.' },
    scale: [
      { value: 0, short: { ru: 'Нет', en: 'None' }, label: { ru: 'Не актуально для меня', en: 'Not relevant to me' } },
      { value: 1, short: { ru: 'Слегка', en: 'Slight' }, label: { ru: 'Слегка присутствует', en: 'Slightly present' } },
      { value: 2, short: { ru: 'Заметно', en: 'Noticeable' }, label: { ru: 'Заметно, но не доминирует', en: 'Noticeable, but not dominant' } },
      { value: 3, short: { ru: 'Сильно', en: 'Strong' }, label: { ru: 'Сильно и повторяется', en: 'Strong and recurring' } },
      { value: 4, short: { ru: 'Доминирует', en: 'Dominant' }, label: { ru: 'Доминирующая проблема сейчас', en: 'Dominant problem right now' } },
    ],
    items: [
      { code: 'FIN', desc: { ru: 'Деньги, долги, нестабильность, страх нехватки средств, давление необходимости больше зарабатывать, финансовая ответственность.',
        en: 'Money, debt, instability, fear of not having enough, pressure to earn more, financial responsibility.' } },
      { code: 'FAM', desc: { ru: 'Тревоги, связанные с семьёй, партнёром, детьми, родителями, эмоциональными обязательствами, чувством вины, конфликтами или страхом разочаровать близких.',
        en: 'Worries connected to family, partner, children, parents, emotional obligations, guilt, conflict, or the fear of disappointing loved ones.' } },
      { code: 'CAR', desc: { ru: 'Работа, амбиции, успех, неудачи, репутация, конкуренция, продуктивность, страх оказаться недостаточно хорошим.',
        en: 'Work, ambition, success, failure, reputation, competition, productivity, fear of not being good enough.' } },
      { code: 'TIM', desc: { ru: 'Ощущение, что времени никогда не хватает, постоянные дедлайны, спешка, неспособность замедлиться или отдохнуть.',
        en: 'Feeling that there is never enough time, constant deadlines, rushing, inability to slow down or rest.' } },
      { code: 'HLT', desc: { ru: 'Страх, связанный со здоровьем, старением, внешностью, болезнью, физической уязвимостью или ощущением, что тело хрупкое и непредсказуемое.',
        en: 'Fear connected to health, aging, appearance, illness, physical vulnerability, or the body feeling fragile or unpredictable.' } },
      { code: 'SOC', desc: { ru: 'Сравнение себя с другими, ощущение отставания, что вы менее успешны, менее красивы, менее заметны или недостаточно хороши.',
        en: 'Comparing yourself to others, feeling behind, less successful, less beautiful, less visible, or not enough.' } },
      { code: 'LON', desc: { ru: 'Ощущение оторванности, невидимости, отсутствия поддержки, эмоциональной изоляции или невозможности поделиться тем, что вы чувствуете.',
        en: 'Feeling disconnected, unseen, unsupported, emotionally isolated, or unable to share what you feel.' } },
      { code: 'FUT', desc: { ru: 'Страх перед тем, что будет дальше, личная нестабильность, отсутствие направления, непонимание, куда движется ваша жизнь.',
        en: 'Fear of what comes next, personal instability, lack of direction, not knowing where your life is going.' } },
      { code: 'GUL', desc: { ru: 'Ощущение ответственности за всех, чувство, что вы делаете недостаточно, неспособность отдыхать без чувства вины.',
        en: 'Feeling responsible for everyone, feeling that you are not doing enough, inability to rest without guilt.' } },
      { code: 'CON', desc: { ru: 'Потребность всё контролировать, страх ошибок, неспособность допустить несовершенство или незавершённость.',
        en: 'Need to control everything, fear of mistakes, inability to let things be imperfect or unfinished.' } },
      { code: 'GLB', desc: { ru: 'Войны, политическая напряжённость, климатический кризис, экономическая нестабильность, социальные конфликты, постоянные плохие новости и ощущение, что мир небезопасен или рушится.',
        en: 'Wars, political tension, climate crisis, economic instability, social conflicts, constant bad news, and the feeling that the world is unsafe or falling apart.' } },
      { code: 'OTH', other: true, desc: { ru: 'Есть ли ещё одна повторяющаяся мысль, страх или напряжение, которые мешают вам наслаждаться настоящим моментом?',
        en: 'Is there another recurring thought, fear, or tension that prevents you from enjoying the present moment?' } },
    ],
  },

  // Раздел 2. Главный паразит
  {
    id: 'mainParasite', section: 'main', kind: 'choice', required: true, other: true, groups: PARASITE_GROUPS, icons: PARASITE_ICONS,
    text: { ru: 'Из перечисленного выше выберите одного «паразита», который ощущается наиболее доминирующим в вашей жизни сейчас.',
      en: 'From the list above, choose the one “parasite” that feels most dominant in your life right now.' },
    options: withOther(PARASITE_OPTIONS),
  },
  {
    id: 'whyMain', section: 'main', kind: 'text', long: true, required: false,
    text: { ru: 'Почему именно этот паразит ощущается доминирующим сейчас?', en: 'Why does this parasite feel dominant right now?' },
    hint: { ru: 'Вы можете описать ситуацию, повторяющуюся мысль или чувство.\n«Даже когда я рядом с людьми, которых люблю, я продолжаю думать о деньгах».\n«Мне кажется, что я всегда опаздываю, даже когда ничего срочного не происходит».',
      en: 'You can describe a situation, a recurring thought, or a feeling.\n“Even when I am with people I love, I keep thinking about money.”\n“I feel like I am always late, even when nothing urgent is happening.”' },
  },
  {
    id: 'secondaryParasite', section: 'main', kind: 'choice', required: true, other: true, groups: PARASITE_GROUPS, icons: PARASITE_ICONS,
    text: { ru: 'Есть ли второй паразит, который часто появляется вместе с главным?',
      en: 'Is there a second parasite that often appears together with the main one?' },
    options: withOther([{ value: 'none', label: { ru: 'Нет, есть только один главный паразит', en: 'No, there is only one main parasite' } }, ...PARASITE_OPTIONS]),
  },

  // Раздел 3. Ассоциация формы
  {
    id: 'formAssoc', section: 'form', kind: 'choice', required: true, cards: true, other: true, groups: FORM_GROUPS, icons: FORM_ICONS,
    text: { ru: 'Если бы ваш главный паразит имел физическую форму, какая форма описывала бы его лучше всего?',
      en: 'If your main parasite had a physical form, which shape would describe it best?' },
    options: withOther(FORM_OPTIONS),
  },
  {
    id: 'formIntensity', section: 'form', kind: 'choice', required: true,
    text: { ru: 'Насколько заметным должен быть этот металлический паразит?', en: 'How visible should this metal parasite be?' },
    options: [
      { value: 'hidden', label: { ru: 'Почти скрыт — лишь небольшой след', en: 'Almost hidden — only a small trace' } },
      { value: 'subtle', label: { ru: 'Едва заметен, но ощутим', en: 'Subtle but noticeable' } },
      { value: 'visible', label: { ru: 'Ясно виден', en: 'Clearly visible' } },
      { value: 'dominant', label: { ru: 'Доминирующий и скульптурный', en: 'Dominant and sculptural' } },
      { value: 'aggressive', label: { ru: 'Агрессивный, почти захватывающий каплю', en: 'Aggressive, almost taking over the drop' } },
    ],
  },
  {
    id: 'formRelationship', section: 'form', kind: 'choice', required: true, other: true, groups: FORM_REL_GROUPS, icons: FORM_REL_ICONS,
    text: { ru: 'Как металлический паразит должен взаимодействовать с керамической каплей?',
      en: 'How should the metal parasite interact with the ceramic drop?' },
    options: withOther([
      { value: 'grow', label: { ru: 'Он должен прорастать из капли', en: 'It should grow out of the drop' } },
      { value: 'pierce', label: { ru: 'Он должен пронзать каплю', en: 'It should pierce the drop' } },
      { value: 'wrap', label: { ru: 'Он должен обвивать каплю', en: 'It should wrap around the drop' } },
      { value: 'split', label: { ru: 'Он должен раскалывать каплю', en: 'It should split the drop' } },
      { value: 'hollow', label: { ru: 'Он должен помещаться в углубление или выемку', en: 'It should sit inside a hollow or indentation' } },
      { value: 'scar', label: { ru: 'Он должен выглядеть как шрам или след', en: 'It should look like a scar or trace' } },
      { value: 'protect', label: { ru: 'Он должен защищать или покрывать каплю', en: 'It should protect or cover the drop' } },
      { value: 'fragments', label: { ru: 'Он должен выглядеть как внешние фрагменты, прикреплённые к капле', en: 'It should look like external fragments attached to the drop' } },
    ]),
  },
  {
    id: 'metalTexture', section: 'form', kind: 'choice', multiple: true, max: 2, required: true, other: true,
    groups: METAL_TEXTURE_GROUPS, icons: METAL_TEXTURE_ICONS,
    text: { ru: 'Какая металлическая поверхность ближе всего вашему паразиту?', en: 'What kind of metal surface feels closest to your parasite?' },
    hint: { ru: 'Выберите до 2 вариантов.', en: 'Choose up to 2.' },
    options: withOther([
      { value: 'polished', label: { ru: 'Зеркально отполированная', en: 'Mirror-polished' } },
      { value: 'matte', label: { ru: 'Матовая', en: 'Matte' } },
      { value: 'oxidized', label: { ru: 'Тёмная / окисленная', en: 'Dark / oxidized' } },
      { value: 'rough', label: { ru: 'Шероховатая', en: 'Rough' } },
      { value: 'liquid', label: { ru: 'Гладкая, будто жидкая', en: 'Smooth and liquid-like' } },
      { value: 'sharp', label: { ru: 'Остро-гранёная', en: 'Sharp-edged' } },
      { value: 'hammered', label: { ru: 'Кованая', en: 'Hammered' } },
      { value: 'scratched', label: { ru: 'Царапанная', en: 'Scratched' } },
      { value: 'burned', label: { ru: 'Обожжённая / дымчатая', en: 'Burned / smoky' } },
      { value: 'organic', label: { ru: 'Органичная и неровная', en: 'Organic and uneven' } },
      { value: 'geometric', label: { ru: 'Геометричная и точная', en: 'Geometric and precise' } },
    ]),
  },

  // Раздел 4. Ассоциация запаха
  {
    id: 'scentAssoc', section: 'scent', kind: 'choice', required: true, cards: true, other: true, groups: SCENT_GROUPS, icons: SCENT_ICONS,
    text: { ru: 'Если бы ваш главный паразит имел запах, какое семейство ароматов описывало бы его лучше всего?',
      en: 'If your main parasite had a scent, which scent family would describe it best?' },
    options: withOther(SCENT_OPTIONS),
  },
  {
    id: 'scentIntensity', section: 'scent', kind: 'choice', required: true,
    text: { ru: 'Насколько интенсивным должен быть запах внутри капли?', en: 'How intense should the scent inside the drop be?' },
    options: [
      { value: 'faint', label: { ru: 'Почти неуловимый, очень интимный', en: 'Almost invisible, very intimate' } },
      { value: 'soft', label: { ru: 'Мягкий, близкий к коже', en: 'Soft and close to the skin' } },
      { value: 'noticeable', label: { ru: 'Заметный при прикосновении или открытии', en: 'Noticeable when touched or opened' } },
      { value: 'strong', label: { ru: 'Сильный и атмосферный', en: 'Strong and atmospheric' } },
      { value: 'heavy', label: { ru: 'Тяжёлый и незабываемый', en: 'Heavy and unforgettable' } },
    ],
  },
  {
    id: 'scentTemperature', section: 'scent', kind: 'choice', required: true,
    text: { ru: 'Какая температура у запаха вашего паразита?', en: 'What temperature does your parasite’s scent have?' },
    options: [
      { value: 'cold', label: { ru: 'Холодная', en: 'Cold' } }, { value: 'cool', label: { ru: 'Прохладная', en: 'Cool' } },
      { value: 'neutral', label: { ru: 'Нейтральная', en: 'Neutral' } }, { value: 'warm', label: { ru: 'Тёплая', en: 'Warm' } },
      { value: 'hot', label: { ru: 'Горячая / обжигающая', en: 'Hot / burning' } },
    ],
  },
  {
    id: 'scentDensity', section: 'scent', kind: 'choice', required: true,
    text: { ru: 'Какая плотность у запаха вашего паразита?', en: 'What density does your parasite’s scent have?' },
    options: [
      { value: 'transparent', label: { ru: 'Прозрачная / едва уловимая', en: 'Transparent / barely there' } },
      { value: 'airy', label: { ru: 'Воздушная', en: 'Airy' } }, { value: 'soft', label: { ru: 'Мягкая', en: 'Soft' } },
      { value: 'dense', label: { ru: 'Плотная', en: 'Dense' } }, { value: 'suffocating', label: { ru: 'Тяжёлая / удушающая', en: 'Heavy / suffocating' } },
    ],
  },

  // Раздел 5. Предложенное сочетание
  {
    id: 'suggestedAccuracy', section: 'combination', kind: 'suggestion', required: true,
    text: { ru: 'На основе вашего главного паразита мы предлагаем возможное сочетание формы и запаха. Кажется ли вам это сочетание точным?',
      en: 'Based on your main parasite, we suggest a possible combination of form and scent. Does this combination feel accurate to you?' },
    options: [
      { value: 'accurate', label: { ru: 'Да, это точно', en: 'Yes, it feels accurate' } },
      { value: 'change_form', label: { ru: 'Отчасти — я бы изменил(а) форму', en: 'Partly — I would change the form' }, changesForm: true },
      { value: 'change_scent', label: { ru: 'Отчасти — я бы изменил(а) запах', en: 'Partly — I would change the scent' }, changesScent: true },
      { value: 'change_both', label: { ru: 'Нет — я бы изменил(а) и форму, и запах', en: 'No — I would change both form and scent' }, changesForm: true, changesScent: true },
    ],
  },
  {
    id: 'altForm', section: 'combination', kind: 'choice', required: true, other: true, groups: FORM_GROUPS, icons: FORM_ICONS,
    text: { ru: 'Если бы вы изменили предложенную форму, какая форма кажется вам более точной?',
      en: 'If you would change the suggested form, which form feels more accurate?' },
    options: withOther(FORM_OPTIONS),
    showIf: (a) => QUESTIONS.find((q) => q.id === 'suggestedAccuracy').options
      .find((o) => o.value === a.suggestedAccuracy)?.changesForm === true,
  },
  {
    id: 'altScent', section: 'combination', kind: 'choice', required: true, other: true, groups: SCENT_GROUPS, icons: SCENT_ICONS,
    text: { ru: 'Если бы вы изменили предложенный запах, какое семейство ароматов кажется вам более точным?',
      en: 'If you would change the suggested scent, which scent family feels more accurate?' },
    options: withOther(SCENT_OPTIONS),
    showIf: (a) => QUESTIONS.find((q) => q.id === 'suggestedAccuracy').options
      .find((o) => o.value === a.suggestedAccuracy)?.changesScent === true,
  },

  // Раздел 6. Телесные и эмоциональные детали
  {
    id: 'physicalSensation', section: 'sensory', kind: 'choice', multiple: true, max: 3, required: true, other: true,
    groups: SENSATION_GROUPS, icons: SENSATION_ICONS,
    text: { ru: 'Когда этот паразит появляется, что вы физически ощущаете?', en: 'When this parasite appears, what does it feel like physically?' },
    hint: { ru: 'Выберите до 3 вариантов.', en: 'Choose up to 3.' },
    options: withOther([
      { value: 'cold', label: { ru: 'Холод', en: 'Cold' } }, { value: 'hot', label: { ru: 'Жар', en: 'Hot' } },
      { value: 'sharp', label: { ru: 'Резкость', en: 'Sharp' } }, { value: 'heavy', label: { ru: 'Тяжесть', en: 'Heavy' } },
      { value: 'tight', label: { ru: 'Стянутость', en: 'Tight' } },
      { value: 'empty', label: { ru: 'Пустота', en: 'Empty' } }, { value: 'burning', label: { ru: 'Жжение', en: 'Burning' } },
      { value: 'numb', label: { ru: 'Онемение', en: 'Numb' } }, { value: 'pulsating', label: { ru: 'Пульсация', en: 'Pulsating' } },
      { value: 'growing', label: { ru: 'Рост', en: 'Growing' } }, { value: 'splitting', label: { ru: 'Раскалывание', en: 'Splitting' } },
      { value: 'sinking', label: { ru: 'Погружение', en: 'Sinking' } }, { value: 'crawling', label: { ru: 'Ползание', en: 'Crawling' } },
    ]),
  },
  {
    id: 'emotionalTone', section: 'sensory', kind: 'choice', required: true, other: true, groups: EMOTION_GROUPS, icons: EMOTION_ICONS,
    text: { ru: 'Какой эмоциональный тон ближе всего вашему паразиту?', en: 'Which emotional tone is closest to your parasite?' },
    options: withOther([
      { value: 'fear', label: { ru: 'Страх', en: 'Fear' } }, { value: 'shame', label: { ru: 'Стыд', en: 'Shame' } },
      { value: 'guilt', label: { ru: 'Вина', en: 'Guilt' } }, { value: 'anger', label: { ru: 'Гнев', en: 'Anger' } },
      { value: 'sadness', label: { ru: 'Грусть', en: 'Sadness' } }, { value: 'pressure', label: { ru: 'Давление', en: 'Pressure' } },
      { value: 'emptiness', label: { ru: 'Пустота', en: 'Emptiness' } },
      { value: 'control', label: { ru: 'Контроль', en: 'Control' } }, { value: 'helplessness', label: { ru: 'Беспомощность', en: 'Helplessness' } },
      { value: 'anxiety', label: { ru: 'Тревога', en: 'Anxiety' } },
    ]),
  },
  {
    id: 'weight', section: 'sensory', kind: 'choice', required: true,
    text: { ru: 'Насколько тяжёлым ощущается ваш паразит?', en: 'How heavy does your parasite feel?' },
    options: [
      { value: 'weightless', label: { ru: 'Почти невесомый', en: 'Almost weightless' } }, { value: 'light', label: { ru: 'Лёгкий', en: 'Light' } },
      { value: 'medium', label: { ru: 'Средний', en: 'Medium' } }, { value: 'heavy', label: { ru: 'Тяжёлый', en: 'Heavy' } },
      { value: 'extreme', label: { ru: 'Чрезвычайно тяжёлый', en: 'Extremely heavy' } },
    ],
  },
  {
    id: 'speed', section: 'sensory', kind: 'choice', required: true,
    text: { ru: 'Как обычно появляется ваш паразит?', en: 'How does your parasite usually appear?' },
    options: [
      { value: 'gradual', label: { ru: 'Медленно, постепенно', en: 'Slowly, gradually' } },
      { value: 'sudden', label: { ru: 'Внезапно, как резкое вторжение', en: 'Suddenly, like a sharp interruption' } },
      { value: 'waves', label: { ru: 'Волнами', en: 'In waves' } },
      { value: 'repetitive', label: { ru: 'Повторяясь, снова и снова', en: 'Repetitively, again and again' } },
      { value: 'constant', label: { ru: 'Постоянно, как фоновое присутствие', en: 'Constantly, as a background presence' } },
      { value: 'chaotic', label: { ru: 'Хаотично, без закономерности', en: 'Chaotically, without pattern' } },
    ],
  },

  // Раздел 7. Момент и память
  {
    id: 'momentInterruption', section: 'memory', kind: 'text', long: true, required: false,
    text: { ru: 'Опишите один недавний момент, который был прерван этим паразитом.',
      en: 'Describe one recent moment that was interrupted by this parasite.' },
    hint: { ru: '«Я ужинал(а) с друзьями, но продолжал(а) думать о деньгах».\n«Я гулял(а) на улице, но не мог(ла) перестать сравнивать свою жизнь с чужой».\n«Я хотел(а) насладиться тихим утром, но новости заставили меня почувствовать себя в опасности».',
      en: '“I was having dinner with my friends, but I kept thinking about money.”\n“I was walking outside, but I could not stop comparing my life to someone else’s.”\n“I wanted to enjoy a quiet morning, but the news made me feel unsafe.”' },
  },
  {
    id: 'oneSentence', section: 'memory', kind: 'text', long: true, required: false,
    text: { ru: 'Если бы вы могли описать своего паразита одним предложением, каким бы оно было?',
      en: 'If you could describe your parasite in one sentence, what would it be?' },
    hint: { ru: '«Это похоже на корни, прорастающие сквозь трещину». «Это острая металлическая мысль под рёбрами». «Пахнет холодным дымом и старым деревом». «Он обвивает всё, что я люблю».',
      en: '“It feels like roots growing through a crack.” “It is a sharp metallic thought behind my ribs.” “It smells like cold smoke and old wood.” “It wraps around everything I love.”' },
  },

  // Раздел 8. Основная информация
  {
    id: 'age', section: 'basic', kind: 'choice', required: true,
    text: { ru: 'Сколько вам лет?', en: 'What is your age?' },
    options: [
      { value: 'u18', label: { ru: 'До 18', en: 'Under 18' } }, { value: '18-24', label: { ru: '18–24', en: '18–24' } },
      { value: '25-34', label: { ru: '25–34', en: '25–34' } }, { value: '35-44', label: { ru: '35–44', en: '35–44' } },
      { value: '45-54', label: { ru: '45–54', en: '45–54' } }, { value: '55-64', label: { ru: '55–64', en: '55–64' } },
      { value: '65+', label: { ru: '65+', en: '65+' } },
    ],
  },
  {
    id: 'country', section: 'basic', kind: 'text', required: true,
    text: { ru: 'В какой стране вы сейчас живёте?', en: 'What country do you currently live in?' },
    suggestions: COUNTRIES,
    onSelect: (item, a) => { a.countryCode = item.code; },
    onInput: (a) => { delete a.countryCode; },
  },
  {
    id: 'city', section: 'basic', kind: 'text', required: true,
    text: { ru: 'В каком городе вы сейчас живёте?', en: 'What city do you currently live in?' },
    dynamicSuggestions: (a) => {
      if (a.countryCode) {
        const local = CITIES.filter((c) => c.country === a.countryCode);
        if (local.length) return local;
      }
      return CITIES;
    },
  },
  {
    id: 'gender', section: 'basic', kind: 'choice', required: true, other: true,
    text: { ru: 'Как вы определяете свой гендер?', en: 'How do you identify your gender?' },
    options: withOther([
      { value: 'female', label: { ru: 'Женский', en: 'Female' } }, { value: 'male', label: { ru: 'Мужской', en: 'Male' } },
      { value: 'nonbinary', label: { ru: 'Небинарный', en: 'Non-binary' } },
      { value: 'na', label: { ru: 'Предпочитаю не указывать', en: 'Prefer not to say' } },
    ]),
  },
  {
    id: 'occupation', section: 'basic', kind: 'text', required: false,
    text: { ru: 'Какова ваша текущая профессия или сфера деятельности?', en: 'What is your current occupation or field of work?' },
    hint: { ru: 'Например: художник, дизайнер, предприниматель, студент, менеджер, родитель, врач, учитель и т. д.',
      en: 'Examples: artist, designer, entrepreneur, student, manager, parent, doctor, teacher, etc.' },
  },

  // Раздел 9. Согласие
  {
    id: 'consentAnswers', section: 'consent', kind: 'choice', required: true,
    text: { ru: 'Может ли дизайнер использовать ваши анонимные ответы как источник вдохновения для коллекции?',
      en: 'May the designer use your anonymous answers as inspiration for the collection?' },
    options: [{ value: 'yes', label: { ru: 'Да', en: 'Yes' } }, { value: 'no', label: { ru: 'Нет', en: 'No' } }],
  },
  {
    id: 'consentQuotes', section: 'consent', kind: 'choice', required: true,
    text: { ru: 'Может ли дизайнер использовать короткие анонимные цитаты из ваших ответов в презентациях, текстах или материалах выставки?',
      en: 'May the designer use short anonymous quotes from your answers in presentations, texts, or exhibition materials?' },
    options: [
      { value: 'anon', label: { ru: 'Да, анонимно', en: 'Yes, anonymously' } },
      { value: 'name', label: { ru: 'Да, с указанием моего имени', en: 'Yes, with my first name' } },
      { value: 'no', label: { ru: 'Нет', en: 'No' } },
    ],
  },
  {
    id: 'contact', section: 'consent', kind: 'choice', required: true,
    text: { ru: 'Хотели бы вы получать новости о работе или коллекции?', en: 'Would you like to receive updates about the piece or collection?' },
    options: [{ value: 'yes', label: { ru: 'Да', en: 'Yes' } }, { value: 'no', label: { ru: 'Нет', en: 'No' } }],
  },
  {
    id: 'email', section: 'consent', kind: 'text', required: true, inputType: 'email',
    text: { ru: 'Оставьте, пожалуйста, ваш email:', en: 'Please leave your email:' },
    showIf: (a) => a.contact === 'yes',
  },
];
