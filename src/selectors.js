/**
 * DOM selectors for 1Password web UI.
 * Uses data-testid and aria-label to avoid dependency on CSS class names.
 */
const Selectors = (() => {
  const DETAIL_PANEL = [
    '[data-testid="item-details-body"]',
    '[aria-label="アイテム詳細"]',
    '[aria-label="Item detail"]',
  ];

  const OVERFLOW_MENU_BUTTON = '[data-testid="item-overflow-menu"]';

  const OVERFLOW_MENU_POPOVER = '[data-testid="popover"]';

  const PASSWORD_CONCEAL_INDICATORS = [
    'button[aria-label*="パスワードを表示"]',
    'button[aria-label*="Reveal password"]',
    'button[aria-label*="reveal"]',
  ];

  function findDetailPanel() {
    for (const sel of DETAIL_PANEL) {
      const el = document.querySelector(sel);
      if (el) return el;
    }
    return null;
  }

  function findOverflowMenuButton() {
    return document.querySelector(OVERFLOW_MENU_BUTTON);
  }

  function findOverflowMenuPopover() {
    return document.querySelector(OVERFLOW_MENU_POPOVER);
  }

  function findConcealedPasswords(root = document) {
    const combined = PASSWORD_CONCEAL_INDICATORS.join(',');
    return Array.from(root.querySelectorAll(combined));
  }

  return {
    OVERFLOW_MENU_POPOVER,
    findDetailPanel,
    findOverflowMenuButton,
    findOverflowMenuPopover,
    findConcealedPasswords,
  };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = Selectors;
}
