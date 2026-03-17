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
        'すべてのパスワードを表示してから印刷してください。',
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

  // Japanese UI indicators in 1Password (aria-labels, button text)
  const JA_INDICATORS = ['その他のオプション', 'アイテム詳細', 'お気に入り'];

  function detectLang() {
    // First check if 1Password UI contains Japanese text
    const btn = document.querySelector('[data-testid="item-overflow-menu"]');
    if (btn) {
      const label = btn.getAttribute('aria-label') || '';
      if (/[\u3000-\u9fff]/.test(label)) return 'ja';
    }
    for (const text of JA_INDICATORS) {
      if (document.querySelector(`[aria-label*="${text}"]`)) return 'ja';
    }
    // Fallback to document/browser lang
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
