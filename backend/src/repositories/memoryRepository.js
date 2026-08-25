const pizzas = require('../data/pizzas.json');
const ingredients = require('../data/ingredients.json');

// wiped whenever the server restarts
const orders = [];

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

async function listPizzas(filter = {}) {
  let result = clone(pizzas);
  if (filter.category) {
    result = result.filter((pizza) => pizza.category === filter.category);
  }
  if (filter.search) {
    const needle = filter.search.toLowerCase();
    result = result.filter(
      (pizza) =>
        pizza.name.toLowerCase().includes(needle) ||
        pizza.description.toLowerCase().includes(needle) ||
        pizza.toppings.some((topping) => topping.toLowerCase().includes(needle))
    );
  }
  return result;
}

async function findPizzaBySlug(slug) {
  const pizza = pizzas.find((item) => item.slug === slug);
  return pizza ? clone(pizza) : null;
}

async function listIngredients() {
  return clone(ingredients);
}

async function findIngredientsBySlugs(slugs) {
  const wanted = new Set(slugs);
  return clone(ingredients.filter((item) => wanted.has(item.slug)));
}

async function createOrder(payload) {
  const order = { ...clone(payload), createdAt: new Date().toISOString() };
  orders.unshift(order);
  return order;
}

async function findOrderByNumber(orderNumber) {
  const order = orders.find((item) => item.orderNumber === orderNumber);
  return order ? clone(order) : null;
}

async function listOrders() {
  return clone(orders);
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
