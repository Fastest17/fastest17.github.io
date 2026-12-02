const translations = {
  en: {
    title: "Tornado Apps Studio — Mobile Apps",
    description: "Tornado Apps Studio builds simple, useful mobile apps. Timber Volume Calculator is available on Google Play.",
    heroTitle: "Simple apps<br>for <span>everyday tasks</span>",
    heroText: "Tornado Apps Studio builds handy mobile apps that help you calculate, plan and get work done quickly — without unnecessary complexity.",
    heroBtn: "Our apps",
    appsTitle: "Our apps",
    appName: "Timber Volume Calculator",
    appText: "Calculate timber volume right on your phone — for buyers, sellers and anyone who works with logs and lumber.",
    feat1: "Volume calculation in seconds",
    feat2: "Simple, clear interface",
    feat3: "Available on Android",
    getItOn: "Get it on",
    rights: "All rights reserved."
  },
  uk: {
    title: "Tornado Apps Studio — мобільні застосунки",
    description: "Tornado Apps Studio створює прості та корисні мобільні застосунки. Калькулятор обʼєму дерева — у Google Play.",
    heroTitle: "Прості застосунки<br>для <span>щоденних задач</span>",
    heroText: "Tornado Apps Studio створює зручні мобільні застосунки, які допомагають швидко рахувати, планувати й працювати без зайвих складнощів.",
    heroBtn: "Наші застосунки",
    appsTitle: "Наші застосунки",
    appName: "Калькулятор обʼєму дерева",
    appText: "Швидкий розрахунок обʼєму деревини прямо у вашому телефоні — для покупців, продавців і всіх, хто працює з лісом та пиломатеріалами.",
    feat1: "Розрахунок кубатури за кілька секунд",
    feat2: "Простий та зрозумілий інтерфейс",
    feat3: "Працює на Android",
    getItOn: "Завантажити з",
    rights: "Усі права захищено."
  }
};

function setLang(lang) {
  const t = translations[lang] || translations.en;
  document.documentElement.lang = lang;
  document.title = t.title;
  document.querySelector('meta[name="description"]').content = t.description;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.innerHTML = t[el.dataset.i18n];
  });
  document.querySelectorAll(".lang-switch button").forEach(btn => {
    btn.setAttribute("aria-pressed", btn.dataset.lang === lang);
  });
  document.getElementById("gplay-link").href =
    "https://play.google.com/store/apps/details?id=com.tornado.woodcalculator&hl=" + lang;
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

document.querySelectorAll(".lang-switch button").forEach(btn => {
  btn.addEventListener("click", () => setLang(btn.dataset.lang));
});

let saved = null;
try { saved = localStorage.getItem("lang"); } catch (e) {}
setLang(saved === "uk" ? "uk" : "en");
