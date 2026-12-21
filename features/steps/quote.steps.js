const { Given, When, Then, Before, After, BeforeAll, AfterAll } = require('@cucumber/cucumber');
const { chromium, expect } = require('@playwright/test');
const server = require('../../app/server');
const { LoginPage } = require('../../pages/LoginPage');
const { TradePage } = require('../../pages/TradePage');
const data = require('../../test-data/data.json');

let browser;
BeforeAll(async () => {
  await new Promise((done) => server.listen(3001, done));
  browser = await chromium.launch();
});
AfterAll(async () => {
  await browser.close();
  server.close();
});
Before(async function () {
  this.page = await browser.newPage({ baseURL: 'http://localhost:3001' });
});
After(async function () {
  await this.page.close();
});

Given('I am logged in', async function () {
  await new LoginPage(this.page).login(data.user.username, data.user.password);
});
When('I request a quote for {string}', async function (name) {
  this.trade = new TradePage(this.page);
  await this.trade.getQuote(data.quotes.find((q) => q.name === name));
});
Then('the price shown is {string}', async function (price) {
  await expect(this.trade.price).toHaveText(price);
});
