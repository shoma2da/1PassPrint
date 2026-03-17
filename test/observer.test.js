require('./setup');

describe('Observer', () => {
  afterEach(() => {
    Observer.stop();
    document.body.innerHTML = '';
  });

  function addOverflowButton(expanded = true) {
    const btn = document.createElement('button');
    btn.setAttribute('data-testid', 'item-overflow-menu');
    btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    document.body.appendChild(btn);
  }

  describe('checkAndInject', () => {
    it('injects into a menu node when overflow is expanded', () => {
      addOverflowButton(true);
      const menu = document.createElement('ul');
      menu.setAttribute('role', 'menu');
      const item = document.createElement('li');
      item.setAttribute('role', 'menuitemcheckbox');
      item.textContent = 'Test';
      menu.appendChild(item);
      document.body.appendChild(menu);

      Observer.checkAndInject(menu);

      expect(
        menu.querySelector(`#${MenuInjector.MENU_ITEM_ID}`)
      ).not.toBeNull();
    });

    it('injects into a child menu', () => {
      addOverflowButton(true);
      const wrapper = document.createElement('div');
      const menu = document.createElement('ul');
      menu.setAttribute('role', 'menu');
      const item = document.createElement('li');
      item.setAttribute('role', 'menuitemcheckbox');
      item.textContent = 'Test';
      menu.appendChild(item);
      wrapper.appendChild(menu);
      document.body.appendChild(wrapper);

      Observer.checkAndInject(wrapper);

      expect(
        menu.querySelector(`#${MenuInjector.MENU_ITEM_ID}`)
      ).not.toBeNull();
    });

    it('does not inject when overflow is not expanded', () => {
      addOverflowButton(false);
      const menu = document.createElement('ul');
      menu.setAttribute('role', 'menu');
      const item = document.createElement('li');
      item.setAttribute('role', 'menuitemcheckbox');
      item.textContent = 'Test';
      menu.appendChild(item);
      document.body.appendChild(menu);

      Observer.checkAndInject(menu);

      expect(
        menu.querySelector(`#${MenuInjector.MENU_ITEM_ID}`)
      ).toBeNull();
    });

    it('does nothing for unrelated nodes', () => {
      const div = document.createElement('div');
      div.textContent = 'unrelated';
      document.body.appendChild(div);

      Observer.checkAndInject(div);

      expect(
        document.querySelector(`#${MenuInjector.MENU_ITEM_ID}`)
      ).toBeNull();
    });
  });
});
