/**
 * MutationObserver that watches for the overflow menu popover appearing.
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
    const popover = node.matches(Selectors.OVERFLOW_MENU_POPOVER)
      ? node
      : node.querySelector(Selectors.OVERFLOW_MENU_POPOVER);

    if (popover) {
      MenuInjector.inject(popover);
      return;
    }

    if (node.querySelector('[role="menuitem"]') && isOverflowMenu(node)) {
      MenuInjector.inject(node);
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
