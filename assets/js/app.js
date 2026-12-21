import { QUOTES, LANDMARKS, CATEGORIES, quoteOfDay, filterQuotes, randomQuote, categoryLabel } from "./quotes.js";

const I18N = {
  ar: { skip:"تخطَّ إلى الاقتباس", title:"اقتباس اليوم", heroTitle:"كلمة واحدة قد تغيّر يومك كله",
    heroLede:"اقتباس مختار كل صباح بالعربية والإنجليزية، من رحّالة وحكماء وصنّاع تاريخ — يعمل دون إنترنت، ودون أي خادم.",
    statQuotes:"اقتباسًا", statFavs:"في المفضلة", statViewed:"قرأتَها", landmarks:"معالم العالم",
    clearFilter:"إلغاء التصفية ×", dailyBadge:"اقتباس اليوم", randomBadge:"اقتباس عشوائي",
    newQuote:"اقتباس جديد", backToDaily:"اقتباس اليوم", favorite:"المفضلة", copy:"نسخ", share:"مشاركة",
    download:"بطاقة PNG", kbdHint:"اختصارات: مسافة = اقتباس جديد · F = مفضلة · C = نسخ · الأسهم = تنقّل",
    collection:"المجموعة", search:"ابحث", searchPlaceholder:"ابحث عن اقتباس أو كاتب…",
    empty:"لا نتائج مطابقة — جرّب كلمة أخرى.", favorites:"المفضلة",
    favsEmpty:"لم تحفظ شيئًا بعد — اضغط ♡ على أي اقتباس يعجبك.",
    footer:"بُني بـ HTML/CSS/JS خالصة — بلا خادم، بلا تتبّع، يعمل دون اتصال.",
    copied:"تم النسخ ✓", favAdded:"أُضيف إلى المفضلة ♥", favRemoved:"أُزيل من المفضلة",
    downloaded:"تم تنزيل البطاقة ✓", results:(n)=>`${n} نتيجة`, built:"سنة البناء" },
  en: { skip:"Skip to the quote", title:"Quote of the Day", heroTitle:"One sentence can change your whole day",
    heroLede:"A hand-picked quote every morning in Arabic and English — from travellers, sages and history-makers. Works offline, with no server at all.",
    statQuotes:"quotes", statFavs:"favourites", statViewed:"read by you", landmarks:"World landmarks",
    clearFilter:"Clear filter ×", dailyBadge:"Quote of the day", randomBadge:"Random quote",
    newQuote:"New quote", backToDaily:"Today's quote", favorite:"Favourite", copy:"Copy", share:"Share",
    download:"PNG card", kbdHint:"Shortcuts: Space = new quote · F = favourite · C = copy · Arrows = navigate",
    collection:"The collection", search:"Search", searchPlaceholder:"Search quotes or authors…",
    empty:"No matches — try another word.", favorites:"Favourites",
    favsEmpty:"Nothing saved yet — tap ♡ on any quote you love.",
    footer:"Built with pure HTML/CSS/JS — no server, no tracking, works offline.",
    copied:"Copied ✓", favAdded:"Added to favourites ♥", favRemoved:"Removed from favourites",
    downloaded:"Card downloaded ✓", results:(n)=>`${n} result${n===1?"":"s"}`, built:"Built" },
};

const $ = (id) => document.getElementById(id);
const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(`xa:${key}`)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(`xa:${key}`, JSON.stringify(value)); } catch { /* private mode */ } },
};

const state = {
  lang: store.get("lang", "ar"),
  theme: store.get("theme", matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
  category: "all",
  landmark: null,
  query: "",
  current: null,
  isDaily: true,
  history: [],
  historyIndex: -1,
  favorites: new Set(store.get("favorites", [])),
  viewed: new Set(store.get("viewed", [])),
};
const t = () => I18N[state.lang];
const quoteText = (q) => (state.lang === "ar" ? q.ar : q.en);
const quoteAuthor = (q) => (state.lang === "ar" ? q.authorAr : q.authorEn);

let toastTimer;
function toast(message) {
  const el = $("toast");
  el.textContent = message; el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2400);
}

function applyChrome() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  document.documentElement.dataset.theme = state.theme;
  document.title = state.lang === "ar" ? "XA — اقتباس اليوم | Quote of the Day" : "XA — Quote of the Day | اقتباس اليوم";
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t()[el.dataset.i18n] ?? el.textContent; });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t()[el.dataset.i18nPlaceholder] ?? el.placeholder; });
  $("langToggle").textContent = state.lang === "ar" ? "EN" : "عربي";
  $("themeToggle").textContent = state.theme === "dark" ? "☀️" : "🌙";
  $("todayLine").textContent = new Intl.DateTimeFormat(state.lang === "ar" ? "ar-EG" : "en-GB",
    { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date());
  $("statQuotes").textContent = QUOTES.length;
  $("statFavs").textContent = state.favorites.size;
  $("statViewed").textContent = state.viewed.size;
}

function renderLandmarks() {
  $("landmarkGrid").innerHTML = LANDMARKS.map((lm) => `
    <button class="landmark" type="button" data-landmark="${lm.id}" aria-pressed="${state.landmark === lm.id}">
      <span class="icon" aria-hidden="true">${lm.icon}</span>
      <strong>${state.lang === "ar" ? lm.ar : lm.en}</strong>
      <small>${state.lang === "ar" ? lm.placeAr : lm.placeEn}</small>
    </button>`).join("");
  $("clearLandmark").hidden = !state.landmark;
  const lm = LANDMARKS.find((l) => l.id === state.landmark);
  $("landmarkInfo").hidden = !lm;
  if (lm) {
    $("landmarkInfoTitle").textContent = `${lm.icon} ${state.lang === "ar" ? lm.ar : lm.en}`;
    $("landmarkInfoMeta").textContent = `${state.lang === "ar" ? lm.placeAr : lm.placeEn} · ${t().built}: ${lm.year}`;
    $("landmarkInfoFact").textContent = state.lang === "ar" ? lm.factAr : lm.factEn;
  }
}

function renderChips() {
  $("categoryChips").innerHTML = CATEGORIES.map((c) => `
    <button class="chip" type="button" data-category="${c.id}" aria-pressed="${state.category === c.id}">${c[state.lang]}</button>`).join("");
}

function miniCard(q) {
  return `<button class="mini-card" type="button" data-quote="${q.id}">
    <p>${quoteText(q)}</p>
    <footer><span>— ${quoteAuthor(q)}</span><span class="tag">${categoryLabel(q.cat, state.lang)}${state.favorites.has(q.id) ? " ♥" : ""}</span></footer>
  </button>`;
}

function renderCollection() {
  const list = filterQuotes({ category: state.category, landmark: state.landmark, query: state.query });
  $("collectionGrid").innerHTML = list.map(miniCard).join("");
  $("collectionCount").textContent = t().results(list.length);
  $("emptyState").hidden = list.length > 0;
  const favs = QUOTES.filter((q) => state.favorites.has(q.id));
  $("favsGrid").innerHTML = favs.map(miniCard).join("");
  $("favsEmpty").hidden = favs.length > 0;
}

function shareLinks(q) {
  const text = encodeURIComponent(`“${quoteText(q)}” — ${quoteAuthor(q)} · XA`);
  $("whatsLink").href = `https://wa.me/?text=${text}`;
  $("xLink").href = `https://twitter.com/intent/tweet?text=${text}`;
}

function showQuote(q, { daily = false, push = true } = {}) {
  if (!q) return;
  state.current = q; state.isDaily = daily;
  state.viewed.add(q.id); store.set("viewed", [...state.viewed]);
  if (push) {
    state.history = state.history.slice(0, state.historyIndex + 1);
    if (state.history[state.historyIndex] !== q.id) state.history.push(q.id);
    state.historyIndex = state.history.length - 1;
  }
  const el = $("quoteText");
  el.classList.add("swap");
  setTimeout(() => {
    el.textContent = quoteText(q);
    $("quoteAuthor").textContent = quoteAuthor(q);
    $("quoteCategory").textContent = categoryLabel(q.cat, state.lang);
    $("quoteBadge").textContent = daily ? t().dailyBadge : t().randomBadge;
    el.classList.remove("swap");
  }, 180);
  const fav = state.favorites.has(q.id);
  $("favBtn").setAttribute("aria-pressed", String(fav));
  $("favBtn").firstChild.textContent = fav ? "♥ " : "♡ ";
  $("prevBtn").disabled = state.historyIndex <= 0;
  $("nextBtn").disabled = state.historyIndex >= state.history.length - 1;
  shareLinks(q);
  applyChromeStatsOnly();
}
function applyChromeStatsOnly() {
  $("statFavs").textContent = state.favorites.size;
  $("statViewed").textContent = state.viewed.size;
}

function renderAll() { applyChrome(); renderLandmarks(); renderChips(); renderCollection(); if (state.current) showQuote(state.current, { daily: state.isDaily, push: false }); }

function newQuote() {
  const pool = filterQuotes({ category: state.category, landmark: state.landmark });
  showQuote(randomQuote(pool.length ? pool : QUOTES, state.current?.id));
}
function toggleFavorite() {
  const id = state.current.id;
  const adding = !state.favorites.has(id);
  adding ? state.favorites.add(id) : state.favorites.delete(id);
  store.set("favorites", [...state.favorites]);
  toast(adding ? t().favAdded : t().favRemoved);
  showQuote(state.current, { daily: state.isDaily, push: false });
  renderCollection();
}
async function copyQuote() {
  const text = `“${quoteText(state.current)}” — ${quoteAuthor(state.current)}`;
  try { await navigator.clipboard.writeText(text); }
  catch {
    const ta = document.createElement("textarea");
    ta.value = text; document.body.append(ta); ta.select();
    document.execCommand("copy"); ta.remove();
  }
  toast(t().copied);
}
async function shareQuote() {
  const text = `“${quoteText(state.current)}” — ${quoteAuthor(state.current)}`;
  if (navigator.share) { try { await navigator.share({ title: "XA — اقتباس اليوم", text, url: location.href }); } catch { /* dismissed */ } }
  else copyQuote();
}
function downloadCard() {
  const canvas = $("cardCanvas"), ctx = canvas.getContext("2d");
  const grad = ctx.createLinearGradient(0, 0, 1200, 630);
  grad.addColorStop(0, "#ffecd2"); grad.addColorStop(1, "#fcb69f");
  ctx.fillStyle = grad; ctx.fillRect(0, 0, 1200, 630);
  ctx.fillStyle = "rgba(255,255,255,.82)";
  ctx.beginPath(); ctx.roundRect(90, 90, 1020, 450, 36); ctx.fill();
  ctx.fillStyle = "#ff6a00"; ctx.font = "800 44px Tahoma, sans-serif"; ctx.textAlign = "center";
  ctx.fillText("XA · اقتباس اليوم", 600, 175);
  ctx.fillStyle = "#2b1a10"; ctx.font = "600 46px Tahoma, sans-serif";
  const words = quoteText(state.current).split(" ");
  const lines = []; let line = "";
  for (const w of words) { if (ctx.measureText(`${line} ${w}`).width > 880 && line) { lines.push(line); line = w; } else line = line ? `${line} ${w}` : w; }
  if (line) lines.push(line);
  lines.slice(0, 5).forEach((l, i) => ctx.fillText(l, 600, 265 + i * 62));
  ctx.fillStyle = "#7a5c48"; ctx.font = "34px Tahoma, sans-serif";
  ctx.fillText(`— ${quoteAuthor(state.current)}`, 600, 285 + Math.min(lines.length, 5) * 62);
  const a = document.createElement("a");
  a.download = `xa-quote-${state.current.id}.png`;
  a.href = canvas.toDataURL("image/png"); a.click();
  toast(t().downloaded);
}
function stepHistory(delta) {
  const next = state.historyIndex + delta;
  if (next < 0 || next >= state.history.length) return;
  state.historyIndex = next;
  showQuote(QUOTES.find((q) => q.id === state.history[next]), { push: false });
}

// ---- Events ----
$("newQuoteBtn").addEventListener("click", newQuote);
$("dailyBtn").addEventListener("click", () => showQuote(quoteOfDay(), { daily: true }));
$("prevBtn").addEventListener("click", () => stepHistory(-1));
$("nextBtn").addEventListener("click", () => stepHistory(1));
$("favBtn").addEventListener("click", toggleFavorite);
$("copyBtn").addEventListener("click", copyQuote);
$("shareBtn").addEventListener("click", shareQuote);
$("downloadBtn").addEventListener("click", downloadCard);
$("langToggle").addEventListener("click", () => { state.lang = state.lang === "ar" ? "en" : "ar"; store.set("lang", state.lang); renderAll(); });
$("themeToggle").addEventListener("click", () => { state.theme = state.theme === "dark" ? "light" : "dark"; store.set("theme", state.theme); applyChrome(); });
$("clearLandmark").addEventListener("click", () => { state.landmark = null; renderLandmarks(); renderCollection(); });
$("searchInput").addEventListener("input", (e) => { state.query = e.target.value; renderCollection(); });
$("landmarkGrid").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-landmark]"); if (!btn) return;
  state.landmark = state.landmark === btn.dataset.landmark ? null : btn.dataset.landmark;
  renderLandmarks(); renderCollection();
  if (state.landmark) {
    const pool = filterQuotes({ landmark: state.landmark });
    if (pool.length) showQuote(randomQuote(pool, state.current?.id));
  }
});
$("categoryChips").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-category]"); if (!btn) return;
  state.category = btn.dataset.category; renderChips(); renderCollection();
});
document.addEventListener("click", (e) => {
  const card = e.target.closest("[data-quote]"); if (!card) return;
  showQuote(QUOTES.find((q) => q.id === Number(card.dataset.quote)));
  $("quoteCard").scrollIntoView({ behavior: "smooth", block: "center" });
});
document.addEventListener("keydown", (e) => {
  if (/INPUT|TEXTAREA/.test(document.activeElement?.tagName ?? "")) return;
  if (e.code === "Space" && document.activeElement?.tagName !== "BUTTON") { e.preventDefault(); newQuote(); }
  else if (e.key.toLowerCase() === "f") toggleFavorite();
  else if (e.key.toLowerCase() === "c") copyQuote();
  else if (e.key === "ArrowLeft") stepHistory(document.documentElement.dir === "rtl" ? 1 : -1);
  else if (e.key === "ArrowRight") stepHistory(document.documentElement.dir === "rtl" ? -1 : 1);
});

// ---- Init: deterministic quote of the day (the original idea, now working) ----
applyChrome(); renderLandmarks(); renderChips(); renderCollection();
showQuote(quoteOfDay(), { daily: true });
