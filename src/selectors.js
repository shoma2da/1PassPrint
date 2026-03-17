/**
 * DOM selectors for 1Password web UI.
 * Uses data-testid, aria-label, and role to avoid dependency on CSS class names.
 */
const Selectors = (() => {
  const DETAIL_PANEL = [
    '[data-testid="item-details-body"]',
    '[aria-label="アイテム詳細"]',
    '[aria-label="Item detail"]',
  ];

  const OVERFLOW_MENU_BUTTON = '[data-testid="item-overflow-menu"]';

  const OVERFLOW_MENU_SELECTOR = '[role="menu"]';

  const MENU_ITEM_ROLES = '[role="menuitem"],[role="menuitemcheckbox"]';

  // Bullet character used by 1Password to mask passwords
  const CONCEAL_CHAR = '\u2022'; // •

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

  function findOverflowMenu(root = document) {
    return root.querySelector(OVERFLOW_MENU_SELECTOR);
  }

  function findMenuItems(menu) {
    return menu ? Array.from(menu.querySelectorAll(MENU_ITEM_ROLES)) : [];
  }

  function hasConcealedPasswords(root = document) {
    const labels = root.querySelectorAll('*');
    for (const el of labels) {
      if (el.children.length > 0) continue;
      const text = el.textContent?.trim();
      if (!text) continue;
      if (/^\u2022{3,}$/.test(text)) return true;
    }
    return false;
  }

  return {
    OVERFLOW_MENU_SELECTOR,
    MENU_ITEM_ROLES,
    CONCEAL_CHAR,
    findDetailPanel,
    findOverflowMenuButton,
    findOverflowMenu,
    findMenuItems,
    hasConcealedPasswords,
  };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = Selectors;
}
