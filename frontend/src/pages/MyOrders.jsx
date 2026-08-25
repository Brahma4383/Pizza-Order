import { api } from '../api/client.js';
import { DietBadge } from '../components/DietBadge.jsx';
import { EmptyState, ErrorState, Loading } from '../components/StateViews.jsx';
import { useApi } from '../hooks/useApi.js';
import { formatPrice } from '../utils/currency.js';
import '../styles/orders.css';

const PAYMENT_LABELS = { cod: 'Cash on delivery', upi: 'UPI', card: 'Card' };
const SIZE_LABELS = { regular: 'Regular', medium: 'Medium', large: 'Large' };

function formatDate(value) {
  if (!value) {
    return '';
  }
  return new Date(value).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function MyOrders() {
  const { data: orders, loading, error, reload } = useApi((signal) => api.getOrders(signal), []);

  if (loading) {
    return (
      <div className="section container">
        <Loading label="Looking up your orders..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="section container">
        <ErrorState error={error} onRetry={reload} />
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="section container">
        <EmptyState
          image="/art/scenes/empty-cart.svg"
          title="No orders yet"
          actionTo="/order"
          actionLabel="Order a pizza"
        >
          Once you place an order it will show up here with the full bill.
        </EmptyState>
      </div>
    );
  }

  return (
    <div className="section container">
      <h1 className="page-title">My Orders</h1>

      <div className="order-list">
        {orders.map((order) => (
          <article key={order.orderNumber} className="order-card">
            <header className="order-card-head">
              <div>
                <h2>{order.orderNumber}</h2>
                <p className="order-card-date">{formatDate(order.createdAt)}</p>
              </div>
              <div className="order-card-head-right">
                <span className="order-status">{order.status}</span>
                <p className="order-card-total">{formatPrice(order.amounts.total)}</p>
              </div>
            </header>

            <ul className="order-items">
              {order.items.map((item, index) => (
                <li key={`${order.orderNumber}-${index}`}>
                  <img src={item.image} alt="" width="60" height="60" loading="lazy" />
                  <div>
                    <p className="order-item-name">
                      <DietBadge category={item.category} />
                      {item.name}
                    </p>
                    <p className="order-item-meta">
                      {SIZE_LABELS[item.size] || item.size} &middot; Qty {item.quantity}
                      {item.toppings.length > 0
                        ? ` · ${item.toppings.map((topping) => topping.name).join(', ')}`
                        : ''}
                    </p>
                  </div>
                  <p className="order-item-price">{formatPrice(item.lineTotal)}</p>
                </li>
              ))}
            </ul>

            <footer className="order-card-foot">
              <span>
                {PAYMENT_LABELS[order.paymentMethod] || order.paymentMethod} &middot;{' '}
                {order.customer.city} {order.customer.pincode}
              </span>
              <span>
                Pizza {formatPrice(order.amounts.pizzaTotal)} + Ingredients{' '}
                {formatPrice(order.amounts.toppingsTotal)} + Delivery{' '}
                {order.amounts.deliveryFee === 0 ? 'Free' : formatPrice(order.amounts.deliveryFee)} +
                GST {formatPrice(order.amounts.tax)}
              </span>
            </footer>
          </article>
        ))}
      </div>
    </div>
  );
}
