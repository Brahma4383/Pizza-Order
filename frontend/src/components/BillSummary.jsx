import { formatPrice } from '../utils/currency.js';

export function BillSummary({ quote, loading, error, children, title = 'The total amount of' }) {
  const amounts = quote?.amounts;

  return (
    <section className="panel bill" aria-label="Bill summary">
      <div className="bill-head">
        <h2>{title}</h2>
        {loading ? <span className="bill-updating">Updating...</span> : null}
      </div>

      {error ? (
        <p className="bill-error" role="alert">
          {error.message}
        </p>
      ) : null}

      {amounts ? (
        <dl className="bill-lines">
          <div>
            <dt>Pizza</dt>
            <dd>{formatPrice(amounts.pizzaTotal)}</dd>
          </div>
          <div>
            <dt>Ingredients</dt>
            <dd>{formatPrice(amounts.toppingsTotal)}</dd>
          </div>
          <div className="bill-subtotal">
            <dt>Sub total</dt>
            <dd>{formatPrice(amounts.subtotal)}</dd>
          </div>
          <div>
            <dt>Delivery</dt>
            <dd>{amounts.deliveryFee === 0 ? 'Free' : formatPrice(amounts.deliveryFee)}</dd>
          </div>
          <div>
            <dt>GST (5%)</dt>
            <dd>{formatPrice(amounts.tax)}</dd>
          </div>
        </dl>
      ) : (
        <p className="bill-placeholder">Add a pizza to see your bill.</p>
      )}

      {amounts ? (
        <p className="bill-total">
          <span>Total</span>
          <strong>{formatPrice(amounts.total)}</strong>
        </p>
      ) : null}

      {children}
    </section>
  );
}
