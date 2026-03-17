/**
 * Injects a "Print" menu item into the 1Password overflow menu.
 */
const MenuInjector = (() => {
  const MENU_ITEM_ID = 'onepassprint-menu-item';
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function inject(menu) {
    if (!menu) return false;
    if (menu.querySelector(`#${MENU_ITEM_ID}`)) return false;

    const existingItems = Selectors.findMenuItems(menu);
    if (existingItems.length === 0) return false;

    const reference = existingItems[existingItems.length - 1];
    const printItem = buildMenuItem(reference);

    printItem.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      closePopoverNaturally();
      // Delay to allow the popover to close before triggering print
      requestAnimationFrame(() => PrintAction.execute());
    });

    reference.parentNode.insertBefore(printItem, reference.nextSibling);
    return true;
  }

  function buildMenuItem(reference) {
    const el = reference.cloneNode(true);
    el.id = MENU_ITEM_ID;
    // Remove all data-* attrs to avoid framework conflicts
    for (const attr of [...el.attributes]) {
      if (attr.name.startsWith('data-')) el.removeAttribute(attr.name);
    }
    el.setAttribute('role', 'menuitem');

    const textNode = findTextNode(el);
    if (textNode) {
      textNode.textContent = I18n.t('print');
    } else {
      el.textContent = I18n.t('print');
    }

    const svgIcon = el.querySelector('svg');
    if (svgIcon) replaceSvgWithPrintIcon(svgIcon);
    addHoverEffect(el);
    return el;
  }

  function addHoverEffect(el) {
    const hoverBg = getComputedStyle(document.documentElement)
      .getPropertyValue('--knox-background-brand').trim() || '#0570eb';
    el.style.cursor = 'default';
    const targets = [el, ...el.querySelectorAll('*')];
    el.addEventListener('mouseenter', () => {
      el.style.backgroundColor = hoverBg;
      targets.forEach((t) => { t.style.color = '#fff'; });
    });
    el.addEventListener('mouseleave', () => {
      el.style.backgroundColor = '';
      targets.forEach((t) => { t.style.color = ''; });
    });
  }

  function closePopoverNaturally() {
    document.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })
    );
  }

  function findTextNode(el) {
    const walker = document.createTreeWalker(
      el, NodeFilter.SHOW_TEXT, null
    );
    let node;
    while ((node = walker.nextNode())) {
      if (node.textContent.trim().length > 0) return node;
    }
    return null;
  }

  function svgEl(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    return el;
  }

  function replaceSvgWithPrintIcon(svg) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    svg.setAttribute('viewBox', '0 0 24 24');
    const s = {
      fill: 'none', stroke: 'currentColor', 'stroke-width': '2',
      'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    };
    svg.appendChild(svgEl('path', { d: 'M6 9V2h12v7', ...s }));
    svg.appendChild(svgEl('path', {
      d: 'M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2',
      ...s,
    }));
    svg.appendChild(svgEl('rect', {
      x: '6', y: '14', width: '12', height: '8', rx: '1',
      fill: 'none', stroke: 'currentColor', 'stroke-width': '2',
    }));
  }

  return { inject, MENU_ITEM_ID };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = MenuInjector;
}
