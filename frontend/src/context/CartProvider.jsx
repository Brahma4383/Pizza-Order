import { useCallback, useEffect, useMemo, useReducer } from 'react';

import { CartContext } from './CartContext.js';
import { cartReducer, readStoredCart, STORAGE_KEY } from './cartReducer.js';

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, readStoredCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // private mode / full quota, not worth breaking checkout over
    }
  }, [state]);

  const addItem = useCallback((item) => {
    dispatch({ type: 'add', payload: { quantity: 1, toppings: [], ...item } });
  }, []);

  const setQuantity = useCallback((id, quantity) => {
    dispatch({ type: 'setQuantity', payload: { id, quantity } });
  }, []);

  const removeItem = useCallback((id) => {
    dispatch({ type: 'remove', payload: { id } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'clear' });
  }, []);

  const value = useMemo(() => {
    const itemCount = state.items.reduce((sum, line) => sum + line.quantity, 0);
    const pizzaTotal = state.items.reduce((sum, line) => sum + line.basePrice * line.quantity, 0);
    const toppingsTotal = state.items.reduce(
      (sum, line) =>
        sum + line.toppings.reduce((inner, topping) => inner + topping.price, 0) * line.quantity,
      0
    );

    return {
      items: state.items,
      itemCount,
      pizzaTotal,
      toppingsTotal,
      subtotal: pizzaTotal + toppingsTotal,
      // what we send to /cart/quote and /orders
      orderPayload: state.items.map((line) => ({
        kind: line.kind,
        slug: line.slug,
        size: line.size,
        crust: line.crust,
        toppings: line.toppings.map((topping) => topping.slug),
        quantity: line.quantity,
      })),
      addItem,
      setQuantity,
      removeItem,
      clearCart,
    };
  }, [state.items, addItem, setQuantity, removeItem, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
