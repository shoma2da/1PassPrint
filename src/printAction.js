/**
 * Performs the actual print operation.
 * Clones the detail panel into a body-level container so print.css
 * can cleanly hide everything else and avoid multi-page repetition.
 */
const PrintAction = (() => {
  const PRINT_ATTR = 'data-onepassprint-target';
  const HIDDEN_ATTR = 'data-onepassprint-hidden';

  function execute() {
    const detail = Selectors.findDetailPanel();
    if (!detail) {
      showError(I18n.t('errorDetailNotFound'));
      return;
    }

    if (!PasswordCheck.allRevealed(detail)) {
      PasswordCheck.showWarning();
      return;
    }

    // Clone detail content into a body-level container
    const container = document.createElement('div');
    container.setAttribute(PRINT_ATTR, 'true');
    container.innerHTML = detail.innerHTML;

    // Hide all existing body children
    const bodyChildren = Array.from(document.body.children);
    bodyChildren.forEach((ch) => ch.setAttribute(HIDDEN_ATTR, ''));

    document.body.appendChild(container);

    try {
      window.print();
    } finally {
      container.remove();
      bodyChildren.forEach((ch) => ch.removeAttribute(HIDDEN_ATTR));
    }
  }

  function showError(message) {
    const existing = document.getElementById('onepassprint-error');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'onepassprint-error';
    toast.setAttribute('role', 'alert');
    toast.textContent = message;
    toast.style.cssText = [
      'position:fixed', 'top:16px', 'right:16px', 'z-index:2147483647',
      'background:#d32f2f', 'color:#fff', 'padding:12px 20px',
      'border-radius:8px', 'font-size:14px', 'font-family:system-ui,sans-serif',
      'box-shadow:0 2px 12px rgba(0,0,0,0.2)',
    ].join(';');

    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 5000);
  }

  return { execute, showError, PRINT_ATTR, HIDDEN_ATTR };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = PrintAction;
}
