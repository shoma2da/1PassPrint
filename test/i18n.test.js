require('./setup');

describe('I18n', () => {
  afterEach(() => {
    document.documentElement.removeAttribute('lang');
  });

  describe('detectLang', () => {
    it('returns "ja" when document lang is ja', () => {
      document.documentElement.lang = 'ja';
      expect(I18n.detectLang()).toBe('ja');
    });

    it('returns "ja" for ja-JP', () => {
      document.documentElement.lang = 'ja-JP';
      expect(I18n.detectLang()).toBe('ja');
    });

    it('returns "en" for English', () => {
      document.documentElement.lang = 'en';
      expect(I18n.detectLang()).toBe('en');
    });

    it('defaults to "en" for unknown languages', () => {
      document.documentElement.lang = 'fr';
      expect(I18n.detectLang()).toBe('en');
    });
  });

  describe('t', () => {
    it('returns Japanese string for ja', () => {
      document.documentElement.lang = 'ja';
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
