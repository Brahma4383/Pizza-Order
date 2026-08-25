export const STORAGE_KEY = 'pizzeria.cart.v1';
export const MAX_QUANTITY = 20;

// same pizza + size + crust + same toppings = same line, so quantity goes up
// instead of adding a second row
export function buildLineId(item) {
  const toppings = item.toppings.map((topping) => topping.slug).sort().join('+');
  return [item.kind, item.slug, item.size, item.crust, toppings].join('|');
}

export function cartReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const item = action.payload;
      const id = buildLineId(item);
      const existing = state.items.find((line) => line.id === id);

      if (existing) {
        return {
          items: state.items.map((line) =>
            line.id === id
              ? { ...line, quantity: Math.min(MAX_QUANTITY, line.quantity + item.quantity) }
              : line
          ),
        };
      }

      return { items: [...state.items, { ...item, id }] };
    }

    case 'setQuantity': {
      const quantity = Math.max(1, Math.min(MAX_QUANTITY, action.payload.quantity));
      return {
        items: state.items.map((line) =>
          line.id === action.payload.id ? { ...line, quantity } : line
        ),
      };
    }

    case 'remove':
      return { items: state.items.filter((line) => line.id !== action.payload.id) };

    case 'clear':
      return { items: [] };

    default:
      throw new Error(`Unknown cart action "${action.type}".`);
  }
}

// localStorage can hold anything, so throw away lines that look wrong
export function readStoredCart() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { items: [] };
    }
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.items)) {
      return { items: [] };
    }
    const items = parsed.items.filter(
      (line) =>
        line &&
        typeof line.id === 'string' &&
        typeof line.name === 'string' &&
        Number.isFinite(line.unitPrice) &&
        Number.isInteger(line.quantity) &&
        Array.isArray(line.toppings)
    );
    return { items };
  } catch {
    return { items: [] };
  }
}
