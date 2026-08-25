import { useNavigate } from 'react-router-dom';

import { BillSummary } from '../components/BillSummary.jsx';
import { DietBadge } from '../components/DietBadge.jsx';
import { EmptyState } from '../components/StateViews.jsx';
import { QuantityStepper } from '../components/QuantityStepper.jsx';
import { useCart } from '../hooks/useCart.js';
import { useCartQuote } from '../hooks/useCartQuote.js';
import { useToast } from '../hooks/useToast.js';
import { formatPrice } from '../utils/currency.js';
import '../styles/cart.css';

const SIZE_LABELS = { regular: 'Regular', medium: 'Medium', large: 'Large' };
const CRUST_LABELS = {
  'thin-crust': 'Thin Crust',
  'hand-tossed': 'Hand Tossed',
  'cheese-burst': 'Cheese Burst',
};

export function Cart() {
  const { items, orderPayload, setQuantity, removeItem, clearCart, subtotal } = useCart();
  const { quote, loading, error } = useCartQuote(orderPayload);
  const { notify } = useToast();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="section container">
        <EmptyState
          image="/art/scenes/empty-cart.svg"
          title="Your cart is empty"
          actionTo="/order"
          actionLabel="Browse the menu"
        >
          Nothing in the box yet. Pick something from the menu, or build a pizza of your own.
        </EmptyState>
      </div>
    );
  }

  function handleRemove(item) {
    removeItem(item.id);
    notify(`${item.name} removed from your cart.`, 'error');
  }

  function handleClear() {
    clearCart();
    notify('Cart cleared.', 'error');
  }

  return (
    <div className="section container">
      <div className="cart-layout">
        <section className="panel cart-lines" aria-label="Items in your cart">
          <h1 className="cart-title">My Cart</h1>
          <ul>
            {items.map((item) => (
              <li key={item.id} className="cart-line">
                <img src={item.image} alt="" width="400" height="400" loading="lazy" />

                <div className="cart-line-info">
                  <h2>
                    <DietBadge category={item.category} />
                    {item.name}
                  </h2>
                  <p className="cart-line-meta">
                    {SIZE_LABELS[item.size]} &middot; {CRUST_LABELS[item.crust]} &middot;{' '}
                    {formatPrice(item.unitPrice)} each
                  </p>
                  {item.toppings.length > 0 ? (
                    <p className="cart-line-toppings">
                      {item.toppings.map((topping) => topping.name).join(', ')}
                    </p>
                  ) : null}
                </div>

                <QuantityStepper
                  value={item.quantity}
                  label={item.name}
                  onChange={(quantity) => setQuantity(item.id, quantity)}
                />

                <p className="cart-line-total">{formatPrice(item.unitPrice * item.quantity)}</p>

                <button
                  type="button"
                  className="cart-line-remove"
                  onClick={() => handleRemove(item)}
                  aria-label={`Remove ${item.name} from cart`}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <path
                      d="M4 7h16M9 7V5h6v2m-9 0 1 13h10l1-13M10 11v6M14 11v6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </li>
            ))}
          </ul>

          <footer className="cart-lines-foot">
            <p className="cart-subtotal">
              Sub Total: <strong>{formatPrice(subtotal)}</strong>
            </p>
          </footer>
        </section>

        <aside className="cart-aside">
          <BillSummary quote={quote} loading={loading} error={error}>
            <div className="bill-actions">
              <button
                type="button"
                className="btn btn-primary btn-lg"
                disabled={!quote || Boolean(error)}
                onClick={() => navigate('/checkout')}
              >
                Pay
              </button>
              <button type="button" className="btn btn-dark btn-lg" onClick={handleClear}>
                Clear
              </button>
            </div>
          </BillSummary>
        </aside>
      </div>
    </div>
  );
}
