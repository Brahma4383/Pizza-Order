const Pizza = require('../models/Pizza');
const Ingredient = require('../models/Ingredient');
const Order = require('../models/Order');

const REGEX_SPECIALS = /[.*+?^${}()|[\]\\]/g;

function escapeRegex(value) {
  return String(value).replace(REGEX_SPECIALS, '\\$&');
}

async function listPizzas(filter = {}) {
  const query = {};
  if (filter.category) {
    query.category = filter.category;
  }
  if (filter.search) {
    const needle = new RegExp(escapeRegex(filter.search), 'i');
    query.$or = [{ name: needle }, { description: needle }, { toppings: needle }];
  }
  return Pizza.find(query).sort({ price: 1 }).lean();
}

async function findPizzaBySlug(slug) {
  return Pizza.findOne({ slug }).lean();
}

async function listIngredients() {
  return Ingredient.find().lean();
}

async function findIngredientsBySlugs(slugs) {
  return Ingredient.find({ slug: { $in: slugs } }).lean();
}

async function createOrder(payload) {
  const order = await Order.create(payload);
  return order.toObject();
}

async function findOrderByNumber(orderNumber) {
  return Order.findOne({ orderNumber }).lean();
}

async function listOrders() {
  return Order.find().sort({ createdAt: -1 }).lean();
}

module.exports = {
  listPizzas,
  findPizzaBySlug,
  listIngredients,
  findIngredientsBySlugs,
  createOrder,
  findOrderByNumber,
  listOrders,
};
