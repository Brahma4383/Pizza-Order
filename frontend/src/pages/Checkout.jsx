import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

import { api } from '../api/client.js';
import { BillSummary } from '../components/BillSummary.jsx';
import { useCart } from '../hooks/useCart.js';
import { useCartQuote } from '../hooks/useCartQuote.js';
import { useToast } from '../hooks/useToast.js';
import { formatPrice } from '../utils/currency.js';
import { checkoutRules, PAYMENT_METHODS, validateCheckoutForm } from '../utils/validation.js';
import '../styles/cart.css';
import '../styles/checkout.css';

const EMPTY_FORM = {
  name: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  pincode: '',
  notes: '',
  paymentMethod: 'cod',
};

const FIELDS = [
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name', wide: false },
  { name: 'phone', label: 'Mobile number', type: 'tel', autoComplete: 'tel', wide: false },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', wide: true },
  { name: 'address', label: 'Delivery address', type: 'textarea', autoComplete: 'street-address', wide: true },
  { name: 'city', label: 'City', type: 'text', autoComplete: 'address-level2', wide: false },
  { name: 'pincode', label: 'Pincode', type: 'text', autoComplete: 'postal-code', wide: false },
  { name: 'notes', label: 'Delivery notes (optional)', type: 'textarea', autoComplete: 'off', wide: true },
];

export function Checkout() {
  const { items, orderPayload, clearCart } = useCart();
  const { quote, loading, error } = useCartQuote(orderPayload);
  const { notify } = useToast();
  const navigate = useNavigate();

  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  // without this the redirect below fires when we clear the cart and the user
  // ends up back on /cart instead of the confirmation page
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (items.length === 0 && !orderPlaced) {
    return <Navigate to="/cart" replace />;
  }

  function handleChange(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
    if (touched[field]) {
      setErrors((current) => ({ ...current, [field]: checkoutRules[field](value) }));
    }
  }

  function handleBlur(field) {
    setTouched((current) => ({ ...current, [field]: true }));
    setErrors((current) => ({ ...current, [field]: checkoutRules[field](values[field]) }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError(null);

    const nextErrors = validateCheckoutForm(values);
    setErrors(nextErrors);
    setTouched(Object.fromEntries(Object.keys(EMPTY_FORM).map((field) => [field, true])));

    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0];
      document.querySelector(`[name="${firstField}"]`)?.focus();
      notify('Please correct the highlighted fields.', 'error');
      return;
    }

    setSubmitting(true);

    try {
      const order = await api.placeOrder({
        customer: {
          name: values.name,
          phone: values.phone,
          email: values.email,
          address: values.address,
          city: values.city,
          pincode: values.pincode,
          notes: values.notes,
        },
        paymentMethod: values.paymentMethod,
        items: orderPayload,
      });

      setOrderPlaced(true);
      clearCart();
      navigate('/order-confirmed', { replace: true, state: { order } });
    } catch (requestError) {
      if (requestError.fieldErrors) {
        setErrors(requestError.fieldErrors);
      }
      setSubmitError(requestError);
      notify(requestError.message, 'error');
    } finally {
      setSubmitting(false);
    }
  }

  const errorFor = (field) => (touched[field] ? errors[field] : '');

  return (
    <div className="section container">
      <div className="section-head">
        <span className="eyebrow">Checkout</span>
        <h1>Where are we sending this?</h1>
        <p>One short form and the oven starts. Nothing is charged until you confirm.</p>
      </div>

      <form className="checkout-layout" onSubmit={handleSubmit} noValidate>
        <div className="panel checkout-form">
          <h2 className="checkout-form-title">Delivery details</h2>

          <div className="form-grid">
            {FIELDS.map((field) => {
              const message = errorFor(field.name);
              const describedBy = message ? `${field.name}-error` : undefined;

              return (
                <div
                  key={field.name}
                  className={`field${message ? ' has-error' : ''}${field.wide ? ' field-wide' : ''}`}
                >
                  <label htmlFor={field.name}>{field.label}</label>

                  {field.type === 'textarea' ? (
                    <textarea
                      id={field.name}
                      name={field.name}
                      autoComplete={field.autoComplete}
                      value={values[field.name]}
                      aria-invalid={Boolean(message)}
                      aria-describedby={describedBy}
                      onChange={(event) => handleChange(field.name, event.target.value)}
                      onBlur={() => handleBlur(field.name)}
                    />
                  ) : (
                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type}
                      autoComplete={field.autoComplete}
                      value={values[field.name]}
                      aria-invalid={Boolean(message)}
                      aria-describedby={describedBy}
                      onChange={(event) => handleChange(field.name, event.target.value)}
                      onBlur={() => handleBlur(field.name)}
                    />
                  )}

                  {message ? (
                    <p className="field-error" id={describedBy}>
                      {message}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>

          <fieldset className="payment-methods">
            <legend>Payment method</legend>
            <div className="option-row">
              {PAYMENT_METHODS.map((method) => (
                <label
                  key={method.value}
                  className={`option-card${values.paymentMethod === method.value ? ' is-active' : ''}`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method.value}
                    checked={values.paymentMethod === method.value}
                    onChange={(event) => handleChange('paymentMethod', event.target.value)}
                  />
                  <span className="option-card-title">{method.label}</span>
                  <span className="option-card-meta">{method.hint}</span>
                </label>
              ))}
            </div>
            {errorFor('paymentMethod') ? (
              <p className="field-error">{errorFor('paymentMethod')}</p>
            ) : null}
          </fieldset>
        </div>

        <aside className="cart-aside">
          <BillSummary quote={quote} loading={loading} error={error} title="Order summary">
            <ul className="checkout-items">
              {(quote?.items || []).map((item, index) => (
                <li key={`${item.slug}-${index}`}>
                  <span>
                    {item.quantity} &times; {item.name}
                  </span>
                  <span>{formatPrice(item.lineTotal)}</span>
                </li>
              ))}
            </ul>

            {submitError ? (
              <p className="bill-error" role="alert">
                {submitError.message}
              </p>
            ) : null}

            <div className="bill-actions">
              <button
                type="submit"
                className="btn btn-primary btn-lg btn-block"
                disabled={submitting || loading || !quote || Boolean(error)}
              >
                {submitting ? 'Placing your order...' : `Pay ${quote ? formatPrice(quote.amounts.total) : ''}`}
              </button>
              <p className="checkout-note">
                We only use these details to deliver your order and email the bill.
              </p>
            </div>
          </BillSummary>
        </aside>
      </form>
    </div>
  );
}
