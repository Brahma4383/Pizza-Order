const repositories = require('../repositories');
const AppError = require('../utils/AppError');

const CATEGORIES = ['veg', 'nonveg'];

async function getPizzas(req, res) {
  const { category, search } = req.query;
  if (category && !CATEGORIES.includes(category)) {
    throw new AppError('Category must be either "veg" or "nonveg".', 400);
  }
  const pizzas = await repositories.listPizzas({ category, search });
  res.json({ success: true, count: pizzas.length, data: pizzas });
}

async function getPizzaBySlug(req, res) {
  const pizza = await repositories.findPizzaBySlug(req.params.slug);
  if (!pizza) {
    throw new AppError('That pizza is not on the menu.', 404);
  }
  res.json({ success: true, data: pizza });
}

module.exports = { getPizzas, getPizzaBySlug };
