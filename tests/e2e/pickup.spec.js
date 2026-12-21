const { test, expect, data } = require('../../fixtures/test');

// In demo mode, hold the screen so each result can be seen
const hold = async (page) => {
  if (process.env.npm_lifecycle_event === 'demo') await page.waitForTimeout(3000);
};

test('book in UI, verify by API, then cancel', async ({ page, tradePage, request, token }) => {
  await tradePage.getQuote(data.quotes[1]);
  await hold(page);
  await tradePage.bookPickup(data.pickup);
  await expect(tradePage.status).toContainText('is booked');
  await hold(page);

  const id = (await tradePage.status.textContent()).match(/#(\d+)/)[1];
  const res = await request.get(`/api/orders/${id}`, { headers: { Authorization: `Bearer ${token}` } });
  expect((await res.json()).price).toBe(data.quotes[1].price);

  await tradePage.cancelOrder();
  await expect(tradePage.status).toContainText('is cancelled');
  await hold(page);
});
