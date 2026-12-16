const ui = {
  "zh-Hant": {
    "skip": "跳至主要內容",
    "company": "昇韻數科有限公司 · Rhysend Digital Limited",
    "language": "選擇語言"
  },
  "zh-Hans": {
    "skip": "跳至主要内容",
    "company": "昇韵数科有限公司 · Rhysend Digital Limited",
    "language": "选择语言"
  },
  "en": {
    "skip": "Skip to main content",
    "company": "Rhysend Digital Limited",
    "language": "Choose language"
  }
};

const picker = document.querySelector('[data-language-picker]');
const buttons = picker.querySelectorAll('[data-language]');
const panels = document.querySelectorAll('[data-language-panel]');
const skipLink = document.querySelector('[data-skip]');
const company = document.querySelector('[data-company]');

function setLanguage(language) {
  document.documentElement.lang = language;
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }

  for (const panel of panels) {
    panel.hidden = panel.dataset.languagePanel !== language;
    if (!panel.hidden) document.title = panel.querySelector('h1').textContent + ' | Rhysend Digital';
  }

  picker.setAttribute('aria-label', ui[language].language);
  skipLink.textContent = ui[language].skip;
  company.textContent = ui[language].company;
}

const requested = new URLSearchParams(window.location.search).get('lang');
setLanguage(Object.hasOwn(ui, requested) ? requested : 'zh-Hant');

for (const button of buttons) {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
}

picker.hidden = false;
