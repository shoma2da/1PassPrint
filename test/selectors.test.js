require('./setup');

describe('Selectors', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  describe('findDetailPanel', () => {
    it('finds panel by data-testid', () => {
      document.body.innerHTML =
        '<div data-testid="item-details-body">detail</div>';
      expect(Selectors.findDetailPanel()).not.toBeNull();
    });

    it('finds panel by aria-label (Japanese)', () => {
      document.body.innerHTML =
        '<div aria-label="アイテム詳細">detail</div>';
      expect(Selectors.findDetailPanel()).not.toBeNull();
    });

    it('finds panel by aria-label (English)', () => {
      document.body.innerHTML =
        '<div aria-label="Item detail">detail</div>';
      expect(Selectors.findDetailPanel()).not.toBeNull();
    });

    it('returns null when no panel exists', () => {
      document.body.innerHTML = '<div>nothing</div>';
      expect(Selectors.findDetailPanel()).toBeNull();
    });
  });

  describe('findOverflowMenuButton', () => {
    it('finds button by data-testid', () => {
      document.body.innerHTML =
        '<button data-testid="item-overflow-menu">...</button>';
      expect(Selectors.findOverflowMenuButton()).not.toBeNull();
    });

    it('returns null when not present', () => {
      expect(Selectors.findOverflowMenuButton()).toBeNull();
    });
  });

  describe('findOverflowMenu', () => {
    it('finds menu by role', () => {
      document.body.innerHTML = '<ul role="menu"><li>item</li></ul>';
      expect(Selectors.findOverflowMenu()).not.toBeNull();
    });
  });

  describe('findMenuItems', () => {
    it('finds menuitem elements', () => {
      const menu = document.createElement('ul');
      menu.innerHTML = '<li role="menuitem">A</li><li role="menuitem">B</li>';
      expect(Selectors.findMenuItems(menu)).toHaveLength(2);
    });

    it('finds menuitemcheckbox elements', () => {
      const menu = document.createElement('ul');
      menu.innerHTML =
        '<li role="menuitemcheckbox">A</li><li role="menuitemcheckbox">B</li>';
      expect(Selectors.findMenuItems(menu)).toHaveLength(2);
    });

    it('returns empty for null', () => {
      expect(Selectors.findMenuItems(null)).toHaveLength(0);
    });
  });

  describe('hasConcealedPasswords', () => {
    it('returns true when bullet characters are present', () => {
      document.body.innerHTML = '<div><span>\u2022\u2022\u2022\u2022\u2022</span></div>';
      expect(Selectors.hasConcealedPasswords()).toBe(true);
    });

    it('returns false when no bullets present', () => {
      document.body.innerHTML = '<div><span>mypassword123</span></div>';
      expect(Selectors.hasConcealedPasswords()).toBe(false);
    });

    it('returns false on empty content', () => {
      document.body.innerHTML = '<div></div>';
      expect(Selectors.hasConcealedPasswords()).toBe(false);
    });

    it('scopes check to provided root', () => {
      document.body.innerHTML = `
        <div id="a"><span>\u2022\u2022\u2022\u2022</span></div>
        <div id="b"><span>revealed</span></div>`;
      expect(Selectors.hasConcealedPasswords(
        document.getElementById('a')
      )).toBe(true);
      expect(Selectors.hasConcealedPasswords(
        document.getElementById('b')
      )).toBe(false);
    });
  });
});
