const express = require('express');
const { getPizzas, getPizzaBySlug } = require('../controllers/pizzaController');

const router = express.Router();

router.get('/', getPizzas);
router.get('/:slug', getPizzaBySlug);

module.exports = router;
