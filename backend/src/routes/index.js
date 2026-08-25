const express = require('express');
const pizzaRoutes = require('./pizzaRoutes');
const ingredientRoutes = require('./ingredientRoutes');
const orderRoutes = require('./orderRoutes');
const { getOptions } = require('../controllers/ingredientController');
const { quoteCart } = require('../controllers/cartController');
const { getDatabaseState } = require('../config/db');

const router = express.Router();

router.get('/health', (req, res) => {
  res.json({ success: true, status: 'ok', store: getDatabaseState().mode });
});

router.get('/options', getOptions);
router.post('/cart/quote', quoteCart);
router.use('/pizzas', pizzaRoutes);
router.use('/ingredients', ingredientRoutes);
router.use('/orders', orderRoutes);

module.exports = router;
