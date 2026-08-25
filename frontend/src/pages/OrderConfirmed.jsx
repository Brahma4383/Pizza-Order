import { Link, Navigate, useLocation } from 'react-router-dom';

import { formatPrice } from '../utils/currency.js';
import '../styles/cart.css';
import '../styles/checkout.css';

const PAYMENT_LABELS = { cod: 'Cash on delivery', upi: 'UPI', card: 'Card' };

export function OrderConfirmed() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="section container">
      <div className="confirmation">
        <img src="/art/scenes/success.svg" alt="" />
        <span className="confirmation-number">Order {order.orderNumber}</span>
        <h1>Into the oven it goes.</h1>
        <p>
          Thanks {order.customer.name.split(' ')[0]}. We sent the bill to {order.customer.email} and
          the rider will be at your door in about {order.etaMinutes} minutes.
        </p>

        <section className="panel confirmation-panel" aria-label="Order details">
          <div className="confirmation-grid">
            <div>
              <h3>Delivering to</h3>
              <p>
                {order.customer.address}
                <br />
                {order.customer.city} {order.customer.pincode}
              </p>
            </div>
            <div>
              <h3>Contact</h3>
              <p>
                {order.customer.phone}
                <br />
                {order.customer.email}
              </p>
            </div>
            <div>
              <h3>Payment</h3>
              <p>{PAYMENT_LABELS[order.paymentMethod]}</p>
            </div>
            {order.customer.notes ? (
              <div>
                <h3>Notes</h3>
                <p>{order.customer.notes}</p>
              </div>
            ) : null}
          </div>

          <ul className="confirmation-items">
            {order.items.map((item, index) => (
              <li key={`${item.slug}-${index}`}>
                <span>
                  {item.quantity} &times; {item.name}
                  {item.toppings.length > 0 ? (
                    <span className="line-detail">
                      {item.toppings.map((topping) => topping.name).join(', ')}
                    </span>
                  ) : null}
                </span>
                <span>{formatPrice(item.lineTotal)}</span>
              </li>
            ))}
          </ul>

          <p className="bill-total">
            <span>Paid</span>
            <strong>{formatPrice(order.amounts.total)}</strong>
          </p>
        </section>

        <div className="confirmation-actions">
          <Link to="/order" className="btn btn-primary btn-lg">
            Order another
          </Link>
          <Link to="/" className="btn btn-ghost btn-lg">
            Back home
          </Link>
        </div>
      </div>
    </div>
  );
}
