const http = require('http');
const fs = require('fs');
const path = require('path');

const PRICES = { 'iPhone 13': 30000, 'Samsung S22': 25000, 'OnePlus 11': 22000 };
const TOKEN = 'demo-token';
const orders = new Map();
let nextId = 1;

function quote({ model, screenCracked, batteryWeak, hasCharger }) {
  const base = PRICES[model];
  if (!base) return null;
  let price = base;
  if (screenCracked) price -= base * 0.3;
  if (batteryWeak) price -= base * 0.15;
  if (!hasCharger) price -= 300;
  return Math.round(price);
}

function validate({ phone, pincode, date }) {
  if (!/^[6-9]\d{9}$/.test(phone || '')) return 'Enter a valid 10-digit mobile number';
  if (!/^\d{6}$/.test(pincode || '')) return 'Enter a valid 6-digit pincode';
  if (!date || date < new Date().toISOString().slice(0, 10)) return 'Choose today or a future date';
  return null;
}

const server = http.createServer((req, res) => {
  const send = (code, data, type = 'application/json') => {
    res.writeHead(code, { 'Content-Type': type });
    res.end(type === 'application/json' ? JSON.stringify(data) : data);
  };
  if (req.method === 'GET' && req.url === '/') {
    return send(200, fs.readFileSync(path.join(__dirname, 'index.html')), 'text/html; charset=utf-8');
  }
  let raw = '';
  req.on('data', (c) => (raw += c));
  req.on('end', () => {
    let body = {};
    try { body = JSON.parse(raw || '{}') || {}; } catch { return send(400, { error: 'Invalid JSON' }); }

    if (req.method === 'POST' && req.url === '/api/login') {
      return body.username === 'demo' && body.password === 'demo123'
        ? send(200, { token: TOKEN })
        : send(401, { error: 'Wrong username or password' });
    }
    if (req.headers.authorization !== `Bearer ${TOKEN}`) return send(401, { error: 'Unauthorized' });

    if (req.method === 'POST' && req.url === '/api/quote') {
      const price = quote(body);
      return price === null ? send(400, { error: 'Unknown model' }) : send(200, { price });
    }
    if (req.method === 'POST' && req.url === '/api/orders') {
      const price = quote(body);
      const error = price === null ? 'Unknown model' : validate(body);
      if (error) return send(400, { error });
      const order = { id: nextId++, model: body.model, price, status: 'booked' };
      orders.set(order.id, order);
      return send(201, order);
    }
    const match = req.url.match(/^\/api\/orders\/(\d+)$/);
    const order = match && orders.get(Number(match[1]));
    if (order && req.method === 'GET') return send(200, order);
    if (order && req.method === 'DELETE') {
      order.status = 'cancelled';
      return send(200, order);
    }
    send(404, { error: 'Not found' });
  });
});

if (require.main === module) {
  server.listen(3000, () => console.log('App running on http://localhost:3000'));
}
module.exports = server;
