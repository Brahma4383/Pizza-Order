const options = require('../data/options.json');
const repositories = require('../repositories');
const AppError = require('../utils/AppError');
const { round2 } = require('../utils/money');

const MAX_ITEMS = 20;
const MAX_QUANTITY = 20;

function findSize(slug) {
  return options.sizes.find((size) => size.slug === slug);
}

function findCrust(slug) {
  return options.crusts.find((crust) => crust.slug === slug);
}

// Never trust a price sent by the browser. We only read slug/size/crust/quantity
// from the request and look everything else up again.
async function priceCart(rawItems) {
  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    throw new AppError('Your cart is empty.', 400);
  }
  if (rawItems.length > MAX_ITEMS) {
    throw new AppError(`A single order can hold at most ${MAX_ITEMS} lines.`, 400);
  }

  const ingredientSlugs = [
    ...new Set(rawItems.flatMap((item) => (Array.isArray(item.toppings) ? item.toppings : []))),
  ];
  const ingredients = ingredientSlugs.length
    ? await repositories.findIngredientsBySlugs(ingredientSlugs)
    : [];
  const ingredientBySlug = new Map(ingredients.map((item) => [item.slug, item]));

  const items = [];

  for (const [index, raw] of rawItems.entries()) {
    const line = index + 1;
    const quantity = Number(raw.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
      throw new AppError(`Line ${line}: quantity must be a whole number between 1 and ${MAX_QUANTITY}.`, 400);
    }

    const size = findSize(raw.size || 'regular');
    if (!size) {
      throw new AppError(`Line ${line}: "${raw.size}" is not a size we make.`, 400);
    }

    const crust = findCrust(raw.crust || 'hand-tossed');
    if (!crust) {
      throw new AppError(`Line ${line}: "${raw.crust}" is not a crust we make.`, 400);
    }

    const toppingSlugs = Array.isArray(raw.toppings) ? [...new Set(raw.toppings)] : [];
    const toppings = toppingSlugs.map((slug) => {
      const ingredient = ingredientBySlug.get(slug);
      if (!ingredient) {
        throw new AppError(`Line ${line}: "${slug}" is not on our ingredient list.`, 400);
      }
      return { slug: ingredient.slug, name: ingredient.name, price: ingredient.price };
    });

    let basePrice;
    let name;
    let image;
    let category;
    let slug;

    if (raw.kind === 'menu') {
      const pizza = await repositories.findPizzaBySlug(raw.slug);
      if (!pizza) {
        throw new AppError(`Line ${line}: that pizza is no longer on the menu.`, 404);
      }
      basePrice = round2(pizza.price * size.multiplier);
      name = pizza.name;
      image = pizza.image;
      category = pizza.category;
      slug = pizza.slug;
    } else if (raw.kind === 'custom') {
      if (toppings.length === 0) {
        throw new AppError(`Line ${line}: a custom pizza needs at least one ingredient.`, 400);
      }
      basePrice = round2(options.basePrice * size.multiplier + crust.price);
      name = 'Your Custom Pizza';
      image = '/art/pizzas/custom-pizza.svg';
      category = toppings.some((topping) => ingredientBySlug.get(topping.slug).category === 'nonveg')
        ? 'nonveg'
        : 'veg';
      slug = 'custom-pizza';
    } else {
      throw new AppError(`Line ${line}: unknown item type "${raw.kind}".`, 400);
    }

    const toppingsPrice = round2(toppings.reduce((sum, topping) => sum + topping.price, 0));
    const unitPrice = round2(basePrice + toppingsPrice);

    items.push({
      kind: raw.kind,
      slug,
      name,
      image,
      category,
      size: size.slug,
      crust: crust.slug,
      basePrice,
      toppings,
      toppingsPrice,
      unitPrice,
      quantity,
      lineTotal: round2(unitPrice * quantity),
    });
  }

  const pizzaTotal = round2(items.reduce((sum, item) => sum + item.basePrice * item.quantity, 0));
  const toppingsTotal = round2(items.reduce((sum, item) => sum + item.toppingsPrice * item.quantity, 0));
  const subtotal = round2(pizzaTotal + toppingsTotal);
  const deliveryFee = subtotal >= options.charges.freeDeliveryAbove ? 0 : options.charges.deliveryFee;
  const tax = round2((subtotal * options.charges.taxRatePercent) / 100);
  const total = round2(subtotal + deliveryFee + tax);

  return {
    items,
    amounts: { pizzaTotal, toppingsTotal, subtotal, deliveryFee, tax, total },
  };
}

module.exports = { priceCart, MAX_ITEMS, MAX_QUANTITY };
