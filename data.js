// Questionnaire content and flow definition for the "Parasite" collection survey.
// Trilingual: every respondent-facing string is `{ ru, en, es }`; app.js resolves the
// active one via t(). Trimmed from the source brief to the questions that feed the
// actual design brief (metal form, scent, sensory profile) plus required consent —
// demographic and redundant/lower-impact questions were dropped (see the cut list in
// app history).

const LANGS = ['ru', 'en', 'es'];

const UI = {
  start: { ru: 'Начать', en: 'Start', es: 'Comenzar' },
  next: { ru: 'Далее', en: 'Next', es: 'Siguiente' },
  back: { ru: 'Назад', en: 'Back', es: 'Atrás' },
  finish: { ru: 'Завершить', en: 'Finish', es: 'Finalizar' },
  resetLink: { ru: 'Начать заново', en: 'Start over', es: 'Empezar de nuevo' },
  resetConfirm: {
    ru: 'Начать анкету заново? Все текущие ответы будут удалены.',
    en: 'Start the questionnaire over? All your current answers will be deleted.',
    es: '¿Reiniciar el cuestionario? Se eliminarán todas tus respuestas actuales.',
  },
  errorChoice: { ru: 'Пожалуйста, выберите вариант.', en: 'Please choose an option.', es: 'Por favor, elige una opción.' },
  errorChoiceMulti: { ru: 'Пожалуйста, выберите хотя бы один вариант.', en: 'Please choose at least one option.', es: 'Por favor, elige al menos una opción.' },
  errorOther: { ru: 'Пожалуйста, опишите свой вариант.', en: 'Please describe your own answer.', es: 'Por favor, describe tu propia respuesta.' },
  errorText: { ru: 'Пожалуйста, заполните это поле.', en: 'Please fill in this field.', es: 'Por favor, completa este campo.' },
  errorMatrix: { ru: 'Пожалуйста, оцените каждый пункт.', en: 'Please rate every item.', es: 'Por favor, valora cada punto.' },
  otherOptionLabel: { ru: 'Другое', en: 'Other', es: 'Otro' },
  otherPlaceholder: { ru: 'Опишите свой вариант…', en: 'Describe your own answer…', es: 'Describe tu propia respuesta…' },
  answerPlaceholder: { ru: 'Ваш ответ', en: 'Your answer', es: 'Tu respuesta' },
  matrixOtherPlaceholder: { ru: 'Если да, опишите…', en: 'If yes, describe…', es: 'Si es así, descríbelo…' },
  thankYouTitle: { ru: 'Спасибо!', en: 'Thank you!', es: '¡Gracias!' },
  thankYouBody: {
    ru: 'Ваши ответы сохранены в этом браузере.',
    en: 'Your answers are saved in this browser.',
    es: 'Tus respuestas se han guardado en este navegador.',
  },
  retryBtn: { ru: 'Отправить ещё раз', en: 'Send again', es: 'Enviar de nuevo' },
  sendingHint: {
    ru: 'Отправляем ваши ответы…',
    en: 'Sending your answers…',
    es: 'Enviando tus respuestas…',
  },
  sendHint: {
    ru: 'Ваши ответы будут отправлены нам напрямую, без каких-либо действий с вашей стороны.',
    en: 'Your answers are sent to us directly — no extra steps on your side.',
    es: 'Tus respuestas se envían directamente, sin ningún paso adicional de tu parte.',
  },
  sendSuccess: {
    ru: 'Спасибо! Ваши ответы отправлены.',
    en: 'Thank you! Your answers have been sent.',
    es: '¡Gracias! Tus respuestas han sido enviadas.',
  },
  sendError: {
    ru: 'Не удалось отправить. Проверьте соединение и попробуйте ещё раз.',
    en: 'Couldn’t send. Check your connection and try again.',
    es: 'No se pudo enviar. Comprueba tu conexión e inténtalo de nuevo.',
  },
  restartBtn: { ru: 'Пройти анкету заново', en: 'Take the survey again', es: 'Volver a hacer el cuestionario' },
  summaryTitle: { ru: 'Ваш профиль «паразитов»', en: 'Your “parasite” profile', es: 'Tu perfil de «parásitos»' },
  summaryHint: {
    ru: 'Так распределились ваши оценки из раздела 1 — чем длиннее полоса, тем сильнее ощущается паразит.',
    en: 'This is how your ratings from section 1 break down — the longer the bar, the stronger that parasite feels.',
    es: 'Así se distribuyen tus valoraciones de la sección 1 — cuanto más larga la barra, más fuerte se siente ese parásito.',
  },
  errorEmail: { ru: 'Пожалуйста, укажите корректный email.', en: 'Please enter a valid email address.', es: 'Por favor, introduce un email válido.' },
  revealTitle: { ru: 'Ваш портрет паразита', en: 'Your Parasite Portrait', es: 'Tu Retrato de Parásito' },
  revealIntro: {
    ru: 'То, что скрывалось в ваших ответах, обрело форму, запах и голос — знакомьтесь.',
    en: 'What was hiding in your answers has taken on a form, a scent, and a voice — meet it.',
    es: 'Lo que se escondía en tus respuestas ha tomado forma, aroma y voz — conócelo.',
  },
  revealFormLabel: { ru: 'Форма', en: 'Form', es: 'Forma' },
  revealScentLabel: { ru: 'Запах', en: 'Scent', es: 'Aroma' },
  revealParasiteLabel: { ru: 'Главный паразит', en: 'Main parasite', es: 'Parásito principal' },
  revealNarrativeLabel: { ru: 'Описание', en: 'Description', es: 'Descripción' },
  exportSuggestedLabel: { ru: 'Предложенное сочетание', en: 'Suggested combination', es: 'Combinación sugerida' },
  exportAnswersHeading: { ru: 'ОТВЕТЫ', en: 'ANSWERS', es: 'RESPUESTAS' },
  revealQuoteLabel: { ru: 'В ваших словах', en: 'In your words', es: 'En tus palabras' },
  revealFallbackText: {
    ru: 'Ваш паразит не уместился в наш список — он настолько свой, что ускользает от готовых образов.',
    en: 'Your parasite did not fit our list — it is so much your own that it slips past any ready-made image.',
    es: 'Tu parásito no encajó en nuestra lista — es tan tuyo que se escapa de cualquier imagen predefinida.',
  },
};

const SECTIONS = [
  { id: 'parasites', title: { ru: 'Раздел 1. Определение ваших «паразитов»', en: 'Section 1. Identifying your “parasites”', es: 'Sección 1. Identificando tus «parásitos»' } },
  { id: 'main', title: { ru: 'Раздел 2. Главный паразит', en: 'Section 2. Main parasite', es: 'Sección 2. Parásito principal' } },
  { id: 'form', title: { ru: 'Раздел 3. Ассоциация формы', en: 'Section 3. Form association', es: 'Sección 3. Asociación de forma' } },
  { id: 'scent', title: { ru: 'Раздел 4. Ассоциация запаха', en: 'Section 4. Scent association', es: 'Sección 4. Asociación de aroma' } },
  { id: 'combination', title: { ru: 'Раздел 5. Предложенное сочетание', en: 'Section 5. Suggested combination', es: 'Sección 5. Combinación sugerida' } },
  { id: 'sensory', title: { ru: 'Раздел 6. Телесные и эмоциональные детали', en: 'Section 6. Sensory and emotional details', es: 'Sección 6. Detalles corporales y emocionales' } },
  { id: 'memory', title: { ru: 'Раздел 7. Момент и память', en: 'Section 7. Moment and memory', es: 'Sección 7. Momento y memoria' } },
  { id: 'basic', title: { ru: 'Раздел 8. Основная информация', en: 'Section 8. Basic information', es: 'Sección 8. Información básica' } },
  { id: 'consent', title: { ru: 'Раздел 9. Согласие', en: 'Section 9. Consent', es: 'Sección 9. Consentimiento' } },
];

const INTRO = {
  title: { ru: 'Анкета для коллекции «Паразит»', en: 'Questionnaire for the “Parasite” collection', es: 'Cuestionario para la colección «Parásito»' },
  paragraphs: [
    {
      ru: '«Паразит» — коллекция украшений о том, что мешает нам быть здесь и сейчас: тревоги и навязчивые мысли, которые превращаются в металл, обвивающий или пронзающий керамическую каплю.',
      en: '“Parasite” is a jewellery collection about what keeps us from being present: worries and intrusive thoughts that turn into metal — wrapping around or piercing a ceramic drop.',
      es: '«Parásito» es una colección de joyería sobre lo que nos impide estar presentes: preocupaciones y pensamientos intrusivos que se convierten en metal — envolviendo o atravesando una gota de cerámica.',
    },
    {
      ru: 'Ответьте на несколько вопросов о том, что «паразитирует» в вашей голове.',
      en: 'Answer a few questions about what “parasitises” your mind.',
      es: 'Responde a algunas preguntas sobre lo que «parasita» tu mente.',
    },
    {
      ru: 'Это займёт 7–10 минут. Ответы анонимны и помогут в создании коллекции.',
      en: 'It takes 7–10 minutes. Answers are anonymous and will help shape the collection.',
      es: 'Toma entre 7 y 10 minutos. Las respuestas son anónimas y ayudarán a dar forma a la colección.',
    },
  ],
  promise: {
    ru: 'В финале вас ждёт именно ваш портрет паразита — форма, аромат и история, рождённые только из ваших ответов.',
    en: 'At the end, your very own parasite portrait awaits — a form, a scent, and a story, born only from your answers.',
    es: 'Al final te espera tu propio retrato de parásito — una forma, un aroma y una historia, nacidos solo de tus respuestas.',
  },
  cta: { ru: 'Начать', en: 'Start', es: 'Comenzar' },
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
  { title: { ru: 'Внешние обстоятельства', en: 'External circumstances', es: 'Circunstancias externas' }, values: ['financial', 'career', 'time', 'global'] },
  { title: { ru: 'Отношения с людьми', en: 'Relationships with people', es: 'Relaciones con las personas' }, values: ['family', 'social', 'loneliness'] },
  { title: { ru: 'Внутреннее состояние', en: 'Inner state', es: 'Estado interior' }, values: ['guilt', 'control', 'future', 'health'] },
];

const FORM_GROUPS = [
  { title: { ru: 'Растущие и связывающие формы', en: 'Growing & binding forms', es: 'Formas que crecen y atan' }, values: ['branching', 'tendrils', 'spiral'] },
  { title: { ru: 'Острые и разрушающие формы', en: 'Sharp & breaking forms', es: 'Formas afiladas y destructivas' }, values: ['spike', 'crack', 'fragments', 'hook'] },
  { title: { ru: 'Плотные и защитные формы', en: 'Dense & protective forms', es: 'Formas densas y protectoras' }, values: ['knot', 'cluster', 'seam', 'armor'] },
];

const SCENT_GROUPS = [
  { title: { ru: 'Тёплые и глубокие', en: 'Warm & deep', es: 'Cálidos y profundos' }, values: ['woody', 'resinous', 'amber', 'leather'] },
  { title: { ru: 'Свежие и чистые', en: 'Fresh & clean', es: 'Frescos y limpios' }, values: ['citrus', 'herbal', 'mineral', 'floral'] },
  { title: { ru: 'Яркие и интенсивные', en: 'Bold & intense', es: 'Intensos y audaces' }, values: ['spicy', 'sweet', 'metallic'] },
];

const FORM_REL_GROUPS = [
  { title: { ru: 'Прорастает', en: 'Emerges', es: 'Emerge' }, values: ['grow', 'hollow'] },
  { title: { ru: 'Повреждает', en: 'Damages', es: 'Daña' }, values: ['pierce', 'split', 'scar'] },
  { title: { ru: 'Окружает', en: 'Surrounds', es: 'Rodea' }, values: ['wrap', 'protect', 'fragments'] },
];

const METAL_TEXTURE_GROUPS = [
  { title: { ru: 'Гладкие поверхности', en: 'Smooth surfaces', es: 'Superficies lisas' }, values: ['polished', 'matte', 'liquid'] },
  { title: { ru: 'Обработанные поверхности', en: 'Worked surfaces', es: 'Superficies trabajadas' }, values: ['hammered', 'scratched', 'burned', 'oxidized'] },
  { title: { ru: 'Природные и точные формы', en: 'Natural & precise textures', es: 'Texturas naturales y precisas' }, values: ['rough', 'organic', 'sharp', 'geometric'] },
];

const SENSATION_GROUPS = [
  { title: { ru: 'Температура и боль', en: 'Temperature & pain', es: 'Temperatura y dolor' }, values: ['cold', 'hot', 'burning', 'sharp'] },
  { title: { ru: 'Тяжесть и давление', en: 'Weight & pressure', es: 'Peso y presión' }, values: ['heavy', 'tight', 'sinking'] },
  { title: { ru: 'Движение', en: 'Movement', es: 'Movimiento' }, values: ['pulsating', 'growing', 'splitting', 'crawling'] },
  { title: { ru: 'Онемение и пустота', en: 'Numbness & emptiness', es: 'Entumecimiento y vacío' }, values: ['numb', 'empty'] },
];

const EMOTION_GROUPS = [
  { title: { ru: 'Страх и тревога', en: 'Fear & anxiety', es: 'Miedo y ansiedad' }, values: ['fear', 'anxiety'] },
  { title: { ru: 'Тяжёлые чувства к себе', en: 'Heavy feelings toward yourself', es: 'Sentimientos difíciles hacia uno mismo' }, values: ['shame', 'guilt', 'helplessness'] },
  { title: { ru: 'Грусть и пустота', en: 'Sadness & emptiness', es: 'Tristeza y vacío' }, values: ['sadness', 'emptiness'] },
  { title: { ru: 'Напряжение', en: 'Tension', es: 'Tensión' }, values: ['anger', 'pressure', 'control'] },
];

// ---------- taxonomies ----------

const PARASITE_OPTIONS = [
  { value: 'financial', code: 'FIN', label: { ru: 'Финансовая тревога', en: 'Financial anxiety', es: 'Ansiedad financiera' } },
  { value: 'family', code: 'FAM', label: { ru: 'Напряжение в семье и отношениях', en: 'Family and relationship tension', es: 'Tensión familiar y de pareja' } },
  { value: 'career', code: 'CAR', label: { ru: 'Давление карьеры и результативности', en: 'Career and performance pressure', es: 'Presión de carrera y rendimiento' } },
  { value: 'time', code: 'TIM', label: { ru: 'Давление времени', en: 'Time pressure', es: 'Presión del tiempo' } },
  { value: 'health', code: 'HLT', label: { ru: 'Тревога о здоровье и теле', en: 'Health and body anxiety', es: 'Ansiedad por la salud y el cuerpo' } },
  { value: 'social', code: 'SOC', label: { ru: 'Социальное сравнение и неуверенность в себе', en: 'Social comparison and self-doubt', es: 'Comparación social e inseguridad' } },
  { value: 'loneliness', code: 'LON', label: { ru: 'Одиночество или эмоциональная пустота', en: 'Loneliness or emotional emptiness', es: 'Soledad o vacío emocional' } },
  { value: 'future', code: 'FUT', label: { ru: 'Неопределённость будущего', en: 'Uncertainty about the future', es: 'Incertidumbre sobre el futuro' } },
  { value: 'guilt', code: 'GUL', label: { ru: 'Вина и ответственность', en: 'Guilt and responsibility', es: 'Culpa y responsabilidad' } },
  { value: 'control', code: 'CON', label: { ru: 'Контроль и перфекционизм', en: 'Control and perfectionism', es: 'Control y perfeccionismo' } },
  { value: 'global', code: 'GLB', label: { ru: 'Глобальная нестабильность и тревога о мире', en: 'Global instability and world anxiety', es: 'Inestabilidad global y ansiedad por el mundo' } },
];

const FORM_OPTIONS = [
  { value: 'branching', code: 'BRG', photo: 'photos/branching.jpg', label: { ru: 'Корни', en: 'Roots', es: 'Raíces' },
    desc: { ru: 'Живой, неконтролируемый рост', en: 'Living, uncontrolled growth', es: 'Crecimiento vivo e incontrolable' },
    descFull: { ru: 'Форма, которая распространяется как корни, вены, кораллы или неконтролируемый рост. Ощущается органичной, расширяющейся, живой и трудно останавливаемой.',
      en: 'A form that spreads like roots, veins, coral, or uncontrolled growth. It feels organic, expanding, alive, and difficult to stop.',
      es: 'Una forma que se extiende como raíces, venas, coral o crecimiento incontrolado. Se siente orgánica, expansiva, viva y difícil de detener.' } },
  { value: 'spike', code: 'SPI', photo: 'photos/spike.jpg', label: { ru: 'Острый шип', en: 'Sharp spike', es: 'Púa afilada' },
    desc: { ru: 'Резкая, внезапная боль', en: 'Sharp, sudden pain', es: 'Dolor agudo y repentino' },
    descFull: { ru: 'Тонкая, пронзающая, игольчатая форма. Ощущается болезненной, точной, вторгающейся и внезапной.',
      en: 'A thin, piercing, needle-like form. It feels painful, precise, intrusive, and sudden.',
      es: 'Una forma delgada, punzante, como una aguja. Se siente dolorosa, precisa, invasiva y repentina.' } },
  { value: 'knot', code: 'KNT', photo: 'photos/knot.jpg', label: { ru: 'Тяжёлый узел', en: 'Heavy knot', es: 'Nudo pesado' },
    desc: { ru: 'Тяжело — и не сдвинуть', en: 'Heavy, stuck in place', es: 'Pesado — e imposible de mover' },
    descFull: { ru: 'Плотная, округлая, компактная масса. Ощущается тяжёлой, застрявшей, концентрированной и трудно устраняемой.',
      en: 'A dense, rounded, compact mass. It feels heavy, stuck, concentrated, and difficult to remove.',
      es: 'Una masa densa, redondeada y compacta. Se siente pesada, atascada, concentrada y difícil de eliminar.' } },
  { value: 'tendrils', code: 'ENT', photo: 'photos/tendrils.jpg', photoCredit: 'Bernal Saborio / CC BY-SA 2.0', label: { ru: 'Спутанные усики', en: 'Entangled tendrils', es: 'Zarcillos enredados' },
    desc: { ru: 'Спутанное и зависимое', en: 'Tangled and dependent', es: 'Enredado y dependiente' },
    descFull: { ru: 'Несколько линий или ветвей, переплетённых друг с другом. Ощущается эмоциональной, связанной с отношениями, зависимой и трудно разделяемой.',
      en: 'Several lines or branches twisted around each other. It feels emotional, relational, dependent, and hard to separate.',
      es: 'Varias líneas o ramas entrelazadas entre sí. Se siente emocional, relacional, dependiente y difícil de separar.' } },
  { value: 'crack', code: 'CRK', photo: 'photos/crack.jpg', label: { ru: 'Трещина', en: 'Crack', es: 'Grieta' },
    desc: { ru: 'Давление, рвущееся наружу', en: 'Pressure breaking through', es: 'Presión que rompe hacia afuera' },
    descFull: { ru: 'Резкий разрыв, шрам или разрыв на поверхности. Ощущается как давление, прорывающееся изнутри или снаружи.',
      en: 'A sharp opening, scar, or rupture in the surface. It feels like pressure breaking through from inside or outside.',
      es: 'Una apertura brusca, cicatriz o ruptura en la superficie. Se siente como presión que se abre paso desde dentro o fuera.' } },
  { value: 'spiral', code: 'SPL', photo: 'photos/spiral.jpg', label: { ru: 'Спираль', en: 'Spiral', es: 'Espiral' },
    desc: { ru: 'Замкнутый повторяющийся цикл', en: 'A repeating, tightening loop', es: 'Un ciclo repetitivo y cerrado' },
    descFull: { ru: 'Круговое, повторяющееся, сжимающееся движение. Ощущается как чрезмерное обдумывание, повторение, спешка или ловушка.',
      en: 'A circular, repetitive, tightening movement. It feels like overthinking, repetition, rushing, or being trapped in a loop.',
      es: 'Un movimiento circular, repetitivo, que se cierra. Se siente como pensar demasiado, repetición, prisa o quedar atrapado en un bucle.' } },
  { value: 'cluster', code: 'CLU', photo: 'photos/cluster.jpg', label: { ru: 'Скопление узелков', en: 'Cluster of nodules', es: 'Racimo de nódulos' },
    desc: { ru: 'Тревожно размножается', en: 'Anxious and multiplying', es: 'Se multiplica con ansiedad' },
    descFull: { ru: 'Небольшие округлые элементы, собранные вместе — как клетки, семена, пузырьки или наросты. Ощущается телесной, тревожной, размножающейся или неконтролируемой.',
      en: 'Small rounded elements gathered together, like cells, seeds, bubbles, or growths. It feels bodily, anxious, multiplying, or uncontrollable.',
      es: 'Pequeños elementos redondeados agrupados — como células, semillas, burbujas o crecimientos. Se siente corporal, ansioso, que se multiplica o incontrolable.' } },
  { value: 'seam', code: 'SEM', photo: 'photos/seam.jpg', label: { ru: 'Металлический шов', en: 'Metal seam', es: 'Costura metálica' },
    desc: { ru: 'Скрыто, но всегда рядом', en: 'Hidden, but always there', es: 'Oculto, pero siempre presente' },
    descFull: { ru: 'Тихая линия, встроенная в каплю. Ощущается контролируемой, скрытой, интернализированной — почти невидимой, но всегда присутствующей.',
      en: 'A quiet line embedded into the drop. It feels controlled, hidden, internalised — almost invisible but always present.',
      es: 'Una línea silenciosa incrustada en la gota. Se siente controlada, oculta, interiorizada — casi invisible pero siempre presente.' } },
  { value: 'hook', code: 'HOK', photo: 'photos/hook.jpg', label: { ru: 'Зазубренный крюк', en: 'Barbed hook', es: 'Gancho con púas' },
    desc: { ru: 'Цепляет и не отпускает', en: 'Grips and won’t let go', es: 'Se aferra y no suelta' },
    descFull: { ru: 'Форма, которая хватает, цепляет или цепляется. Ощущается липкой, трудно отделяемой, эмоционально притягивающей.',
      en: 'A form that grabs, catches, or clings. It feels sticky, difficult to detach from, emotionally pulling.',
      es: 'Una forma que agarra, atrapa o se aferra. Se siente pegajosa, difícil de despegar, emocionalmente atrayente.' } },
  { value: 'armor', code: 'ARM', photo: 'photos/armor.jpg', label: { ru: 'Броня', en: 'Armor', es: 'Armadura' },
    desc: { ru: 'Защита и закрытость', en: 'Guarded and defensive', es: 'Protegido y a la defensiva' },
    descFull: { ru: 'Металлическая структура, частично покрывающая или защищающая каплю. Ощущается защитной, настороженной, закрытой или огороженной.',
      en: 'A metal structure that partly covers or protects the drop. It feels defensive, guarded, closed, or shielded.',
      es: 'Una estructura metálica que cubre o protege parcialmente la gota. Se siente defensiva, alerta, cerrada o blindada.' } },
  { value: 'fragments', code: 'FRG', photo: 'photos/fragments.jpg', label: { ru: 'Осколки', en: 'Shards', es: 'Fragmentos' },
    desc: { ru: 'Нестабильно и разбито', en: 'Unstable and shattered', es: 'Inestable y hecho pedazos' },
    descFull: { ru: 'Небольшие сломанные металлические кусочки — как обломки, осколки или части повреждённой оболочки. Ощущается нестабильной, разбитой, внешней или катастрофической.',
      en: 'Small broken metallic pieces, like debris, splinters, or parts of a damaged shell. It feels unstable, shattered, external, or catastrophic.',
      es: 'Pequeñas piezas metálicas rotas — como escombros, esquirlas o partes de una cáscara dañada. Se siente inestable, destrozada, externa o catastrófica.' } },
];

const SCENT_OPTIONS = [
  { value: 'woody', code: 'WDY', photo: 'photos/woody.jpg', label: { ru: 'Древесный / Землистый', en: 'Woody / Earthy', es: 'Amaderado / Terroso' },
    desc: { ru: 'Тяжёлый, естественный, глубокий', en: 'Heavy, natural, deep', es: 'Pesado, natural, profundo' },
    descFull: { ru: 'Дерево, корни, почва, сухие листья, кора, кедр, ветивер. Ощущается заземлённым, тяжёлым, естественным, глубоким.',
      en: 'Wood, roots, soil, dry leaves, bark, cedar, vetiver. Feels grounded, heavy, natural, deep.',
      es: 'Madera, raíces, tierra, hojas secas, corteza, cedro, vetiver. Se siente arraigado, pesado, natural, profundo.' } },
  { value: 'resinous', code: 'RES', photo: 'photos/resinous.jpg', photoCredit: 'Peter Presslein / CC BY-SA 3.0', label: { ru: 'Смолистый / Дымный', en: 'Resinous / Smoky', es: 'Resinoso / Ahumado' },
    desc: { ru: 'Тёмный и ритуальный', en: 'Dark and ritualistic', es: 'Oscuro y ritual' },
    descFull: { ru: 'Смола, ладан, дым, дёготь, горелое дерево, зола. Ощущается тёмным, тяжёлым, ритуальным, интенсивным.',
      en: 'Resin, incense, smoke, tar, burnt wood, ash. Feels dark, heavy, ritualistic, intense.',
      es: 'Resina, incienso, humo, alquitrán, madera quemada, ceniza. Se siente oscuro, pesado, ritual, intenso.' } },
  { value: 'amber', code: 'AMB', photo: 'photos/amber.jpg', label: { ru: 'Амбровый / Тёплый', en: 'Amber / Warm', es: 'Ambarino / Cálido' },
    desc: { ru: 'Тёплый, близкий к телу', en: 'Warm, close to the skin', es: 'Cálido, cerca de la piel' },
    descFull: { ru: 'Амбра, ваниль, мягкая смола, тепло кожи. Ощущается интимным, эмоциональным, обволакивающим, близким к телу.',
      en: 'Amber, vanilla, soft resin, skin warmth. Feels intimate, emotional, enveloping, close to the body.',
      es: 'Ámbar, vainilla, resina suave, calor de la piel. Se siente íntimo, emocional, envolvente, cercano al cuerpo.' } },
  { value: 'citrus', code: 'CIT', photo: 'photos/citrus.jpg', label: { ru: 'Цитрусовый / Озоновый', en: 'Citrus / Ozonic', es: 'Cítrico / Ozónico' },
    desc: { ru: 'Резкий и нервный', en: 'Sharp and nervous', es: 'Agudo y nervioso' },
    descFull: { ru: 'Лимон, бергамот, чистый воздух, озон, металлическая свежесть. Ощущается резким, чистым, нервным, ярким.',
      en: 'Lemon, bergamot, clean air, ozone, metallic freshness. Feels sharp, clean, nervous, bright.',
      es: 'Limón, bergamota, aire puro, ozono, frescor metálico. Se siente agudo, limpio, nervioso, brillante.' } },
  { value: 'herbal', code: 'GRN', photo: 'photos/herbal.jpg', photoCredit: 'Halima Waziri / CC BY-SA 4.0', label: { ru: 'Травяной / Зелёный', en: 'Herbal / Green', es: 'Herbal / Verde' },
    desc: { ru: 'Живой и лекарственный', en: 'Living and medicinal', es: 'Vivo y medicinal' },
    descFull: { ru: 'Мята, эвкалипт, мох, трава, травы. Ощущается лекарственным, живым, свежим, телесным.',
      en: 'Mint, eucalyptus, moss, grass, herbs. Feels medicinal, living, fresh, bodily.',
      es: 'Menta, eucalipto, musgo, hierba, plantas. Se siente medicinal, vivo, fresco, corporal.' } },
  { value: 'mineral', code: 'MIN', photo: 'photos/mineral.jpg', label: { ru: 'Минеральный / Морской', en: 'Mineral / Marine', es: 'Mineral / Marino' },
    desc: { ru: 'Холодный и одинокий', en: 'Cold and distant', es: 'Frío y distante' },
    descFull: { ru: 'Соль, камень, дождь, холодная вода, мокрый бетон. Ощущается холодным, отстранённым, чистым, одиноким.',
      en: 'Salt, stone, rain, cold water, wet concrete. Feels cold, distant, clean, lonely.',
      es: 'Sal, piedra, lluvia, agua fría, hormigón mojado. Se siente frío, distante, limpio, solitario.' } },
  { value: 'floral', code: 'FLR', photo: 'photos/floral.jpg', label: { ru: 'Цветочный / Альдегидный', en: 'Floral / Aldehydic', es: 'Floral / Aldehídico' },
    desc: { ru: 'Хрупкий и заметный', en: 'Fragile and visible', es: 'Frágil y visible' },
    descFull: { ru: 'Белые цветы, чистое мыло, пудра, «публичный» парфюм. Ощущается социальным, отполированным, заметным, хрупким.',
      en: 'White flowers, clean soap, powder, “public” perfume. Feels social, polished, visible, fragile.',
      es: 'Flores blancas, jabón limpio, polvo, perfume «público». Se siente social, pulido, visible, frágil.' } },
  { value: 'spicy', code: 'SPC', photo: 'photos/spicy.jpg', label: { ru: 'Пряный / Тёплый', en: 'Spicy / Warm', es: 'Especiado / Cálido' },
    desc: { ru: 'Беспокойный и срочный', en: 'Restless and urgent', es: 'Inquieto y urgente' },
    descFull: { ru: 'Перец, имбирь, кардамон, гвоздика. Ощущается беспокойным, разогретым, срочным, нервным.',
      en: 'Pepper, ginger, cardamom, clove. Feels restless, heated, urgent, nervous.',
      es: 'Pimienta, jengibre, cardamomo, clavo. Se siente inquieto, acalorado, urgente, nervioso.' } },
  { value: 'leather', code: 'LTH', photo: 'photos/leather.jpg', label: { ru: 'Кожаный / Табачный', en: 'Leather / Tobacco', es: 'Cuero / Tabaco' },
    desc: { ru: 'Взрослый и обременённый', en: 'Adult and burdened', es: 'Adulto y cargado' },
    descFull: { ru: 'Кожа, табак, сухое тепло, старые вещи. Ощущается взрослым, серьёзным, «финансовым», обременённым.',
      en: 'Leather, tobacco, dry warmth, old objects. Feels adult, serious, financial, burdened.',
      es: 'Cuero, tabaco, calidez seca, objetos antiguos. Se siente adulto, serio, financiero, cargado.' } },
  { value: 'sweet', code: 'SWT', photo: 'photos/sweet.jpg', photoCredit: 'Where next Columbus? / CC BY-SA 3.0', label: { ru: 'Сладкий / Гурманский', en: 'Sweet / Gourmand', es: 'Dulce / Gourmand' },
    desc: { ru: 'Утешающий, ностальгический', en: 'Comforting, nostalgic', es: 'Reconfortante, nostálgico' },
    descFull: { ru: 'Карамель, сахар, шоколад, молоко, мягкость. Ощущается утешающим, вызывающим привыкание, ностальгическим.',
      en: 'Caramel, sugar, chocolate, milk, softness. Feels comforting, addictive, nostalgic.',
      es: 'Caramelo, azúcar, chocolate, leche, suavidad. Se siente reconfortante, adictivo, nostálgico.' } },
  { value: 'metallic', code: 'MTL', photo: 'photos/metallic.jpg', photoCredit: 'Pink Sherbet Photography / CC BY 2.0', label: { ru: 'Металлический / Электрический', en: 'Metallic / Electric', es: 'Metálico / Eléctrico' },
    desc: { ru: 'Напряжённый и тревожный', en: 'Tense and alarming', es: 'Tenso y alarmante' },
    descFull: { ru: 'Металл, электричество, холодный воздух, провода, озон, гроза. Ощущается напряжённым, внешним, искусственным, тревожным.',
      en: 'Metal, electricity, cold air, wires, ozone, storm. Feels tense, external, artificial, alarming.',
      es: 'Metal, electricidad, aire frío, cables, ozono, tormenta. Se siente tenso, externo, artificial, alarmante.' } },
];

const SUGGESTIONS = {
  financial: {
    form: { ru: 'Ветвящийся рост, корнеподобные разрастания, тяжёлые элементы, направленные вниз, повторяющиеся отметины.',
      en: 'Branching growth, root-like extensions, downward heavy elements, repetitive marks.',
      es: 'Crecimiento ramificado, extensiones parecidas a raíces, elementos pesados hacia abajo, marcas repetitivas.' },
    scent: { ru: 'Древесный / землистый, кожаный / табачный, смолистый.', en: 'Woody / earthy, leather / tobacco, resinous.', es: 'Amaderado / terroso, cuero / tabaco, resinoso.' },
    text: { ru: 'Для финансовой тревоги мы представляем паразита, который растёт как корни или тяжёлые отростки, утягивая каплю вниз. Его запах может быть древесным, землистым, кожаным или смолистым — чем-то тяжёлым, сухим и заземлённым.',
      en: 'For financial anxiety, we imagine a parasite that grows like roots or heavy extensions, pulling the drop downward. Its scent may be woody, earthy, leathery, or resinous — something heavy, dry, and grounded.',
      es: 'Para la ansiedad financiera, imaginamos un parásito que crece como raíces o extensiones pesadas, tirando de la gota hacia abajo. Su aroma puede ser amaderado, terroso, curtido o resinoso — algo pesado, seco y arraigado.' },
  },
  family: {
    form: { ru: 'Спутанные усики, обвивающие формы, мягкие ветви, узлы.', en: 'Entangled tendrils, wrapping forms, soft branches, knots.', es: 'Zarcillos enredados, formas envolventes, ramas suaves, nudos.' },
    scent: { ru: 'Амбровый / тёплый, мягкая смола, лёгкий цветочный оттенок.', en: 'Amber / warm, soft resin, subtle floral.', es: 'Ambarino / cálido, resina suave, floral sutil.' },
    text: { ru: 'Для напряжения в семье и отношениях мы представляем паразита из спутанных линий, усиков или узлов, обвивающих каплю. Его запах может быть тёплым, амбровым, интимным и эмоциональным.',
      en: 'For family and relationship tension, we imagine a parasite made of entangled lines, tendrils, or knots that wrap around the drop. Its scent may be warm, amber-like, intimate, and emotional.',
      es: 'Para la tensión familiar y de pareja, imaginamos un parásito hecho de líneas enredadas, zarcillos o nudos que envuelven la gota. Su aroma puede ser cálido, ambarino, íntimo y emocional.' },
  },
  career: {
    form: { ru: 'Острый шип, игла, отполированный шов, линейный разрез.', en: 'Sharp spike, needle, polished seam, linear cut.', es: 'Púa afilada, aguja, costura pulida, corte lineal.' },
    scent: { ru: 'Цитрусовый / озоновый, металлическая свежесть, пряные нотки.', en: 'Citrus / ozonic, metallic freshness, spicy notes.', es: 'Cítrico / ozónico, frescor metálico, notas especiadas.' },
    text: { ru: 'Для давления карьеры и результативности мы представляем точного и острого паразита — как игла, отполированный срез или чистый металлический шов. Его запах может быть ярким, озоновым, металлическим или пряным.',
      en: 'For career and performance pressure, we imagine a precise and sharp parasite — like a needle, polished cut, or clean metallic seam. Its scent may be bright, ozonic, metallic, or spicy.',
      es: 'Para la presión de carrera y rendimiento, imaginamos un parásito preciso y afilado — como una aguja, un corte pulido o una costura metálica limpia. Su aroma puede ser brillante, ozónico, metálico o especiado.' },
  },
  time: {
    form: { ru: 'Спираль, виток, сжимающееся кольцо, сегментированный металл.', en: 'Spiral, coil, tightening ring, segmented metal.', es: 'Espiral, bobina, anillo que se cierra, metal segmentado.' },
    scent: { ru: 'Пряный / тёплый, цитрусовый, имбирь, перец.', en: 'Spicy / warm, citrus, ginger, pepper.', es: 'Especiado / cálido, cítrico, jengibre, pimienta.' },
    text: { ru: 'Для давления времени мы представляем паразита в форме спирали, витка, сжимающейся петли или сегментированного механизма. Его запах может быть пряным, цитрусовым, резким и беспокойным.',
      en: 'For time pressure, we imagine a parasite shaped like a spiral, coil, tightening loop, or segmented mechanism. Its scent may be spicy, citrusy, sharp, and restless.',
      es: 'Para la presión del tiempo, imaginamos un parásito con forma de espiral, bobina, bucle que se cierra o mecanismo segmentado. Su aroma puede ser especiado, cítrico, agudo e inquieto.' },
  },
  health: {
    form: { ru: 'Скопление узелков, клеточный рост, неровный органический металл.', en: 'Cluster of nodules, cellular growth, organic uneven metal.', es: 'Racimo de nódulos, crecimiento celular, metal orgánico irregular.' },
    scent: { ru: 'Травяной / зелёный, минеральный, эвкалипт, мох.', en: 'Herbal / green, mineral, eucalyptus, moss.', es: 'Herbal / verde, mineral, eucalipto, musgo.' },
    text: { ru: 'Для тревоги о здоровье и теле мы представляем органичные скопления, мелкие узелки или неровные клеточные наросты. Его запах может быть травяным, зелёным, минеральным, лекарственным или моховым.',
      en: 'For health and body anxiety, we imagine organic clusters, small nodules, or uneven cellular growths. Its scent may be herbal, green, mineral, medicinal, or mossy.',
      es: 'Para la ansiedad por la salud y el cuerpo, imaginamos racimos orgánicos, pequeños nódulos o crecimientos celulares irregulares. Su aroma puede ser herbal, verde, mineral, medicinal o musgoso.' },
  },
  social: {
    form: { ru: 'Блестящий шов, асимметричный выступ, зеркальный край.', en: 'Shiny seam, asymmetrical protrusion, mirror-like edge.', es: 'Costura brillante, protuberancia asimétrica, borde tipo espejo.' },
    scent: { ru: 'Цветочный / альдегидный, цитрусовый / озоновый.', en: 'Floral / aldehydic, citrus / ozonic.', es: 'Floral / aldehídico, cítrico / ozónico.' },
    text: { ru: 'Для социального сравнения и неуверенности в себе мы представляем паразита, который заметен и отражает свет — отполированный шов, асимметричный блеск или обнажённая поверхность. Его запах может быть чистым, цветочным, альдегидным или цитрусовым.',
      en: 'For social comparison and self-doubt, we imagine a parasite that is visible and reflective — a polished seam, asymmetrical shine, or exposed surface. Its scent may be clean, floral, aldehydic, or citrusy.',
      es: 'Para la comparación social y la inseguridad, imaginamos un parásito visible y reflectante — una costura pulida, un brillo asimétrico o una superficie expuesta. Su aroma puede ser limpio, floral, aldehídico o cítrico.' },
  },
  loneliness: {
    form: { ru: 'Полая форма, изолированная линия, небольшая отдельная металлическая точка.', en: 'Hollow form, isolated line, small detached metal point.', es: 'Forma hueca, línea aislada, pequeño punto metálico separado.' },
    scent: { ru: 'Минеральный / морской, холодный ладан, сухое дерево.', en: 'Mineral / marine, cold incense, dry wood.', es: 'Mineral / marino, incienso frío, madera seca.' },
    text: { ru: 'Для одиночества и эмоциональной пустоты мы представляем тихий, полый или изолированный металлический элемент. Его запах может быть холодным, минеральным, морским, сухим или отстранённым.',
      en: 'For loneliness or emotional emptiness, we imagine a quiet, hollow, or isolated metal element. Its scent may be cold, mineral, marine, dry, or distant.',
      es: 'Para la soledad o el vacío emocional, imaginamos un elemento metálico silencioso, hueco o aislado. Su aroma puede ser frío, mineral, marino, seco o distante.' },
  },
  future: {
    form: { ru: 'Подвешенный усик, незавершённый рост, неровная ветвь.', en: 'Suspended tendril, unfinished growth, irregular branch.', es: 'Zarcillo suspendido, crecimiento inacabado, rama irregular.' },
    scent: { ru: 'Дымный, смолистый, минеральный, запах мокрого камня.', en: 'Smoky, resinous, mineral, wet stone.', es: 'Ahumado, resinoso, mineral, aroma a piedra mojada.' },
    text: { ru: 'Для неопределённости будущего мы представляем незавершённого, нестабильного или подвешенного паразита — то, что ещё не нашло своего направления. Его запах может быть дымным, минеральным, смолистым или напоминать мокрый камень.',
      en: 'For uncertainty about the future, we imagine an unfinished, unstable, or suspended parasite — something that has not yet found its direction. Its scent may be smoky, mineral, resinous, or like wet stone.',
      es: 'Para la incertidumbre sobre el futuro, imaginamos un parásito inacabado, inestable o suspendido — algo que aún no ha encontrado su dirección. Su aroma puede ser ahumado, mineral, resinoso o parecido a la piedra mojada.' },
  },
  guilt: {
    form: { ru: 'Крюки, цепляющиеся формы, усики, направленные вниз, тяжёлый узел.', en: 'Hooks, clinging forms, downward tendrils, heavy knot.', es: 'Ganchos, formas que se aferran, zarcillos hacia abajo, nudo pesado.' },
    scent: { ru: 'Амбровый / тёплый, кожа, мягкие дымные нотки.', en: 'Amber / warm, leather, soft smoky notes.', es: 'Ambarino / cálido, cuero, notas ahumadas suaves.' },
    text: { ru: 'Для вины и ответственности мы представляем паразита, который цепляется, крепится крюками или тянет вниз. Его запах может быть тёплым, амбровым, кожаным или мягко дымным.',
      en: 'For guilt and responsibility, we imagine a parasite that clings, hooks, or pulls downward. Its scent may be warm, amber-like, leathery, or softly smoky.',
      es: 'Para la culpa y la responsabilidad, imaginamos un parásito que se aferra, engancha o tira hacia abajo. Su aroma puede ser cálido, ambarino, curtido o suavemente ahumado.' },
  },
  control: {
    form: { ru: 'Чистый раскол, отполированный шов, точный геометрический шип.', en: 'Clean split, polished seam, precise geometric spike.', es: 'Corte limpio, costura pulida, púa geométrica precisa.' },
    scent: { ru: 'Озоновый, альдегидный, холодный металлический, сухие травы.', en: 'Ozonic, aldehydic, cold metallic, dry herbs.', es: 'Ozónico, aldehídico, metálico frío, hierbas secas.' },
    text: { ru: 'Для контроля и перфекционизма мы представляем точного, контролируемого паразита — идеальный шов, чистый раскол или геометрический шип. Его запах может быть холодным, металлическим, чистым, травяным или альдегидным.',
      en: 'For control and perfectionism, we imagine a precise, controlled parasite — a perfect seam, clean split, or geometric spike. Its scent may be cold, metallic, clean, herbal, or aldehydic.',
      es: 'Para el control y el perfeccionismo, imaginamos un parásito preciso y controlado — una costura perfecta, un corte limpio o una púa geométrica. Su aroma puede ser frío, metálico, limpio, herbal o aldehídico.' },
  },
  global: {
    form: { ru: 'Расколотая оболочка, трещина, защитная клетка, хаотичные ветви, металлические фрагменты.', en: 'Fractured shell, crack, protective cage, chaotic branches, metallic fragments.', es: 'Cáscara fracturada, grieta, jaula protectora, ramas caóticas, fragmentos metálicos.' },
    scent: { ru: 'Минеральный / морской, дымная смола, металлический / озоновый, сухая земля.', en: 'Mineral / marine, smoky resin, metallic / ozonic, dry earth.', es: 'Mineral / marino, resina ahumada, metálico / ozónico, tierra seca.' },
    text: { ru: 'Для глобальной нестабильности и тревоги о мире мы представляем паразита, который приходит извне, — трещину, расколотую оболочку, защитную клетку, хаотичные ветви или внешние фрагменты. Его запах может быть холодным, минеральным, дымным, металлическим или напоминать дождь на бетоне после дыма.',
      en: 'For global instability and world anxiety, we imagine a parasite that comes from the outside world — a crack, fractured shell, protective cage, chaotic branches, or external fragments. Its scent may be cold, mineral, smoky, metallic, or like rain on concrete after smoke.',
      es: 'Para la inestabilidad global y la ansiedad por el mundo, imaginamos un parásito que viene del mundo exterior — una grieta, una cáscara fracturada, una jaula protectora, ramas caóticas o fragmentos externos. Su aroma puede ser frío, mineral, ahumado, metálico o parecido a la lluvia sobre el hormigón después del humo.' },
  },
};

const withOther = (options) => [...options, { value: 'other' }];

const findByCode = (options, code) => options.find((o) => o.code === code);

const QUESTIONS = [
  // Раздел 1. Определение ваших «паразитов»
  {
    id: 'matrix', section: 'parasites', kind: 'matrix', required: true, groups: PARASITE_GROUPS, icons: PARASITE_ICONS,
    text: { ru: 'Оцените, насколько каждая мысль или тревога присутствует в вашей жизни сейчас.',
      en: 'Rate how present each of these thoughts or worries is in your life right now.',
      es: 'Valora cuánto está presente cada pensamiento o preocupación en tu vida ahora mismo.' },
    scale: [
      { value: 0, short: { ru: 'Нет', en: 'None', es: 'Nada' }, label: { ru: 'Не актуально для меня', en: 'Not relevant to me', es: 'No es relevante para mí' } },
      { value: 1, short: { ru: 'Слегка', en: 'Slight', es: 'Un poco' }, label: { ru: 'Слегка присутствует', en: 'Slightly present', es: 'Está ligeramente presente' } },
      { value: 2, short: { ru: 'Заметно', en: 'Noticeable', es: 'Notable' }, label: { ru: 'Заметно, но не доминирует', en: 'Noticeable, but not dominant', es: 'Notable, pero no domina' } },
      { value: 3, short: { ru: 'Сильно', en: 'Strong', es: 'Fuerte' }, label: { ru: 'Сильно и повторяется', en: 'Strong and recurring', es: 'Fuerte y recurrente' } },
      { value: 4, short: { ru: 'Доминирует', en: 'Dominant', es: 'Dominante' }, label: { ru: 'Доминирующая проблема сейчас', en: 'Dominant problem right now', es: 'Problema dominante ahora mismo' } },
    ],
    items: [
      { code: 'FIN', desc: { ru: 'Деньги, долги, нестабильность, страх нехватки средств, давление необходимости больше зарабатывать, финансовая ответственность.',
        en: 'Money, debt, instability, fear of not having enough, pressure to earn more, financial responsibility.',
        es: 'Dinero, deudas, inestabilidad, miedo a no tener suficiente, presión por ganar más, responsabilidad financiera.' } },
      { code: 'FAM', desc: { ru: 'Тревоги, связанные с семьёй, партнёром, детьми, родителями, эмоциональными обязательствами, чувством вины, конфликтами или страхом разочаровать близких.',
        en: 'Worries connected to family, partner, children, parents, emotional obligations, guilt, conflict, or the fear of disappointing loved ones.',
        es: 'Preocupaciones relacionadas con la familia, la pareja, los hijos, los padres, obligaciones emocionales, culpa, conflictos o el miedo a decepcionar a los seres queridos.' } },
      { code: 'CAR', desc: { ru: 'Работа, амбиции, успех, неудачи, репутация, конкуренция, продуктивность, страх оказаться недостаточно хорошим.',
        en: 'Work, ambition, success, failure, reputation, competition, productivity, fear of not being good enough.',
        es: 'Trabajo, ambición, éxito, fracaso, reputación, competencia, productividad, miedo a no ser lo bastante bueno.' } },
      { code: 'TIM', desc: { ru: 'Ощущение, что времени никогда не хватает, постоянные дедлайны, спешка, неспособность замедлиться или отдохнуть.',
        en: 'Feeling that there is never enough time, constant deadlines, rushing, inability to slow down or rest.',
        es: 'Sensación de que nunca hay suficiente tiempo, plazos constantes, prisa, incapacidad para bajar el ritmo o descansar.' } },
      { code: 'HLT', desc: { ru: 'Страх, связанный со здоровьем, старением, внешностью, болезнью, физической уязвимостью или ощущением, что тело хрупкое и непредсказуемое.',
        en: 'Fear connected to health, aging, appearance, illness, physical vulnerability, or the body feeling fragile or unpredictable.',
        es: 'Miedo relacionado con la salud, el envejecimiento, la apariencia, la enfermedad, la vulnerabilidad física o la sensación de que el cuerpo es frágil e impredecible.' } },
      { code: 'SOC', desc: { ru: 'Сравнение себя с другими, ощущение отставания, что вы менее успешны, менее красивы, менее заметны или недостаточно хороши.',
        en: 'Comparing yourself to others, feeling behind, less successful, less beautiful, less visible, or not enough.',
        es: 'Compararte con los demás, sentir que te quedas atrás, que eres menos exitoso, menos atractivo, menos visible o insuficiente.' } },
      { code: 'LON', desc: { ru: 'Ощущение оторванности, невидимости, отсутствия поддержки, эмоциональной изоляции или невозможности поделиться тем, что вы чувствуете.',
        en: 'Feeling disconnected, unseen, unsupported, emotionally isolated, or unable to share what you feel.',
        es: 'Sensación de desconexión, de ser invisible, de falta de apoyo, aislamiento emocional o incapacidad para compartir lo que sientes.' } },
      { code: 'FUT', desc: { ru: 'Страх перед тем, что будет дальше, личная нестабильность, отсутствие направления, непонимание, куда движется ваша жизнь.',
        en: 'Fear of what comes next, personal instability, lack of direction, not knowing where your life is going.',
        es: 'Miedo a lo que viene después, inestabilidad personal, falta de dirección, no saber hacia dónde va tu vida.' } },
      { code: 'GUL', desc: { ru: 'Ощущение ответственности за всех, чувство, что вы делаете недостаточно, неспособность отдыхать без чувства вины.',
        en: 'Feeling responsible for everyone, feeling that you are not doing enough, inability to rest without guilt.',
        es: 'Sentirte responsable de todos, sentir que no haces lo suficiente, incapacidad para descansar sin sentir culpa.' } },
      { code: 'CON', desc: { ru: 'Потребность всё контролировать, страх ошибок, неспособность допустить несовершенство или незавершённость.',
        en: 'Need to control everything, fear of mistakes, inability to let things be imperfect or unfinished.',
        es: 'Necesidad de controlarlo todo, miedo a los errores, incapacidad para permitir que las cosas sean imperfectas o queden inacabadas.' } },
      { code: 'GLB', desc: { ru: 'Войны, политическая напряжённость, климатический кризис, экономическая нестабильность, социальные конфликты, постоянные плохие новости и ощущение, что мир небезопасен или рушится.',
        en: 'Wars, political tension, climate crisis, economic instability, social conflicts, constant bad news, and the feeling that the world is unsafe or falling apart.',
        es: 'Guerras, tensión política, crisis climática, inestabilidad económica, conflictos sociales, malas noticias constantes y la sensación de que el mundo es inseguro o se está desmoronando.' } },
      { code: 'OTH', other: true, desc: { ru: 'Есть ли ещё одна повторяющаяся мысль, страх или напряжение, которые мешают вам наслаждаться настоящим моментом?',
        en: 'Is there another recurring thought, fear, or tension that prevents you from enjoying the present moment?',
        es: '¿Hay otro pensamiento, miedo o tensión recurrente que te impide disfrutar del momento presente?' } },
    ],
  },

  // Раздел 2. Главный паразит
  {
    id: 'mainParasite', section: 'main', kind: 'choice', required: true, other: true, groups: PARASITE_GROUPS, icons: PARASITE_ICONS,
    text: { ru: 'Из перечисленного выше выберите одного «паразита», который ощущается наиболее доминирующим в вашей жизни сейчас.',
      en: 'From the list above, choose the one “parasite” that feels most dominant in your life right now.',
      es: 'De la lista anterior, elige el «parásito» que se sienta más dominante en tu vida ahora mismo.' },
    options: withOther(PARASITE_OPTIONS),
  },
  {
    id: 'whyMain', section: 'main', kind: 'text', long: true, required: false,
    text: { ru: 'Почему именно этот паразит ощущается доминирующим сейчас?', en: 'Why does this parasite feel dominant right now?', es: '¿Por qué este parásito se siente dominante ahora mismo?' },
    hint: { ru: 'Вы можете описать ситуацию, повторяющуюся мысль или чувство.\n«Даже когда я рядом с людьми, которых люблю, я продолжаю думать о деньгах».\n«Мне кажется, что я всегда опаздываю, даже когда ничего срочного не происходит».',
      en: 'You can describe a situation, a recurring thought, or a feeling.\n“Even when I am with people I love, I keep thinking about money.”\n“I feel like I am always late, even when nothing urgent is happening.”',
      es: 'Puedes describir una situación, un pensamiento recurrente o un sentimiento.\n«Incluso cuando estoy con la gente que quiero, sigo pensando en el dinero».\n«Siento que siempre llego tarde, incluso cuando no pasa nada urgente».' },
  },
  {
    id: 'secondaryParasite', section: 'main', kind: 'choice', required: true, other: true, groups: PARASITE_GROUPS, icons: PARASITE_ICONS,
    text: { ru: 'Есть ли второй паразит, который часто появляется вместе с главным?',
      en: 'Is there a second parasite that often appears together with the main one?',
      es: '¿Hay un segundo parásito que suele aparecer junto con el principal?' },
    options: withOther([{ value: 'none', label: { ru: 'Нет, есть только один главный паразит', en: 'No, there is only one main parasite', es: 'No, solo hay un parásito principal' } }, ...PARASITE_OPTIONS]),
  },

  // Раздел 3. Ассоциация формы
  {
    id: 'formAssoc', section: 'form', kind: 'choice', required: true, cards: true, other: true, groups: FORM_GROUPS, icons: FORM_ICONS,
    text: { ru: 'Если бы ваш главный паразит имел физическую форму, какая форма описывала бы его лучше всего?',
      en: 'If your main parasite had a physical form, which shape would describe it best?',
      es: 'Si tu parásito principal tuviera una forma física, ¿qué forma lo describiría mejor?' },
    options: withOther(FORM_OPTIONS),
  },
  {
    id: 'formIntensity', section: 'form', kind: 'choice', required: true,
    text: { ru: 'Насколько заметным должен быть этот металлический паразит?', en: 'How visible should this metal parasite be?', es: '¿Qué tan visible debería ser este parásito metálico?' },
    options: [
      { value: 'hidden', label: { ru: 'Почти скрыт — лишь небольшой след', en: 'Almost hidden — only a small trace', es: 'Casi oculto — solo un pequeño rastro' } },
      { value: 'subtle', label: { ru: 'Едва заметен, но ощутим', en: 'Subtle but noticeable', es: 'Sutil pero perceptible' } },
      { value: 'visible', label: { ru: 'Ясно виден', en: 'Clearly visible', es: 'Claramente visible' } },
      { value: 'dominant', label: { ru: 'Доминирующий и скульптурный', en: 'Dominant and sculptural', es: 'Dominante y escultórico' } },
      { value: 'aggressive', label: { ru: 'Агрессивный, почти захватывающий каплю', en: 'Aggressive, almost taking over the drop', es: 'Agresivo, casi apoderándose de la gota' } },
    ],
  },
  {
    id: 'formRelationship', section: 'form', kind: 'choice', required: true, other: true, groups: FORM_REL_GROUPS, icons: FORM_REL_ICONS,
    text: { ru: 'Как металлический паразит должен взаимодействовать с керамической каплей?',
      en: 'How should the metal parasite interact with the ceramic drop?',
      es: '¿Cómo debería interactuar el parásito metálico con la gota de cerámica?' },
    options: withOther([
      { value: 'grow', label: { ru: 'Он должен прорастать из капли', en: 'It should grow out of the drop', es: 'Debería brotar de la gota' } },
      { value: 'pierce', label: { ru: 'Он должен пронзать каплю', en: 'It should pierce the drop', es: 'Debería atravesar la gota' } },
      { value: 'wrap', label: { ru: 'Он должен обвивать каплю', en: 'It should wrap around the drop', es: 'Debería envolver la gota' } },
      { value: 'split', label: { ru: 'Он должен раскалывать каплю', en: 'It should split the drop', es: 'Debería partir la gota' } },
      { value: 'hollow', label: { ru: 'Он должен помещаться в углубление или выемку', en: 'It should sit inside a hollow or indentation', es: 'Debería alojarse en un hueco o hendidura' } },
      { value: 'scar', label: { ru: 'Он должен выглядеть как шрам или след', en: 'It should look like a scar or trace', es: 'Debería parecer una cicatriz o una marca' } },
      { value: 'protect', label: { ru: 'Он должен защищать или покрывать каплю', en: 'It should protect or cover the drop', es: 'Debería proteger o cubrir la gota' } },
      { value: 'fragments', label: { ru: 'Он должен выглядеть как внешние фрагменты, прикреплённые к капле', en: 'It should look like external fragments attached to the drop', es: 'Debería parecer fragmentos externos adheridos a la gota' } },
    ]),
  },
  {
    id: 'metalTexture', section: 'form', kind: 'choice', multiple: true, max: 2, required: true, other: true,
    groups: METAL_TEXTURE_GROUPS, icons: METAL_TEXTURE_ICONS,
    text: { ru: 'Какая металлическая поверхность ближе всего вашему паразиту?', en: 'What kind of metal surface feels closest to your parasite?', es: '¿Qué superficie metálica se acerca más a tu parásito?' },
    hint: { ru: 'Выберите до 2 вариантов.', en: 'Choose up to 2.', es: 'Elige hasta 2 opciones.' },
    options: withOther([
      { value: 'polished', label: { ru: 'Зеркально отполированная', en: 'Mirror-polished', es: 'Pulida como espejo' } },
      { value: 'matte', label: { ru: 'Матовая', en: 'Matte', es: 'Mate' } },
      { value: 'oxidized', label: { ru: 'Тёмная / окисленная', en: 'Dark / oxidized', es: 'Oscura / oxidada' } },
      { value: 'rough', label: { ru: 'Шероховатая', en: 'Rough', es: 'Rugosa' } },
      { value: 'liquid', label: { ru: 'Гладкая, будто жидкая', en: 'Smooth and liquid-like', es: 'Lisa, casi líquida' } },
      { value: 'sharp', label: { ru: 'Остро-гранёная', en: 'Sharp-edged', es: 'De bordes afilados' } },
      { value: 'hammered', label: { ru: 'Кованая', en: 'Hammered', es: 'Martillada' } },
      { value: 'scratched', label: { ru: 'Царапанная', en: 'Scratched', es: 'Rayada' } },
      { value: 'burned', label: { ru: 'Обожжённая / дымчатая', en: 'Burned / smoky', es: 'Quemada / ahumada' } },
      { value: 'organic', label: { ru: 'Органичная и неровная', en: 'Organic and uneven', es: 'Orgánica e irregular' } },
      { value: 'geometric', label: { ru: 'Геометричная и точная', en: 'Geometric and precise', es: 'Geométrica y precisa' } },
    ]),
  },

  // Раздел 4. Ассоциация запаха
  {
    id: 'scentAssoc', section: 'scent', kind: 'choice', required: true, cards: true, other: true, groups: SCENT_GROUPS, icons: SCENT_ICONS,
    text: { ru: 'Если бы ваш главный паразит имел запах, какое семейство ароматов описывало бы его лучше всего?',
      en: 'If your main parasite had a scent, which scent family would describe it best?',
      es: 'Si tu parásito principal tuviera un aroma, ¿qué familia olfativa lo describiría mejor?' },
    options: withOther(SCENT_OPTIONS),
  },
  {
    id: 'scentIntensity', section: 'scent', kind: 'choice', required: true,
    text: { ru: 'Насколько интенсивным должен быть запах внутри капли?', en: 'How intense should the scent inside the drop be?', es: '¿Qué tan intenso debería ser el aroma dentro de la gota?' },
    options: [
      { value: 'faint', label: { ru: 'Почти неуловимый, очень интимный', en: 'Almost invisible, very intimate', es: 'Casi imperceptible, muy íntimo' } },
      { value: 'soft', label: { ru: 'Мягкий, близкий к коже', en: 'Soft and close to the skin', es: 'Suave, cercano a la piel' } },
      { value: 'noticeable', label: { ru: 'Заметный при прикосновении или открытии', en: 'Noticeable when touched or opened', es: 'Perceptible al tocar o abrir' } },
      { value: 'strong', label: { ru: 'Сильный и атмосферный', en: 'Strong and atmospheric', es: 'Fuerte y envolvente' } },
      { value: 'heavy', label: { ru: 'Тяжёлый и незабываемый', en: 'Heavy and unforgettable', es: 'Intenso e inolvidable' } },
    ],
  },
  {
    id: 'scentTemperature', section: 'scent', kind: 'choice', required: true,
    text: { ru: 'Какая температура у запаха вашего паразита?', en: 'What temperature does your parasite’s scent have?', es: '¿Qué temperatura tiene el aroma de tu parásito?' },
    options: [
      { value: 'cold', label: { ru: 'Холодная', en: 'Cold', es: 'Fría' } }, { value: 'cool', label: { ru: 'Прохладная', en: 'Cool', es: 'Fresca' } },
      { value: 'neutral', label: { ru: 'Нейтральная', en: 'Neutral', es: 'Neutra' } }, { value: 'warm', label: { ru: 'Тёплая', en: 'Warm', es: 'Cálida' } },
      { value: 'hot', label: { ru: 'Горячая / обжигающая', en: 'Hot / burning', es: 'Caliente / abrasadora' } },
    ],
  },
  {
    id: 'scentDensity', section: 'scent', kind: 'choice', required: true,
    text: { ru: 'Какая плотность у запаха вашего паразита?', en: 'What density does your parasite’s scent have?', es: '¿Qué densidad tiene el aroma de tu parásito?' },
    options: [
      { value: 'transparent', label: { ru: 'Прозрачная / едва уловимая', en: 'Transparent / barely there', es: 'Transparente / apenas perceptible' } },
      { value: 'airy', label: { ru: 'Воздушная', en: 'Airy', es: 'Etérea' } }, { value: 'soft', label: { ru: 'Мягкая', en: 'Soft', es: 'Suave' } },
      { value: 'dense', label: { ru: 'Плотная', en: 'Dense', es: 'Densa' } }, { value: 'suffocating', label: { ru: 'Тяжёлая / удушающая', en: 'Heavy / suffocating', es: 'Pesada / sofocante' } },
    ],
  },

  // Раздел 5. Предложенное сочетание
  {
    id: 'suggestedAccuracy', section: 'combination', kind: 'suggestion', required: true,
    text: { ru: 'На основе вашего главного паразита мы предлагаем возможное сочетание формы и запаха. Кажется ли вам это сочетание точным?',
      en: 'Based on your main parasite, we suggest a possible combination of form and scent. Does this combination feel accurate to you?',
      es: 'A partir de tu parásito principal, sugerimos una posible combinación de forma y aroma. ¿Te parece acertada esta combinación?' },
    options: [
      { value: 'accurate', label: { ru: 'Да, это точно', en: 'Yes, it feels accurate', es: 'Sí, es exacta' } },
      { value: 'change_form', label: { ru: 'Отчасти — я бы изменил(а) форму', en: 'Partly — I would change the form', es: 'En parte — cambiaría la forma' }, changesForm: true },
      { value: 'change_scent', label: { ru: 'Отчасти — я бы изменил(а) запах', en: 'Partly — I would change the scent', es: 'En parte — cambiaría el aroma' }, changesScent: true },
      { value: 'change_both', label: { ru: 'Нет — я бы изменил(а) и форму, и запах', en: 'No — I would change both form and scent', es: 'No — cambiaría tanto la forma como el aroma' }, changesForm: true, changesScent: true },
    ],
  },
  {
    id: 'altForm', section: 'combination', kind: 'choice', required: true, other: true, groups: FORM_GROUPS, icons: FORM_ICONS,
    text: { ru: 'Если бы вы изменили предложенную форму, какая форма кажется вам более точной?',
      en: 'If you would change the suggested form, which form feels more accurate?',
      es: 'Si cambiaras la forma sugerida, ¿qué forma te parece más acertada?' },
    options: withOther(FORM_OPTIONS),
    showIf: (a) => QUESTIONS.find((q) => q.id === 'suggestedAccuracy').options
      .find((o) => o.value === a.suggestedAccuracy)?.changesForm === true,
  },
  {
    id: 'altScent', section: 'combination', kind: 'choice', required: true, other: true, groups: SCENT_GROUPS, icons: SCENT_ICONS,
    text: { ru: 'Если бы вы изменили предложенный запах, какое семейство ароматов кажется вам более точным?',
      en: 'If you would change the suggested scent, which scent family feels more accurate?',
      es: 'Si cambiaras el aroma sugerido, ¿qué familia olfativa te parece más acertada?' },
    options: withOther(SCENT_OPTIONS),
    showIf: (a) => QUESTIONS.find((q) => q.id === 'suggestedAccuracy').options
      .find((o) => o.value === a.suggestedAccuracy)?.changesScent === true,
  },

  // Раздел 6. Телесные и эмоциональные детали
  {
    id: 'physicalSensation', section: 'sensory', kind: 'choice', multiple: true, max: 3, required: true, other: true,
    groups: SENSATION_GROUPS, icons: SENSATION_ICONS,
    text: { ru: 'Когда этот паразит появляется, что вы физически ощущаете?', en: 'When this parasite appears, what does it feel like physically?', es: 'Cuando aparece este parásito, ¿qué sientes físicamente?' },
    hint: { ru: 'Выберите до 3 вариантов.', en: 'Choose up to 3.', es: 'Elige hasta 3 opciones.' },
    options: withOther([
      { value: 'cold', label: { ru: 'Холод', en: 'Cold', es: 'Frío' } }, { value: 'hot', label: { ru: 'Жар', en: 'Hot', es: 'Calor' } },
      { value: 'sharp', label: { ru: 'Резкость', en: 'Sharp', es: 'Agudeza' } }, { value: 'heavy', label: { ru: 'Тяжесть', en: 'Heavy', es: 'Pesadez' } },
      { value: 'tight', label: { ru: 'Стянутость', en: 'Tight', es: 'Opresión' } },
      { value: 'empty', label: { ru: 'Пустота', en: 'Empty', es: 'Vacío' } }, { value: 'burning', label: { ru: 'Жжение', en: 'Burning', es: 'Ardor' } },
      { value: 'numb', label: { ru: 'Онемение', en: 'Numb', es: 'Entumecimiento' } }, { value: 'pulsating', label: { ru: 'Пульсация', en: 'Pulsating', es: 'Palpitación' } },
      { value: 'growing', label: { ru: 'Рост', en: 'Growing', es: 'Crecimiento' } }, { value: 'splitting', label: { ru: 'Раскалывание', en: 'Splitting', es: 'Ruptura' } },
      { value: 'sinking', label: { ru: 'Погружение', en: 'Sinking', es: 'Hundimiento' } }, { value: 'crawling', label: { ru: 'Ползание', en: 'Crawling', es: 'Hormigueo' } },
    ]),
  },
  {
    id: 'emotionalTone', section: 'sensory', kind: 'choice', required: true, other: true, groups: EMOTION_GROUPS, icons: EMOTION_ICONS,
    text: { ru: 'Какой эмоциональный тон ближе всего вашему паразиту?', en: 'Which emotional tone is closest to your parasite?', es: '¿Qué tono emocional se acerca más a tu parásito?' },
    options: withOther([
      { value: 'fear', label: { ru: 'Страх', en: 'Fear', es: 'Miedo' } }, { value: 'shame', label: { ru: 'Стыд', en: 'Shame', es: 'Vergüenza' } },
      { value: 'guilt', label: { ru: 'Вина', en: 'Guilt', es: 'Culpa' } }, { value: 'anger', label: { ru: 'Гнев', en: 'Anger', es: 'Ira' } },
      { value: 'sadness', label: { ru: 'Грусть', en: 'Sadness', es: 'Tristeza' } }, { value: 'pressure', label: { ru: 'Давление', en: 'Pressure', es: 'Presión' } },
      { value: 'emptiness', label: { ru: 'Пустота', en: 'Emptiness', es: 'Vacío' } },
      { value: 'control', label: { ru: 'Контроль', en: 'Control', es: 'Control' } }, { value: 'helplessness', label: { ru: 'Беспомощность', en: 'Helplessness', es: 'Impotencia' } },
      { value: 'anxiety', label: { ru: 'Тревога', en: 'Anxiety', es: 'Ansiedad' } },
    ]),
  },
  {
    id: 'weight', section: 'sensory', kind: 'choice', required: true,
    text: { ru: 'Насколько тяжёлым ощущается ваш паразит?', en: 'How heavy does your parasite feel?', es: '¿Qué tan pesado se siente tu parásito?' },
    options: [
      { value: 'weightless', label: { ru: 'Почти невесомый', en: 'Almost weightless', es: 'Casi ingrávido' } }, { value: 'light', label: { ru: 'Лёгкий', en: 'Light', es: 'Ligero' } },
      { value: 'medium', label: { ru: 'Средний', en: 'Medium', es: 'Medio' } }, { value: 'heavy', label: { ru: 'Тяжёлый', en: 'Heavy', es: 'Pesado' } },
      { value: 'extreme', label: { ru: 'Чрезвычайно тяжёлый', en: 'Extremely heavy', es: 'Extremadamente pesado' } },
    ],
  },
  {
    id: 'speed', section: 'sensory', kind: 'choice', required: true,
    text: { ru: 'Как обычно появляется ваш паразит?', en: 'How does your parasite usually appear?', es: '¿Cómo suele aparecer tu parásito?' },
    options: [
      { value: 'gradual', label: { ru: 'Медленно, постепенно', en: 'Slowly, gradually', es: 'Lenta, gradualmente' } },
      { value: 'sudden', label: { ru: 'Внезапно, как резкое вторжение', en: 'Suddenly, like a sharp interruption', es: 'De repente, como una interrupción brusca' } },
      { value: 'waves', label: { ru: 'Волнами', en: 'In waves', es: 'En oleadas' } },
      { value: 'repetitive', label: { ru: 'Повторяясь, снова и снова', en: 'Repetitively, again and again', es: 'De forma repetitiva, una y otra vez' } },
      { value: 'constant', label: { ru: 'Постоянно, как фоновое присутствие', en: 'Constantly, as a background presence', es: 'Constantemente, como una presencia de fondo' } },
      { value: 'chaotic', label: { ru: 'Хаотично, без закономерности', en: 'Chaotically, without pattern', es: 'De forma caótica, sin patrón' } },
    ],
  },

  // Раздел 7. Момент и память
  {
    id: 'momentInterruption', section: 'memory', kind: 'text', long: true, required: false,
    text: { ru: 'Опишите один недавний момент, который был прерван этим паразитом.',
      en: 'Describe one recent moment that was interrupted by this parasite.',
      es: 'Describe un momento reciente que este parásito haya interrumpido.' },
    hint: { ru: '«Я ужинал(а) с друзьями, но продолжал(а) думать о деньгах».\n«Я гулял(а) на улице, но не мог(ла) перестать сравнивать свою жизнь с чужой».\n«Я хотел(а) насладиться тихим утром, но новости заставили меня почувствовать себя в опасности».',
      en: '“I was having dinner with my friends, but I kept thinking about money.”\n“I was walking outside, but I could not stop comparing my life to someone else’s.”\n“I wanted to enjoy a quiet morning, but the news made me feel unsafe.”',
      es: '«Estaba cenando con amigos, pero seguía pensando en el dinero».\n«Estaba paseando, pero no podía dejar de comparar mi vida con la de otra persona».\n«Quería disfrutar de una mañana tranquila, pero las noticias me hicieron sentir inseguro/a».' },
  },
  {
    id: 'oneSentence', section: 'memory', kind: 'text', long: true, required: false,
    text: { ru: 'Если бы вы могли описать своего паразита одним предложением, каким бы оно было?',
      en: 'If you could describe your parasite in one sentence, what would it be?',
      es: 'Si pudieras describir a tu parásito en una frase, ¿cuál sería?' },
    hint: { ru: '«Это похоже на корни, прорастающие сквозь трещину». «Это острая металлическая мысль под рёбрами». «Пахнет холодным дымом и старым деревом». «Он обвивает всё, что я люблю».',
      en: '“It feels like roots growing through a crack.” “It is a sharp metallic thought behind my ribs.” “It smells like cold smoke and old wood.” “It wraps around everything I love.”',
      es: '«Se siente como raíces creciendo a través de una grieta». «Es un pensamiento metálico afilado detrás de mis costillas». «Huele a humo frío y madera vieja». «Envuelve todo lo que amo».' },
  },

  // Раздел 8. Основная информация
  {
    id: 'age', section: 'basic', kind: 'choice', required: true,
    text: { ru: 'Сколько вам лет?', en: 'What is your age?', es: '¿Cuál es tu edad?' },
    options: [
      { value: 'u18', label: { ru: 'До 18', en: 'Under 18', es: 'Menos de 18' } }, { value: '18-24', label: { ru: '18–24', en: '18–24', es: '18–24' } },
      { value: '25-34', label: { ru: '25–34', en: '25–34', es: '25–34' } }, { value: '35-44', label: { ru: '35–44', en: '35–44', es: '35–44' } },
      { value: '45-54', label: { ru: '45–54', en: '45–54', es: '45–54' } }, { value: '55-64', label: { ru: '55–64', en: '55–64', es: '55–64' } },
      { value: '65+', label: { ru: '65+', en: '65+', es: '65+' } },
    ],
  },
  {
    id: 'country', section: 'basic', kind: 'text', required: true,
    text: { ru: 'В какой стране вы сейчас живёте?', en: 'What country do you currently live in?', es: '¿En qué país vives actualmente?' },
    suggestions: COUNTRIES,
    onSelect: (item, a) => { a.countryCode = item.code; },
    onInput: (a) => { delete a.countryCode; },
  },
  {
    id: 'city', section: 'basic', kind: 'text', required: true,
    text: { ru: 'В каком городе вы сейчас живёте?', en: 'What city do you currently live in?', es: '¿En qué ciudad vives actualmente?' },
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
    text: { ru: 'Как вы определяете свой гендер?', en: 'How do you identify your gender?', es: '¿Cómo defines tu género?' },
    options: withOther([
      { value: 'female', label: { ru: 'Женский', en: 'Female', es: 'Femenino' } }, { value: 'male', label: { ru: 'Мужской', en: 'Male', es: 'Masculino' } },
      { value: 'nonbinary', label: { ru: 'Небинарный', en: 'Non-binary', es: 'No binario' } },
      { value: 'na', label: { ru: 'Предпочитаю не указывать', en: 'Prefer not to say', es: 'Prefiero no decirlo' } },
    ]),
  },
  {
    id: 'occupation', section: 'basic', kind: 'text', required: false,
    text: { ru: 'Какова ваша текущая профессия или сфера деятельности?', en: 'What is your current occupation or field of work?', es: '¿Cuál es tu ocupación actual o campo de trabajo?' },
    hint: { ru: 'Например: художник, дизайнер, предприниматель, студент, менеджер, родитель, врач, учитель и т. д.',
      en: 'Examples: artist, designer, entrepreneur, student, manager, parent, doctor, teacher, etc.',
      es: 'Ejemplos: artista, diseñador/a, emprendedor/a, estudiante, gerente, madre/padre, médico/a, profesor/a, etc.' },
  },

  // Раздел 9. Согласие
  {
    id: 'consentAnswers', section: 'consent', kind: 'choice', required: true,
    text: { ru: 'Может ли дизайнер использовать ваши анонимные ответы как источник вдохновения для коллекции?',
      en: 'May the designer use your anonymous answers as inspiration for the collection?',
      es: '¿Puede el/la diseñador/a usar tus respuestas anónimas como inspiración para la colección?' },
    options: [{ value: 'yes', label: { ru: 'Да', en: 'Yes', es: 'Sí' } }, { value: 'no', label: { ru: 'Нет', en: 'No', es: 'No' } }],
  },
  {
    id: 'consentQuotes', section: 'consent', kind: 'choice', required: true,
    text: { ru: 'Может ли дизайнер использовать короткие анонимные цитаты из ваших ответов в презентациях, текстах или материалах выставки?',
      en: 'May the designer use short anonymous quotes from your answers in presentations, texts, or exhibition materials?',
      es: '¿Puede el/la diseñador/a usar citas anónimas breves de tus respuestas en presentaciones, textos o materiales de la exposición?' },
    options: [
      { value: 'anon', label: { ru: 'Да, анонимно', en: 'Yes, anonymously', es: 'Sí, de forma anónima' } },
      { value: 'name', label: { ru: 'Да, с указанием моего имени', en: 'Yes, with my first name', es: 'Sí, con mi nombre de pila' } },
      { value: 'no', label: { ru: 'Нет', en: 'No', es: 'No' } },
    ],
  },
  {
    id: 'respondentName', section: 'consent', kind: 'text', required: true,
    text: { ru: 'Укажите, пожалуйста, ваше имя:', en: 'Please tell us your first name:', es: 'Indícanos tu nombre, por favor:' },
    showIf: (a) => a.consentQuotes === 'name',
  },
  {
    id: 'contact', section: 'consent', kind: 'choice', required: true,
    text: { ru: 'Хотели бы вы получать новости о работе или коллекции?', en: 'Would you like to receive updates about the piece or collection?', es: '¿Te gustaría recibir novedades sobre la pieza o la colección?' },
    options: [{ value: 'yes', label: { ru: 'Да', en: 'Yes', es: 'Sí' } }, { value: 'no', label: { ru: 'Нет', en: 'No', es: 'No' } }],
  },
  {
    id: 'email', section: 'consent', kind: 'text', required: true, inputType: 'email',
    text: { ru: 'Оставьте, пожалуйста, ваш email:', en: 'Please leave your email:', es: 'Deja tu email, por favor:' },
    showIf: (a) => a.contact === 'yes',
  },
];
