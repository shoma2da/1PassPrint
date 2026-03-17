/**
 * Performs the actual print operation.
 * Marks the detail panel so print.css can isolate it.
 */
const PrintAction = (() => {
  const PRINT_ATTR = 'data-onepassprint-target';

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

    detail.setAttribute(PRINT_ATTR, 'true');
    try {
      window.print();
    } finally {
      detail.removeAttribute(PRINT_ATTR);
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

  return { execute, showError, PRINT_ATTR };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = PrintAction;
}
