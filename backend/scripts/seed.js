require('dotenv').config();

const mongoose = require('mongoose');
const Pizza = require('../src/models/Pizza');
const Ingredient = require('../src/models/Ingredient');
const pizzas = require('../src/data/pizzas.json');
const ingredients = require('../src/data/ingredients.json');

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('[seed] MONGODB_URI is empty. Set it in backend/.env before seeding.');
    process.exit(1);
  }

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  console.log(`[seed] Connected to ${mongoose.connection.name}.`);

  await Pizza.deleteMany({});
  await Ingredient.deleteMany({});
  await Pizza.insertMany(pizzas);
  await Ingredient.insertMany(ingredients);

  console.log(`[seed] Inserted ${pizzas.length} pizzas and ${ingredients.length} ingredients.`);
  await mongoose.disconnect();
}

seed().catch(async (error) => {
  console.error('[seed] Failed:', error.message);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
