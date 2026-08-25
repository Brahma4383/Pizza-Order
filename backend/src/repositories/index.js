const { getDatabaseState } = require('../config/db');
const mongoRepository = require('./mongoRepository');
const memoryRepository = require('./memoryRepository');

// both repos have the same functions, so we just pick one at call time
function repo() {
  return getDatabaseState().connected ? mongoRepository : memoryRepository;
}

module.exports = {
  listPizzas: (filter) => repo().listPizzas(filter),
  findPizzaBySlug: (slug) => repo().findPizzaBySlug(slug),
  listIngredients: () => repo().listIngredients(),
  findIngredientsBySlugs: (slugs) => repo().findIngredientsBySlugs(slugs),
  createOrder: (payload) => repo().createOrder(payload),
  findOrderByNumber: (orderNumber) => repo().findOrderByNumber(orderNumber),
  listOrders: () => repo().listOrders(),
};
