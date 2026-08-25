const mongoose = require('mongoose');

const pizzaSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true, enum: ['veg', 'nonveg'] },
    image: { type: String, required: true },
    base: { type: String, default: 'Hand Tossed' },
    ingredients: { type: [String], default: [] },
    toppings: { type: [String], default: [] },
    popular: { type: Boolean, default: false },
  },
  { timestamps: true, versionKey: false }
);

module.exports = mongoose.model('Pizza', pizzaSchema);
