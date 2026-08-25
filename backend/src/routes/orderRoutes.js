const express = require('express');
const { createOrder, getOrders, getOrder } = require('../controllers/orderController');

const router = express.Router();

router.post('/', createOrder);
router.get('/', getOrders);
router.get('/:orderNumber', getOrder);

module.exports = router;
