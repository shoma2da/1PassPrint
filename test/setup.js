/**
 * Test setup: loads modules in dependency order and exposes them as globals.
 */
const path = require('path');

const MODULE_ORDER = [
  'selectors',
  'i18n',
  'passwordCheck',
  'printAction',
  'menuInjector',
  'observer',
];

const MODULE_NAMES = {
  selectors: 'Selectors',
  i18n: 'I18n',
  passwordCheck: 'PasswordCheck',
  printAction: 'PrintAction',
  menuInjector: 'MenuInjector',
  observer: 'Observer',
};

for (const mod of MODULE_ORDER) {
  const exported = require(path.join(__dirname, '..', 'src', `${mod}.js`));
  global[MODULE_NAMES[mod]] = exported;
}
