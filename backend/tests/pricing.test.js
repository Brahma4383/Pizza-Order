const test = require('node:test');
const assert = require('node:assert/strict');

const { priceCart } = require('../src/services/pricing');
const { validateCheckout } = require('../src/services/validateOrder');

test('prices a menu pizza with quantity', async () => {
  const { items, amounts } = await priceCart([
    { kind: 'menu', slug: 'paneer-tikka-twist', quantity: 2 },
  ]);

  assert.equal(items[0].unitPrice, 290);
  assert.equal(items[0].lineTotal, 580);
  assert.equal(amounts.pizzaTotal, 580);
  assert.equal(amounts.toppingsTotal, 0);
  assert.equal(amounts.deliveryFee, 0, 'free delivery above 500');
  assert.equal(amounts.tax, 29);
  assert.equal(amounts.total, 609);
});

test('adds a delivery fee below the free-delivery threshold', async () => {
  const { amounts } = await priceCart([
    { kind: 'menu', slug: 'margherita-classic', quantity: 1 },
  ]);

  assert.equal(amounts.subtotal, 199);
  assert.equal(amounts.deliveryFee, 40);
  assert.equal(amounts.tax, 9.95);
  assert.equal(amounts.total, 248.95);
});

test('prices a custom pizza from base, size, crust and toppings', async () => {
  const { items } = await priceCart([
    {
      kind: 'custom',
      size: 'medium',
      crust: 'cheese-burst',
      toppings: ['chicken', 'tomato'],
      quantity: 1,
    },
  ]);

  // base 149 * 1.5 + crust 90 = 313.5, toppings 60 + 20 = 80
  assert.equal(items[0].basePrice, 313.5);
  assert.equal(items[0].toppingsPrice, 80);
  assert.equal(items[0].unitPrice, 393.5);
  assert.equal(items[0].category, 'nonveg', 'chicken makes the pizza non-veg');
});

test('ignores prices sent by the client', async () => {
  const { items } = await priceCart([
    { kind: 'menu', slug: 'margherita-classic', quantity: 1, unitPrice: 1, lineTotal: 1 },
  ]);

  assert.equal(items[0].unitPrice, 199);
});

test('rejects duplicate toppings, unknown slugs and bad quantities', async () => {
  const { items } = await priceCart([
    { kind: 'custom', toppings: ['tomato', 'tomato'], quantity: 1 },
  ]);
  assert.equal(items[0].toppings.length, 1, 'duplicate toppings collapse');

  await assert.rejects(
    () => priceCart([{ kind: 'custom', toppings: ['unicorn'], quantity: 1 }]),
    /not on our ingredient list/
  );
  await assert.rejects(
    () => priceCart([{ kind: 'menu', slug: 'margherita-classic', quantity: 0 }]),
    /quantity must be/
  );
  await assert.rejects(() => priceCart([]), /cart is empty/);
});

test('checkout validation reports every bad field at once', () => {
  assert.throws(
    () =>
      validateCheckout({
        customer: { name: 'A', phone: '123', email: 'nope', address: 'x', city: '', pincode: '0' },
        paymentMethod: 'barter',
      }),
    (error) => {
      assert.equal(error.statusCode, 422);
      assert.deepEqual(Object.keys(error.details).sort(), [
        'address',
        'city',
        'email',
        'name',
        'paymentMethod',
        'phone',
        'pincode',
      ]);
      return true;
    }
  );
});
