require('./setup');

describe('PasswordCheck', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  describe('allRevealed', () => {
    it('returns true when no password fields exist', () => {
      document.body.innerHTML = '<div>no passwords</div>';
      expect(PasswordCheck.allRevealed()).toBe(true);
    });

    it('returns false when concealed passwords exist', () => {
      document.body.innerHTML =
        '<div><span>\u2022\u2022\u2022\u2022\u2022</span></div>';
      expect(PasswordCheck.allRevealed()).toBe(false);
    });

    it('returns true when passwords are revealed', () => {
      document.body.innerHTML =
        '<div><span>actualPassword123</span></div>';
      expect(PasswordCheck.allRevealed()).toBe(true);
    });

    it('scopes check to provided root element', () => {
      document.body.innerHTML = `
        <div id="panel">
          <span>\u2022\u2022\u2022\u2022\u2022\u2022</span>
        </div>
        <div id="other"><span>safe</span></div>`;
      const panel = document.getElementById('panel');
      const other = document.getElementById('other');
      expect(PasswordCheck.allRevealed(panel)).toBe(false);
      expect(PasswordCheck.allRevealed(other)).toBe(true);
    });
  });

  describe('showWarning', () => {
    it('creates warning dialog', () => {
      document.documentElement.lang = 'ja';
      PasswordCheck.showWarning();
      const warning = document.getElementById('onepassprint-warning');
      expect(warning).not.toBeNull();
      expect(warning.getAttribute('role')).toBe('alertdialog');
    });

    it('removes warning on OK click', () => {
      PasswordCheck.showWarning();
      const btn = document
        .getElementById('onepassprint-warning')
        .querySelector('button');
      btn.click();
      expect(document.getElementById('onepassprint-warning')).toBeNull();
    });

    it('replaces existing warning', () => {
      PasswordCheck.showWarning();
      PasswordCheck.showWarning();
      const warnings = document.querySelectorAll('#onepassprint-warning');
      expect(warnings).toHaveLength(1);
    });
  });
});
