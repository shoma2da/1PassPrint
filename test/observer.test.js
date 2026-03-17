require('./setup');

describe('Observer', () => {
  afterEach(() => {
    Observer.stop();
    document.body.innerHTML = '';
  });

  describe('checkAndInject', () => {
    it('injects into a popover node', () => {
      const popover = document.createElement('div');
      popover.setAttribute('data-testid', 'popover');
      const item = document.createElement('button');
      item.setAttribute('role', 'menuitem');
      item.textContent = 'Test';
      popover.appendChild(item);
      document.body.appendChild(popover);

      Observer.checkAndInject(popover);

      expect(
        popover.querySelector(`#${MenuInjector.MENU_ITEM_ID}`)
      ).not.toBeNull();
    });

    it('injects into a child popover', () => {
      const wrapper = document.createElement('div');
      const popover = document.createElement('div');
      popover.setAttribute('data-testid', 'popover');
      const item = document.createElement('button');
      item.setAttribute('role', 'menuitem');
      item.textContent = 'Test';
      popover.appendChild(item);
      wrapper.appendChild(popover);
      document.body.appendChild(wrapper);

      Observer.checkAndInject(wrapper);

      expect(
        popover.querySelector(`#${MenuInjector.MENU_ITEM_ID}`)
      ).not.toBeNull();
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
