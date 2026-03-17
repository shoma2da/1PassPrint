/**
 * Internationalisation helper.
 * Detects UI language from the document and returns localised strings.
 */
const I18n = (() => {
  const STRINGS = {
    ja: {
      print: '印刷',
      passwordWarningTitle: 'パスワードが非表示です',
      passwordWarningBody:
        'パスワードを表示してから印刷してください。',
      ok: 'OK',
      errorDetailNotFound:
        'アイテム詳細が見つかりません。1Passwordの画面を開いてください。',
    },
    en: {
      print: 'Print',
      passwordWarningTitle: 'Passwords are hidden',
      passwordWarningBody:
        'Please reveal all passwords before printing.',
      ok: 'OK',
      errorDetailNotFound:
        'Item detail not found. Please open a 1Password item.',
    },
  };

  function detectLang() {
    const lang = document.documentElement.lang || navigator.language || 'en';
    return lang.startsWith('ja') ? 'ja' : 'en';
  }

  function t(key) {
    const lang = detectLang();
    const dict = STRINGS[lang] || STRINGS.en;
    return dict[key] || STRINGS.en[key] || key;
  }

  return { detectLang, t };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = I18n;
}
