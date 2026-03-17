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

  describe('findConcealedPasswords', () => {
    it('detects concealed passwords (Japanese)', () => {
      document.body.innerHTML =
        '<button aria-label="パスワードを表示">show</button>';
      const result = Selectors.findConcealedPasswords();
      expect(result).toHaveLength(1);
    });

    it('detects concealed passwords (English)', () => {
      document.body.innerHTML =
        '<button aria-label="Reveal password">show</button>';
      const result = Selectors.findConcealedPasswords();
      expect(result).toHaveLength(1);
    });

    it('returns empty when all revealed', () => {
      document.body.innerHTML =
        '<button aria-label="パスワードを隠す">hide</button>';
      const result = Selectors.findConcealedPasswords();
      expect(result).toHaveLength(0);
    });
  });
});
