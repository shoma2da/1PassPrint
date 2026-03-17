require('./setup');

describe('PrintAction', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    jest.restoreAllMocks();
  });

  describe('execute', () => {
    it('calls window.print when detail panel exists and passwords revealed', () => {
      document.body.innerHTML =
        '<div data-testid="item-details-body">content</div>';
      const printSpy = jest.spyOn(window, 'print').mockImplementation(() => {});

      PrintAction.execute();

      expect(printSpy).toHaveBeenCalledTimes(1);
    });

    it('sets and removes PRINT_ATTR around print call', () => {
      document.body.innerHTML =
        '<div data-testid="item-details-body">content</div>';
      const panel = document.querySelector('[data-testid="item-details-body"]');

      let attrDuringPrint = null;
      jest.spyOn(window, 'print').mockImplementation(() => {
        attrDuringPrint = panel.getAttribute(PrintAction.PRINT_ATTR);
      });

      PrintAction.execute();

      expect(attrDuringPrint).toBe('true');
      expect(panel.hasAttribute(PrintAction.PRINT_ATTR)).toBe(false);
    });

    it('shows warning when passwords are concealed', () => {
      document.body.innerHTML = `
        <div data-testid="item-details-body">
          <span>\u2022\u2022\u2022\u2022\u2022\u2022</span>
        </div>`;
      const printSpy = jest.spyOn(window, 'print').mockImplementation(() => {});

      PrintAction.execute();

      expect(printSpy).not.toHaveBeenCalled();
      expect(document.getElementById('onepassprint-warning')).not.toBeNull();
    });

    it('shows error when detail panel is not found', () => {
      document.body.innerHTML = '<div>nothing here</div>';
      jest.spyOn(window, 'print').mockImplementation(() => {});

      PrintAction.execute();

      expect(document.getElementById('onepassprint-error')).not.toBeNull();
    });
  });
});
