const { test, expect, data } = require('../../fixtures/test');

for (const q of data.quotes) {
  test(`price for ${q.name}`, async ({ tradePage }) => {
    await tradePage.getQuote(q);
    await expect(tradePage.price).toHaveText(`₹${q.price}`);
  });
}

for (const bad of data.invalidPickups) {
  test(`booking rejects invalid ${bad.field}`, async ({ tradePage }) => {
    await tradePage.getQuote(data.quotes[0]);
    await tradePage.bookPickup({ ...data.pickup, [bad.field]: bad.value });
    await expect(tradePage.message).toHaveText(bad.error);
  });
}
