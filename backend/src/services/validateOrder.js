const AppError = require('../utils/AppError');

const PHONE_PATTERN = /^[6-9]\d{9}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const PINCODE_PATTERN = /^[1-9][0-9]{5}$/;
const PAYMENT_METHODS = ['cod', 'card', 'upi'];

function text(value) {
  return typeof value === 'string' ? value.trim() : '';
}

// same checks as the checkout form, since anyone can just POST straight to the API
function validateCheckout(body) {
  const errors = {};
  const customer = body && typeof body.customer === 'object' && body.customer !== null ? body.customer : {};

  const name = text(customer.name);
  if (name.length < 3 || name.length > 60) {
    errors.name = 'Enter your full name (3-60 characters).';
  }

  const phone = text(customer.phone).replace(/[\s-]/g, '');
  if (!PHONE_PATTERN.test(phone)) {
    errors.phone = 'Enter a valid 10-digit mobile number.';
  }

  const email = text(customer.email).toLowerCase();
  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address.';
  }

  const address = text(customer.address);
  if (address.length < 10 || address.length > 200) {
    errors.address = 'Enter a delivery address (10-200 characters).';
  }

  const city = text(customer.city);
  if (city.length < 2 || city.length > 40) {
    errors.city = 'Enter your city.';
  }

  const pincode = text(customer.pincode);
  if (!PINCODE_PATTERN.test(pincode)) {
    errors.pincode = 'Enter a valid 6-digit pincode.';
  }

  const notes = text(customer.notes);
  if (notes.length > 200) {
    errors.notes = 'Delivery notes cannot be longer than 200 characters.';
  }

  const paymentMethod = text(body && body.paymentMethod);
  if (!PAYMENT_METHODS.includes(paymentMethod)) {
    errors.paymentMethod = 'Choose how you would like to pay.';
  }

  if (Object.keys(errors).length > 0) {
    throw new AppError('Please correct the highlighted fields.', 422, errors);
  }

  return {
    customer: { name, phone, email, address, city, pincode, notes },
    paymentMethod,
  };
}

module.exports = { validateCheckout, PAYMENT_METHODS };
