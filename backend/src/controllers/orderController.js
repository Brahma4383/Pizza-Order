const repositories = require('../repositories');
const { priceCart } = require('../services/pricing');
const { validateCheckout } = require('../services/validateOrder');
const AppError = require('../utils/AppError');

let counter = 0;

function buildOrderNumber() {
  counter = (counter + 1) % 1000;
  const stamp = Date.now().toString(36).toUpperCase().slice(-6);
  const suffix = String(counter).padStart(3, '0');
  return `PZ-${stamp}${suffix}`;
}

async function createOrder(req, res) {
  const { customer, paymentMethod } = validateCheckout(req.body);
  const { items, amounts } = await priceCart(req.body && req.body.items);

  const order = await repositories.createOrder({
    orderNumber: buildOrderNumber(),
    customer,
    paymentMethod,
    items,
    amounts,
    status: 'confirmed',
    etaMinutes: 45,
  });

  res.status(201).json({ success: true, data: order });
}

async function getOrders(req, res) {
  const orders = await repositories.listOrders();
  res.json({ success: true, count: orders.length, data: orders });
}

async function getOrder(req, res) {
  const order = await repositories.findOrderByNumber(req.params.orderNumber);
  if (!order) {
    throw new AppError('No order with that number.', 404);
  }
  res.json({ success: true, data: order });
}

module.exports = { createOrder, getOrders, getOrder };
