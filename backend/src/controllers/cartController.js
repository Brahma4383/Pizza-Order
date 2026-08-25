const { priceCart } = require('../services/pricing');

async function quoteCart(req, res) {
  const quote = await priceCart(req.body && req.body.items);
  res.json({ success: true, data: quote });
}

module.exports = { quoteCart };
