const mongoose = require('mongoose');

const orderToppingSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const orderItemSchema = new mongoose.Schema(
  {
    kind: { type: String, required: true, enum: ['menu', 'custom'] },
    slug: { type: String, required: true },
    name: { type: String, required: true },
    image: { type: String, required: true },
    category: { type: String, required: true, enum: ['veg', 'nonveg'] },
    size: { type: String, default: 'regular' },
    crust: { type: String, default: 'hand-tossed' },
    basePrice: { type: Number, required: true, min: 0 },
    toppings: { type: [orderToppingSchema], default: [] },
    toppingsPrice: { type: Number, required: true, min: 0 },
    unitPrice: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 1, max: 20 },
    lineTotal: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true },
    customer: {
      name: { type: String, required: true, trim: true },
      phone: { type: String, required: true, trim: true },
      email: { type: String, required: true, trim: true, lowercase: true },
      address: { type: String, required: true, trim: true },
      city: { type: String, required: true, trim: true },
      pincode: { type: String, required: true, trim: true },
      notes: { type: String, default: '', trim: true },
    },
    paymentMethod: { type: String, required: true, enum: ['cod', 'card', 'upi'] },
    items: { type: [orderItemSchema], required: true },
    amounts: {
      pizzaTotal: { type: Number, required: true, min: 0 },
      toppingsTotal: { type: Number, required: true, min: 0 },
      subtotal: { type: Number, required: true, min: 0 },
      deliveryFee: { type: Number, required: true, min: 0 },
      tax: { type: Number, required: true, min: 0 },
      total: { type: Number, required: true, min: 0 },
    },
    status: { type: String, default: 'confirmed', enum: ['confirmed', 'baking', 'out-for-delivery', 'delivered'] },
    etaMinutes: { type: Number, default: 45 },
  },
  { timestamps: true, versionKey: false }
);

module.exports = mongoose.model('Order', orderSchema);
