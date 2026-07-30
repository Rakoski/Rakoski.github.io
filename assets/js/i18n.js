'use strict';

const LOCALE_ICONS = {
  en: './assets/images/usa.svg',
  'pt-br': './assets/images/br.svg'
};

const LOCALE_JSON_PATHS = {
  en: './assets/locales/en.json',
  'pt-br': './assets/locales/pt.json'
};

const STORAGE_KEY = 'preferredLanguage';

const translationCache = {};

function getByPath(obj, path) {
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
}

async function loadTranslations(lang) {
  if (translationCache[lang]) return translationCache[lang];

  if (window.__LOCALES && window.__LOCALES[lang]) {
    translationCache[lang] = window.__LOCALES[lang];
    return translationCache[lang];
  }

  try {
    const response = await fetch(LOCALE_JSON_PATHS[lang]);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    translationCache[lang] = data;
    return data;
  } catch (err) {
    console.error(`Failed to load locale "${lang}":`, err);
    throw err;
  }
}

function applyTranslations(dict) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const value = getByPath(dict, key);
    if (value === undefined) return;
    if (el.tagName === 'TITLE') {
      document.title = value;
    } else {
      el.innerHTML = value;
    }
  });
}

async function setLanguage(lang) {
  if (!LOCALE_ICONS[lang]) lang = 'en';
  const dict = await loadTranslations(lang);
  document.documentElement.lang = lang;
  applyTranslations(dict);
  const icon = document.getElementById('language-icon');
  if (icon) icon.src = LOCALE_ICONS[lang];
  try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
}

document.addEventListener('DOMContentLoaded', () => {
  const stored = localStorage.getItem(STORAGE_KEY) || 'en';
  setLanguage(stored);

  const toggle = document.getElementById('toggle-language');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const current = document.documentElement.lang === 'en' ? 'en' : 'pt-br';
      const next = current === 'en' ? 'pt-br' : 'en';
      setLanguage(next);
    });
  }
});
