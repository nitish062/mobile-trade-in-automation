const { test, expect, data } = require('../../fixtures/test');

test('valid user can log in', async ({ loginPage, page }) => {
  await loginPage.login(data.user.username, data.user.password);
  await expect(page.getByRole('button', { name: 'Get price' })).toBeVisible();
});

test('wrong password shows an error', async ({ loginPage }) => {
  await loginPage.login('demo', 'wrong');
  await expect(loginPage.message).toHaveText('Wrong username or password');
});
