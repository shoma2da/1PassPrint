/**
 * MutationObserver that watches for the overflow menu appearing.
 * When detected, injects the Print menu item.
 */
const Observer = (() => {
  let observer = null;

  function start() {
    if (observer) return;

    observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (!(node instanceof HTMLElement)) continue;
          checkAndInject(node);
        }
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });
  }

  function stop() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  }

  function checkAndInject(node) {
    // Check if the added node IS a menu or CONTAINS a menu
    const menu = node.matches(Selectors.OVERFLOW_MENU_SELECTOR)
      ? node
      : node.querySelector(Selectors.OVERFLOW_MENU_SELECTOR);

    if (menu && isOverflowMenu()) {
      MenuInjector.inject(menu);
    }
  }

  function isOverflowMenu() {
    const btn = Selectors.findOverflowMenuButton();
    if (!btn) return false;
    return btn.getAttribute('aria-expanded') === 'true';
  }

  return { start, stop, checkAndInject };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = Observer;
}
