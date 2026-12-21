const { test, expect, data } = require('../../fixtures/test');

test('create, read and cancel an order', async ({ request, token }) => {
  const headers = { Authorization: `Bearer ${token}` };
  const created = await request.post('/api/orders', { headers, data: { ...data.quotes[0], ...data.pickup } });
  expect(created.status()).toBe(201);
  const { id, price } = await created.json();
  expect(price).toBe(30000);

  const read = await request.get(`/api/orders/${id}`, { headers });
  expect((await read.json()).status).toBe('booked');

  const cancelled = await request.delete(`/api/orders/${id}`, { headers });
  expect((await cancelled.json()).status).toBe('cancelled');
});

test('request without token is rejected', async ({ request }) => {
  const res = await request.post('/api/quote', { data: data.quotes[0] });
  expect(res.status()).toBe(401);
});

test('unknown model is rejected', async ({ request, token }) => {
  const res = await request.post('/api/quote', {
    headers: { Authorization: `Bearer ${token}` },
    data: { model: 'Nokia 3310' },
  });
  expect(res.status()).toBe(400);
});
