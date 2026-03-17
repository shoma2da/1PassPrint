require('./setup');

describe('MenuInjector', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    document.documentElement.removeAttribute('lang');
  });

  function createPopover(itemCount = 3) {
    const popover = document.createElement('div');
    popover.setAttribute('data-testid', 'popover');
    for (let i = 0; i < itemCount; i++) {
      const item = document.createElement('button');
      item.setAttribute('role', 'menuitem');
      item.textContent = `Item ${i + 1}`;
      popover.appendChild(item);
    }
    return popover;
  }

  describe('inject', () => {
    it('adds a print menu item to the popover', () => {
      document.documentElement.lang = 'en';
      const popover = createPopover();
      document.body.appendChild(popover);

      const result = MenuInjector.inject(popover);

      expect(result).toBe(true);
      const printItem = popover.querySelector(
        `#${MenuInjector.MENU_ITEM_ID}`
      );
      expect(printItem).not.toBeNull();
      expect(printItem.textContent).toBe('Print');
    });

    it('uses Japanese label when lang=ja', () => {
      document.documentElement.lang = 'ja';
      const popover = createPopover();
      document.body.appendChild(popover);

      MenuInjector.inject(popover);

      const printItem = popover.querySelector(
        `#${MenuInjector.MENU_ITEM_ID}`
      );
      expect(printItem.textContent).toBe('印刷');
    });

    it('does not inject twice', () => {
      const popover = createPopover();
      document.body.appendChild(popover);

      MenuInjector.inject(popover);
      const result = MenuInjector.inject(popover);

      expect(result).toBe(false);
      const items = popover.querySelectorAll(
        `#${MenuInjector.MENU_ITEM_ID}`
      );
      expect(items).toHaveLength(1);
    });

    it('returns false for null popover', () => {
      expect(MenuInjector.inject(null)).toBe(false);
    });

    it('returns false for popover with no menu items', () => {
      const popover = document.createElement('div');
      expect(MenuInjector.inject(popover)).toBe(false);
    });

    it('inserts after the last existing menu item', () => {
      const popover = createPopover(2);
      document.body.appendChild(popover);

      MenuInjector.inject(popover);

      const children = popover.querySelectorAll('[role="menuitem"]');
      const last = children[children.length - 1];
      expect(last.id).toBe(MenuInjector.MENU_ITEM_ID);
    });
  });
});
