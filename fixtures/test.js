const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { TradePage } = require('../pages/TradePage');
const data = require('../test-data/data.json');

exports.test = base.test.extend({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  tradePage: async ({ page, loginPage }, use) => {
    await loginPage.login(data.user.username, data.user.password);
    await use(new TradePage(page));
  },
  token: async ({ request }, use) => {
    const res = await request.post('/api/login', { data: data.user });
    await use((await res.json()).token);
  },
});
exports.expect = base.expect;
exports.data = data;
