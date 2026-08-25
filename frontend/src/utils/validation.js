const PHONE_PATTERN = /^[6-9]\d{9}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const PINCODE_PATTERN = /^[1-9][0-9]{5}$/;

export const PAYMENT_METHODS = [
  { value: 'cod', label: 'Cash on delivery', hint: 'Pay the rider when the box arrives.' },
  { value: 'upi', label: 'UPI', hint: 'Approve the request in your UPI app.' },
  { value: 'card', label: 'Card', hint: 'Visa, Mastercard and RuPay accepted.' },
];

// keep these in sync with backend/src/services/validateOrder.js
export const checkoutRules = {
  name: (value) => {
    const trimmed = value.trim();
    if (!trimmed) return 'Please tell us your name.';
    if (trimmed.length < 3 || trimmed.length > 60) return 'Enter your full name (3-60 characters).';
    return '';
  },
  phone: (value) => {
    const trimmed = value.replace(/[\s-]/g, '');
    if (!trimmed) return 'We need a number for delivery updates.';
    if (!PHONE_PATTERN.test(trimmed)) return 'Enter a valid 10-digit mobile number.';
    return '';
  },
  email: (value) => {
    const trimmed = value.trim();
    if (!trimmed) return 'We send the bill to your email.';
    if (!EMAIL_PATTERN.test(trimmed)) return 'Enter a valid email address.';
    return '';
  },
  address: (value) => {
    const trimmed = value.trim();
    if (!trimmed) return 'Where should we deliver?';
    if (trimmed.length < 10 || trimmed.length > 200) return 'Enter a delivery address (10-200 characters).';
    return '';
  },
  city: (value) => {
    const trimmed = value.trim();
    if (!trimmed) return 'Enter your city.';
    if (trimmed.length < 2 || trimmed.length > 40) return 'Enter your city.';
    return '';
  },
  pincode: (value) => {
    const trimmed = value.trim();
    if (!trimmed) return 'Enter your pincode.';
    if (!PINCODE_PATTERN.test(trimmed)) return 'Enter a valid 6-digit pincode.';
    return '';
  },
  notes: (value) => (value.trim().length > 200 ? 'Keep delivery notes under 200 characters.' : ''),
  paymentMethod: (value) =>
    PAYMENT_METHODS.some((method) => method.value === value) ? '' : 'Choose how you would like to pay.',
};

export function validateCheckoutForm(values) {
  const errors = {};
  for (const [field, rule] of Object.entries(checkoutRules)) {
    const message = rule(values[field] ?? '');
    if (message) {
      errors[field] = message;
    }
  }
  return errors;
}
