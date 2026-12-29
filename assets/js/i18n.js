"use strict";

// O português fica no próprio index.html; aqui só entram as traduções.
// Para traduzir um texto novo: data-i18n="chave" no HTML e a mesma chave abaixo.
const translations = {
  en: {
    "title": "Antônio Marcos | Software developer",
    "meta.description": "Antônio Marcos, software developer: websites, web, desktop and mobile applications, and systems integration.",
    "skip": "Skip to content",
    "nav.label": "Main menu",
    "nav.services": "Services",
    "nav.about": "About",
    "nav.contact": "Contact",
    "lang.label": "Language",
    "hero.title": "My name is Antônio Marcos.",
    "hero.text": "I work in software development.",
    "hero.cta": "Get in touch",
    "services.title": "Services",
    "services.web.title": "Websites and institutional portals",
    "services.web.text": "Institutional websites and portals with static or dynamic content.",
    "services.apps.title": "Applications for different platforms",
    "services.apps.text": "Web, desktop or mobile applications.",
    "services.api.title": "Integration",
    "services.api.text": "Integration between systems and applications through API development.",
    "about.title": "About me",
    "about.text": "I have a degree in Computer Science and a specialization in Systems Engineering, with more than 10 years of development experience.",
    "about.database": "Databases",
    "tech.title": "Technologies",
    "tech.others": "Others",
    "contact.photo": "Photo of Antônio Marcos",
    "contact.title": "Do you think I can contribute to your project?",
    "contact.text": "Get in touch.",
    "contact.email": "Send an email",
    "footer.credits": "Illustrations from"
  }
};

const DEFAULT_LANG = "pt-BR";
const STORAGE_KEY = "lang";

// Cada item sabe ler e escrever um texto traduzível da página.
const items = [];
document.querySelectorAll("[data-i18n]").forEach((el) =>
  items.push({ key: el.dataset.i18n, target: el, prop: "textContent" }));
for (const attr of ["content", "aria-label", "alt"]) {
  document.querySelectorAll(`[data-i18n-${attr}]`).forEach((el) =>
    items.push({ key: el.getAttribute(`data-i18n-${attr}`), target: el, attr }));
}
for (const item of items) {
  item.original = item.attr ? item.target.getAttribute(item.attr) : item.target[item.prop];
}

function setLanguage(lang) {
  const dictionary = translations[lang] || {};
  for (const { key, target, attr, prop, original } of items) {
    const text = dictionary[key] ?? original;
    if (attr) target.setAttribute(attr, text);
    else target[prop] = text;
  }
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-lang]").forEach((button) =>
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang)));
}

function savedLanguage() {
  try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
}

document.querySelectorAll("[data-lang]").forEach((button) =>
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
    try { localStorage.setItem(STORAGE_KEY, button.dataset.lang); } catch { /* sem armazenamento */ }
  }));

// Prioridade: ?lang=en no endereço, depois a última escolha, depois português.
const requested = new URLSearchParams(location.search).get("lang") || savedLanguage();
setLanguage(requested === "en" ? "en" : DEFAULT_LANG);
document.querySelector(".lang").hidden = false;
