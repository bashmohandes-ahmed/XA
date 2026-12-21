// XA — اقتباس اليوم | Curated, offline quote collection + pure logic.
// No network, no API: this is what makes the rebuild work on GitHub Pages,
// where the original fetch('/api/quote') could never succeed.

export const CATEGORIES = [
  { id: "all", ar: "الكل", en: "All" },
  { id: "travel", ar: "سفر", en: "Travel" },
  { id: "wisdom", ar: "حكمة", en: "Wisdom" },
  { id: "success", ar: "نجاح", en: "Success" },
  { id: "life", ar: "حياة", en: "Life" },
  { id: "courage", ar: "شجاعة", en: "Courage" },
];

export const LANDMARKS = [
  { id: "eiffel", icon: "🗼", ar: "برج إيفل", en: "Eiffel Tower", placeAr: "باريس، فرنسا", placeEn: "Paris, France", year: "1889",
    factAr: "بُني لبوابة المعرض العالمي، وكان من المقرر تفكيكه بعد ٢٠ عامًا — فأصبح رمز باريس الأبدي.",
    factEn: "Built as the entrance to the World's Fair and meant to be dismantled after 20 years — it became Paris's eternal symbol." },
  { id: "pyramids", icon: "△", ar: "أهرامات الجيزة", en: "Pyramids of Giza", placeAr: "الجيزة، مصر", placeEn: "Giza, Egypt", year: "≈2560 ق.م",
    factAr: "الهرم الأكبر هو الأثر الوحيد الباقي من عجائب الدنيا السبع القديمة، وظل أطول بناء صنعه الإنسان لأكثر من ٣٨٠٠ عام.",
    factEn: "The Great Pyramid is the only surviving wonder of the ancient world, and was humanity's tallest structure for over 3,800 years." },
  { id: "liberty", icon: "🗽", ar: "تمثال الحرية", en: "Statue of Liberty", placeAr: "نيويورك، أمريكا", placeEn: "New York, USA", year: "1886",
    factAr: "هدية من فرنسا إلى أمريكا، واستقبل ملايين المهاجرين القادمين بحثًا عن بداية جديدة.",
    factEn: "A gift from France to America that greeted millions of immigrants arriving in search of a new beginning." },
  { id: "pisa", icon: "♜", ar: "برج بيزا المائل", en: "Leaning Tower of Pisa", placeAr: "بيزا، إيطاليا", placeEn: "Pisa, Italy", year: "1173",
    factAr: "بدأ يميل أثناء بنائه بسبب تربة لينة، فحوّل المهندسون الخطأ إلى أشهر معلم في إيطاليا.",
    factEn: "It began leaning during construction on soft soil — and engineers turned the mistake into Italy's most famous landmark." },
  { id: "wall", icon: "🧱", ar: "سور الصين العظيم", en: "Great Wall of China", placeAr: "الصين", placeEn: "China", year: "≈220 ق.م",
    factAr: "يمتد أكثر من ٢١ ألف كيلومتر عبر الجبال والصحاري، وبُني على مدى قرون بأيدي ملايين البنّائين.",
    factEn: "Stretching over 21,000 km across mountains and deserts, it was built over centuries by millions of hands." },
  { id: "taj", icon: "🕌", ar: "تاج محل", en: "Taj Mahal", placeAr: "أغرا، الهند", placeEn: "Agra, India", year: "1653",
    factAr: "ضريح من الرخام الأبيض بناه الإمبراطور شاه جهان تخليدًا لذكرى زوجته، ويُعد قصيدة حب منحوتة في الحجر.",
    factEn: "A white-marble mausoleum built by Emperor Shah Jahan for his wife — a love poem carved in stone." },
];

// ar/en are paired renderings of the same well-known line.
export const QUOTES = [
  { id: 1, cat: "travel", landmark: "pyramids", ar: "السفر يجعل المرء متواضعًا، فترى كم هو صغير المكان الذي تشغله في العالم.", en: "Travel makes one modest. You see what a tiny place you occupy in the world.", authorAr: "غوستاف فلوبير", authorEn: "Gustave Flaubert" },
  { id: 2, cat: "travel", landmark: "wall", ar: "العالم كتاب، ومن لا يسافر يقرأ صفحة واحدة فقط.", en: "The world is a book and those who do not travel read only one page.", authorAr: "القديس أوغسطين", authorEn: "Saint Augustine" },
  { id: 3, cat: "travel", landmark: "liberty", ar: "السفر قاتلٌ للتحيّز والتعصّب وضيق الأفق.", en: "Travel is fatal to prejudice, bigotry, and narrow-mindedness.", authorAr: "مارك توين", authorEn: "Mark Twain" },
  { id: 4, cat: "travel", landmark: "eiffel", ar: "أن تسافر يعني أن تعيش.", en: "To travel is to live.", authorAr: "هانس كريستيان أندرسن", authorEn: "Hans Christian Andersen" },
  { id: 5, cat: "travel", landmark: "taj", ar: "لا تستمع إلى ما يقولونه، بل اذهب وانظر بنفسك.", en: "Don't listen to what they say. Go see.", authorAr: "مثل صيني", authorEn: "Chinese proverb" },
  { id: 6, cat: "travel", landmark: "pisa", ar: "الرحلة هي المكافأة نفسها.", en: "The journey is the reward.", authorAr: "مثل صيني", authorEn: "Chinese proverb" },
  { id: 7, cat: "travel", landmark: null, ar: "سافرتُ لأرى الدنيا، فوجدتُ نفسي في الطريق.", en: "I travelled to see the world, and found myself on the road.", authorAr: "ابن بطوطة (بتصرّف)", authorEn: "After Ibn Battuta" },
  { id: 8, cat: "travel", landmark: null, ar: "بعد عشرين عامًا ستندم على ما لم تفعله أكثر مما فعلته، فأبحر بعيدًا عن الميناء الآمن.", en: "Twenty years from now you will be more disappointed by the things you didn't do. Sail away from the safe harbor.", authorAr: "مارك توين", authorEn: "Mark Twain" },
  { id: 9, cat: "wisdom", landmark: null, ar: "الحكمة تبدأ بالدهشة.", en: "Wisdom begins in wonder.", authorAr: "سقراط", authorEn: "Socrates" },
  { id: 10, cat: "wisdom", landmark: null, ar: "اعرف نفسك.", en: "Know thyself.", authorAr: "سقراط", authorEn: "Socrates" },
  { id: 11, cat: "wisdom", landmark: null, ar: "نحن ما نكرّره باستمرار، فالتميّز ليس فعلًا بل عادة.", en: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", authorAr: "أرسطو", authorEn: "Aristotle" },
  { id: 12, cat: "wisdom", landmark: null, ar: "العلم في الصِّغَر كالنقش على الحجر.", en: "Learning in youth is like engraving on stone.", authorAr: "مثل عربي", authorEn: "Arabic proverb" },
  { id: 13, cat: "wisdom", landmark: null, ar: "الوقت كالسيف، إن لم تقطعه قطعك.", en: "Time is like a sword: if you do not cut it, it will cut you.", authorAr: "مثل عربي", authorEn: "Arabic proverb" },
  { id: 14, cat: "wisdom", landmark: null, ar: "خير الكلام ما قلّ ودلّ.", en: "The best speech is brief and to the point.", authorAr: "مثل عربي", authorEn: "Arabic proverb" },
  { id: 15, cat: "wisdom", landmark: null, ar: "البساطة هي قمّة الرقيّ.", en: "Simplicity is the ultimate sophistication.", authorAr: "ليوناردو دا فينشي", authorEn: "Leonardo da Vinci" },
  { id: 16, cat: "success", landmark: null, ar: "النجاح أن تنتقل من فشل إلى فشل دون أن تفقد حماسك.", en: "Success is going from failure to failure without losing your enthusiasm.", authorAr: "ونستون تشرشل", authorEn: "Winston Churchill" },
  { id: 17, cat: "success", landmark: null, ar: "أفضل وقت لزرع شجرة كان قبل عشرين عامًا، وثاني أفضل وقت هو الآن.", en: "The best time to plant a tree was twenty years ago. The second best time is now.", authorAr: "مثل صيني", authorEn: "Chinese proverb" },
  { id: 18, cat: "success", landmark: null, ar: "من جدّ وجد، ومن زرع حصد.", en: "Whoever strives, finds; whoever sows, reaps.", authorAr: "مثل عربي", authorEn: "Arabic proverb" },
  { id: 19, cat: "success", landmark: null, ar: "لا شيء في الحياة يُخشى، بل يُفهَم فقط.", en: "Nothing in life is to be feared, it is only to be understood.", authorAr: "ماري كوري", authorEn: "Marie Curie" },
  { id: 20, cat: "success", landmark: null, ar: "الطريقة الوحيدة لعملٍ عظيم هي أن تحبّ ما تعمل.", en: "The only way to do great work is to love what you do.", authorAr: "ستيف جوبز", authorEn: "Steve Jobs" },
  { id: 21, cat: "success", landmark: "wall", ar: "رحلة الألف ميل تبدأ بخطوة واحدة.", en: "A journey of a thousand miles begins with a single step.", authorAr: "لاو تزو", authorEn: "Lao Tzu" },
  { id: 22, cat: "life", landmark: null, ar: "الحياة إما مغامرة جريئة أو لا شيء.", en: "Life is either a daring adventure or nothing at all.", authorAr: "هيلين كيلر", authorEn: "Helen Keller" },
  { id: 23, cat: "life", landmark: null, ar: "في النهاية، لن نتذكّر كلمات أعدائنا، بل صمت أصدقائنا.", en: "In the end, we will remember not the words of our enemies, but the silence of our friends.", authorAr: "مارتن لوثر كينغ", authorEn: "Martin Luther King Jr." },
  { id: 24, cat: "life", landmark: null, ar: "السعادة ليست شيئًا جاهزًا، بل تأتي من أفعالك.", en: "Happiness is not something ready made. It comes from your own actions.", authorAr: "الدالاي لاما", authorEn: "Dalai Lama" },
  { id: 25, cat: "life", landmark: null, ar: "كن التغيير الذي تريد أن تراه في العالم.", en: "Be the change that you wish to see in the world.", authorAr: "المهاتما غاندي", authorEn: "Mahatma Gandhi" },
  { id: 26, cat: "life", landmark: null, ar: "أولادكم ليسوا لكم، أولادكم أبناء الحياة المشتاقة إلى نفسها.", en: "Your children are not your children. They are the sons and daughters of Life's longing for itself.", authorAr: "جبران خليل جبران", authorEn: "Kahlil Gibran" },
  { id: 27, cat: "life", landmark: "pyramids", ar: "الخوف لا يمنع الموت، بل يمنع الحياة.", en: "Fear does not prevent death; it prevents life.", authorAr: "نجيب محفوظ", authorEn: "Naguib Mahfouz" },
  { id: 28, cat: "courage", landmark: null, ar: "الشجاعة ليست غياب الخوف، بل القدرة على التغلّب عليه.", en: "Courage is not the absence of fear, but the triumph over it.", authorAr: "نيلسون مانديلا", authorEn: "Nelson Mandela" },
  { id: 29, cat: "courage", landmark: null, ar: "على قدر أهل العزم تأتي العزائمُ.", en: "Great deeds come in the measure of those who resolve to do them.", authorAr: "المتنبي", authorEn: "Al-Mutanabbi" },
  { id: 30, cat: "courage", landmark: "liberty", ar: "الحرية لا تُوهَب، بل تُنتزَع.", en: "Freedom is never given; it is won.", authorAr: "فيليب راندولف", authorEn: "A. Philip Randolph" },
  { id: 31, cat: "courage", landmark: null, ar: "لا يهمّ كم تسير ببطء ما دمت لا تتوقّف.", en: "It does not matter how slowly you go as long as you do not stop.", authorAr: "كونفوشيوس", authorEn: "Confucius" },
  { id: 32, cat: "courage", landmark: "pisa", ar: "سقطتَ سبع مرات؟ انهض ثمانية.", en: "Fall seven times, stand up eight.", authorAr: "مثل ياباني", authorEn: "Japanese proverb" },
  { id: 33, cat: "wisdom", landmark: "eiffel", ar: "الخيال أهمّ من المعرفة.", en: "Imagination is more important than knowledge.", authorAr: "ألبرت أينشتاين", authorEn: "Albert Einstein" },
  { id: 34, cat: "life", landmark: "taj", ar: "أحبب من شئت فإنك مفارقه، واعمل ما شئت فإنك مجزيٌّ به.", en: "Love whom you wish, for you will part; do what you wish, for you will be recompensed.", authorAr: "حديث شريف", authorEn: "Prophetic tradition" },
  { id: 35, cat: "success", landmark: null, ar: "العقل الذي يتفتّح لفكرة جديدة لا يعود أبدًا إلى حجمه الأول.", en: "A mind that is stretched by a new experience can never go back to its old dimensions.", authorAr: "أوليفر وندل هولمز", authorEn: "Oliver Wendell Holmes" },
  { id: 36, cat: "travel", landmark: null, ar: "خذ الذكريات فقط، واترك آثار الأقدام فقط.", en: "Take only memories, leave only footprints.", authorAr: "تشيف سياتل", authorEn: "Chief Seattle" },
];

/** Deterministic string hash (FNV-1a) — stable across reloads/devices. */
export function hashString(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

/** Same quote for everyone, all day; a new one tomorrow. */
export function quoteOfDay(date = new Date(), list = QUOTES) {
  if (!list.length) return null;
  const key = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  return list[hashString(key) % list.length];
}

export function filterQuotes({ category = "all", landmark = null, query = "" } = {}, list = QUOTES) {
  const q = query.trim().toLowerCase();
  return list.filter((item) => {
    if (category !== "all" && item.cat !== category) return false;
    if (landmark && item.landmark !== landmark) return false;
    if (!q) return true;
    return [item.ar, item.en, item.authorAr, item.authorEn]
      .some((field) => field.toLowerCase().includes(q));
  });
}

/** Random quote from `list`, never repeating `excludeId` when avoidable. */
export function randomQuote(list = QUOTES, excludeId = null, rng = Math.random) {
  if (!list.length) return null;
  const pool = list.length > 1 ? list.filter((q) => q.id !== excludeId) : list;
  return pool[Math.floor(rng() * pool.length)];
}

export function categoryLabel(id, lang = "ar") {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found[lang] : id;
}
