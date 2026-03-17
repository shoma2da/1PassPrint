require('./setup');

describe('PrintAction', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    jest.restoreAllMocks();
  });

  describe('execute', () => {
    it('calls window.print when detail panel exists and passwords revealed', () => {
      document.body.innerHTML =
        '<div data-testid="item-details-body"><span>content</span></div>';
      const printSpy = jest.spyOn(window, 'print').mockImplementation(() => {});

      PrintAction.execute();

      expect(printSpy).toHaveBeenCalledTimes(1);
    });

    it('creates a clone container and hides body children during print', () => {
      document.body.innerHTML =
        '<div id="app"><div data-testid="item-details-body"><span>detail</span></div></div>';

      let containerExists = false;
      let appHidden = false;
      jest.spyOn(window, 'print').mockImplementation(() => {
        const container = document.querySelector(
          `[${PrintAction.PRINT_ATTR}="true"]`
        );
        containerExists = !!container;
        appHidden = document
          .getElementById('app')
          .hasAttribute(PrintAction.HIDDEN_ATTR);
      });

      PrintAction.execute();

      expect(containerExists).toBe(true);
      expect(appHidden).toBe(true);
      // After print, container and hidden attrs should be cleaned up
      expect(
        document.querySelector(`[${PrintAction.PRINT_ATTR}="true"]`)
      ).toBeNull();
      expect(
        document.getElementById('app').hasAttribute(PrintAction.HIDDEN_ATTR)
      ).toBe(false);
    });

    it('cleans up even if window.print throws', () => {
      document.body.innerHTML =
        '<div id="app"><div data-testid="item-details-body"><span>ok</span></div></div>';
      jest.spyOn(window, 'print').mockImplementation(() => {
        throw new Error('print failed');
      });

      expect(() => PrintAction.execute()).toThrow('print failed');

      expect(
        document.querySelector(`[${PrintAction.PRINT_ATTR}="true"]`)
      ).toBeNull();
      expect(
        document.getElementById('app').hasAttribute(PrintAction.HIDDEN_ATTR)
      ).toBe(false);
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
