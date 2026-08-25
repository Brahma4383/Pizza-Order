require('dotenv').config();

const app = require('./src/app');
const { connectDatabase, getDatabaseState } = require('./src/config/db');
const repositories = require('./src/repositories');

const PORT = Number(process.env.PORT) || 5000;

// mongo can be connected but empty, and then the menu just shows up blank
async function warnIfMenuIsEmpty() {
  const pizzas = await repositories.listPizzas();
  if (pizzas.length === 0) {
    console.warn('No pizzas in the database. Run "npm run seed" first.');
  } else {
    console.log(`Menu loaded, ${pizzas.length} pizzas.`);
  }
}

async function start() {
  await connectDatabase(process.env.MONGODB_URI);
  const { mode } = getDatabaseState();

  if (mode === 'mongodb') {
    await warnIfMenuIsEmpty();
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Data store: ${mode}`);
    if (mode === 'memory') {
      console.log('Menu comes from src/data/*.json. Orders reset when the server stops.');
    }
  });
}

start().catch((error) => {
  console.error('Server failed to start:', error);
  process.exit(1);
});
