/**
 * Checks whether any password fields are still concealed.
 * Returns true when all passwords are revealed (or no password fields exist).
 */
const PasswordCheck = (() => {
  function allRevealed(root = document) {
    const hidden = Selectors.findConcealedPasswords(root);
    return hidden.length === 0;
  }

  function showWarning() {
    const existing = document.getElementById('onepassprint-warning');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'onepassprint-warning';
    overlay.setAttribute('role', 'alertdialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.style.cssText = [
      'position:fixed', 'inset:0', 'z-index:2147483647',
      'display:flex', 'align-items:center', 'justify-content:center',
      'background:rgba(0,0,0,0.5)',
    ].join(';');

    const dialog = document.createElement('div');
    dialog.style.cssText = [
      'background:#fff', 'border-radius:12px', 'padding:24px 32px',
      'max-width:400px', 'text-align:center', 'font-family:system-ui,sans-serif',
      'box-shadow:0 4px 24px rgba(0,0,0,0.2)',
    ].join(';');

    const title = document.createElement('h2');
    title.textContent = I18n.t('passwordWarningTitle');
    title.style.cssText = 'margin:0 0 8px;font-size:18px;color:#1a1a1a';

    const body = document.createElement('p');
    body.textContent = I18n.t('passwordWarningBody');
    body.style.cssText = 'margin:0 0 16px;font-size:14px;color:#555';

    const btn = document.createElement('button');
    btn.textContent = I18n.t('ok');
    btn.style.cssText = [
      'padding:8px 24px', 'border:none', 'border-radius:8px',
      'background:#0572ec', 'color:#fff', 'font-size:14px',
      'cursor:pointer',
    ].join(';');
    const dismiss = () => overlay.remove();
    btn.addEventListener('click', dismiss);
    overlay.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') dismiss();
    });

    dialog.append(title, body, btn);
    overlay.appendChild(dialog);
    document.body.appendChild(overlay);
    btn.focus();
  }

  return { allRevealed, showWarning };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = PasswordCheck;
}
