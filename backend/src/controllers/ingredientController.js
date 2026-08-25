const repositories = require('../repositories');
const options = require('../data/options.json');

async function getIngredients(req, res) {
  const ingredients = await repositories.listIngredients();
  res.json({ success: true, count: ingredients.length, data: ingredients });
}

async function getOptions(req, res) {
  res.json({ success: true, data: options });
}

module.exports = { getIngredients, getOptions };
