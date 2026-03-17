require('./setup');

describe('I18n', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    document.documentElement.removeAttribute('lang');
  });

  describe('detectLang', () => {
    it('detects Japanese from overflow menu aria-label', () => {
      document.body.innerHTML =
        '<button data-testid="item-overflow-menu" aria-label="その他のオプション">…</button>';
      expect(I18n.detectLang()).toBe('ja');
    });

    it('detects Japanese from JA_INDICATORS in DOM', () => {
      document.body.innerHTML =
        '<div aria-label="アイテム詳細">detail</div>';
      expect(I18n.detectLang()).toBe('ja');
    });

    it('falls back to document lang when no 1Password UI', () => {
      document.documentElement.lang = 'ja';
      expect(I18n.detectLang()).toBe('ja');
    });

    it('returns "en" for English document lang', () => {
      document.documentElement.lang = 'en';
      expect(I18n.detectLang()).toBe('en');
    });

    it('defaults to "en" for unknown languages', () => {
      document.documentElement.lang = 'fr';
      expect(I18n.detectLang()).toBe('en');
    });
  });

  describe('t', () => {
    it('returns Japanese string when Japanese UI detected', () => {
      document.body.innerHTML =
        '<button data-testid="item-overflow-menu" aria-label="その他のオプション">…</button>';
      expect(I18n.t('print')).toBe('印刷');
    });

    it('returns English string for en', () => {
      document.documentElement.lang = 'en';
      expect(I18n.t('print')).toBe('Print');
    });

    it('falls back to English for unknown keys', () => {
      document.documentElement.lang = 'ja';
      expect(I18n.t('nonexistent')).toBe('nonexistent');
    });
  });
});
