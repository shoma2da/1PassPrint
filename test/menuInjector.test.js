require('./setup');

describe('MenuInjector', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    document.documentElement.removeAttribute('lang');
  });

  function createMenu(itemCount = 3, role = 'menuitemcheckbox') {
    const menu = document.createElement('ul');
    menu.setAttribute('role', 'menu');
    for (let i = 0; i < itemCount; i++) {
      const item = document.createElement('li');
      item.setAttribute('role', role);
      item.textContent = `Item ${i + 1}`;
      menu.appendChild(item);
    }
    return menu;
  }

  describe('inject', () => {
    it('adds a print menu item to the menu', () => {
      document.documentElement.lang = 'en';
      const menu = createMenu();
      document.body.appendChild(menu);

      const result = MenuInjector.inject(menu);

      expect(result).toBe(true);
      const printItem = menu.querySelector(`#${MenuInjector.MENU_ITEM_ID}`);
      expect(printItem).not.toBeNull();
      expect(printItem.textContent).toBe('Print');
    });

    it('uses Japanese label when lang=ja', () => {
      document.documentElement.lang = 'ja';
      const menu = createMenu();
      document.body.appendChild(menu);

      MenuInjector.inject(menu);

      const printItem = menu.querySelector(`#${MenuInjector.MENU_ITEM_ID}`);
      expect(printItem.textContent).toBe('印刷');
    });

    it('works with menuitem role', () => {
      const menu = createMenu(3, 'menuitem');
      document.body.appendChild(menu);

      expect(MenuInjector.inject(menu)).toBe(true);
    });

    it('works with menuitemcheckbox role', () => {
      const menu = createMenu(3, 'menuitemcheckbox');
      document.body.appendChild(menu);

      expect(MenuInjector.inject(menu)).toBe(true);
    });

    it('does not inject twice', () => {
      const menu = createMenu();
      document.body.appendChild(menu);

      MenuInjector.inject(menu);
      const result = MenuInjector.inject(menu);

      expect(result).toBe(false);
      const items = menu.querySelectorAll(`#${MenuInjector.MENU_ITEM_ID}`);
      expect(items).toHaveLength(1);
    });

    it('returns false for null', () => {
      expect(MenuInjector.inject(null)).toBe(false);
    });

    it('returns false for menu with no items', () => {
      const menu = document.createElement('ul');
      expect(MenuInjector.inject(menu)).toBe(false);
    });

    it('applies hover styles to element and all children on mouseenter', () => {
      const menu = createMenu();
      // Add a child span inside the last item before injecting
      const last = menu.querySelectorAll('li')[2];
      const span = document.createElement('span');
      span.textContent = last.textContent;
      last.textContent = '';
      last.appendChild(span);
      document.body.appendChild(menu);
      MenuInjector.inject(menu);

      const printItem = menu.querySelector(`#${MenuInjector.MENU_ITEM_ID}`);
      const childSpan = printItem.querySelector('span');
      printItem.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
      expect(printItem.style.backgroundColor).not.toBe('');
      expect(printItem.style.color).toBe('rgb(255, 255, 255)');
      expect(childSpan.style.color).toBe('rgb(255, 255, 255)');

      printItem.dispatchEvent(new MouseEvent('mouseleave', { bubbles: true }));
      expect(printItem.style.backgroundColor).toBe('');
      expect(printItem.style.color).toBe('');
      expect(childSpan.style.color).toBe('');
    });

    it('inserts after the last existing menu item', () => {
      const menu = createMenu(2);
      document.body.appendChild(menu);

      MenuInjector.inject(menu);

      const allItems = menu.querySelectorAll(
        '[role="menuitemcheckbox"],[role="menuitem"]'
      );
      const last = allItems[allItems.length - 1];
      expect(last.id).toBe(MenuInjector.MENU_ITEM_ID);
    });
  });
});
