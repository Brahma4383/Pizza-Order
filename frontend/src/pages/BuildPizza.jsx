import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { api } from '../api/client.js';
import { DietBadge } from '../components/DietBadge.jsx';
import { ErrorState, Loading } from '../components/StateViews.jsx';
import { useApi } from '../hooks/useApi.js';
import { useCart } from '../hooks/useCart.js';
import { useToast } from '../hooks/useToast.js';
import { formatPrice } from '../utils/currency.js';
import '../styles/build.css';

export function BuildPizza() {
  const { data, loading, error, reload } = useApi(
    (signal) => Promise.all([api.getIngredients(signal), api.getOptions(signal)]),
    []
  );

  const [ingredients, options] = data || [null, null];
  const [selected, setSelected] = useState([]);
  const [size, setSize] = useState('regular');
  const [crust, setCrust] = useState('hand-tossed');

  const { addItem } = useCart();
  const { notify } = useToast();
  const navigate = useNavigate();

  const summary = useMemo(() => {
    if (!ingredients || !options) {
      return null;
    }

    const chosen = ingredients.filter((ingredient) => selected.includes(ingredient.slug));
    const activeSize = options.sizes.find((entry) => entry.slug === size);
    const activeCrust = options.crusts.find((entry) => entry.slug === crust);
    const basePrice = options.basePrice * activeSize.multiplier + activeCrust.price;
    const toppingsPrice = chosen.reduce((sum, ingredient) => sum + ingredient.price, 0);

    return {
      chosen,
      activeSize,
      activeCrust,
      basePrice,
      toppingsPrice,
      total: basePrice + toppingsPrice,
      category: chosen.some((ingredient) => ingredient.category === 'nonveg') ? 'nonveg' : 'veg',
    };
  }, [ingredients, options, selected, size, crust]);

  function toggleIngredient(slug) {
    setSelected((current) =>
      current.includes(slug) ? current.filter((entry) => entry !== slug) : [...current, slug]
    );
  }

  function handleAddToCart(goToCart) {
    addItem({
      kind: 'custom',
      slug: 'custom-pizza',
      name: 'Your Custom Pizza',
      image: '/art/pizzas/custom-pizza.svg',
      category: summary.category,
      size,
      crust,
      basePrice: summary.basePrice,
      unitPrice: summary.total,
      toppings: summary.chosen.map((ingredient) => ({
        slug: ingredient.slug,
        name: ingredient.name,
        price: ingredient.price,
      })),
      quantity: 1,
    });

    notify('Your custom pizza is in the cart.');
    setSelected([]);

    if (goToCart) {
      navigate('/cart');
    }
  }

  if (loading) {
    return (
      <div className="section container">
        <Loading label="Bringing out the ingredients..." />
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

  return (
    <div className="section container build-page">
      <div className="build-head">
        <h1>Build Your Pizza</h1>
        <p>
          Pizzeria now gives you options to build your own pizza. Customize your pizza by choosing
          ingredients from the list given below.
        </p>
      </div>

      <div className="build-layout">
        <div className="build-main">
          <section className="panel build-section" aria-labelledby="ingredients-heading">
            <div className="build-section-head">
              <h2 id="ingredients-heading" className="build-section-title">
                1. Pick your ingredients
              </h2>
              <p className="build-section-note" aria-live="polite">
                {selected.length === 0
                  ? 'Nothing added yet'
                  : `${selected.length} selected - ${formatPrice(summary.toppingsPrice)}`}
              </p>
            </div>

            <ul className="ingredient-list">
              {ingredients.map((ingredient) => {
                const isChecked = selected.includes(ingredient.slug);
                return (
                  <li key={ingredient.slug}>
                    <label className={`ingredient-row${isChecked ? ' is-active' : ''}`}>
                      <img src={ingredient.image} alt="" width="160" height="160" loading="lazy" />
                      <span className="ingredient-name">
                        <DietBadge category={ingredient.category} />
                        {ingredient.name}
                      </span>
                      <span className="ingredient-price">{formatPrice(ingredient.price)}</span>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleIngredient(ingredient.slug)}
                      />
                      <span className="ingredient-action">{isChecked ? 'Added' : 'Add'}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="panel build-section" aria-labelledby="size-heading">
            <h2 id="size-heading" className="build-section-title">
              2. Choose a size
            </h2>
            <div className="option-row">
              {options.sizes.map((entry) => (
                <label key={entry.slug} className={`option-card${size === entry.slug ? ' is-active' : ''}`}>
                  <input
                    type="radio"
                    name="size"
                    value={entry.slug}
                    checked={size === entry.slug}
                    onChange={() => setSize(entry.slug)}
                  />
                  <span className="option-card-title">{entry.name}</span>
                  <span className="option-card-meta">
                    {entry.inches}&quot; &middot; {entry.serves}
                  </span>
                  <span className="option-card-price">
                    {formatPrice(options.basePrice * entry.multiplier)}
                  </span>
                </label>
              ))}
            </div>
          </section>

          <section className="panel build-section" aria-labelledby="crust-heading">
            <h2 id="crust-heading" className="build-section-title">
              3. Choose a crust
            </h2>
            <div className="option-row">
              {options.crusts.map((entry) => (
                <label key={entry.slug} className={`option-card${crust === entry.slug ? ' is-active' : ''}`}>
                  <input
                    type="radio"
                    name="crust"
                    value={entry.slug}
                    checked={crust === entry.slug}
                    onChange={() => setCrust(entry.slug)}
                  />
                  <span className="option-card-title">{entry.name}</span>
                  <span className="option-card-meta">{entry.description}</span>
                  <span className="option-card-price">
                    {entry.price === 0 ? 'Included' : `+ ${formatPrice(entry.price)}`}
                  </span>
                </label>
              ))}
            </div>
          </section>
        </div>

        <aside className="build-summary" aria-label="Your pizza so far">
          <div className="panel build-summary-inner">
            <img
              className="build-summary-art"
              src="/art/pizzas/custom-pizza.svg"
              alt=""
              width="400"
              height="400"
            />
            <h2>Your pizza so far</h2>

            <dl className="summary-lines">
              <div>
                <dt>
                  {summary.activeSize.name} base &middot; {summary.activeCrust.name}
                </dt>
                <dd>{formatPrice(summary.basePrice)}</dd>
              </div>

              {summary.chosen.map((ingredient) => (
                <div key={ingredient.slug}>
                  <dt>{ingredient.name}</dt>
                  <dd>{formatPrice(ingredient.price)}</dd>
                </div>
              ))}
            </dl>

            <p className="summary-total">
              <span>Total cost</span>
              <strong>{formatPrice(summary.total)}</strong>
            </p>

            {selected.length === 0 ? (
              <p className="summary-hint">Add at least one ingredient to build your pizza.</p>
            ) : null}

            <div className="summary-actions">
              <button
                type="button"
                className="btn btn-primary btn-lg btn-block"
                disabled={selected.length === 0}
                onClick={() => handleAddToCart(false)}
              >
                Build Ur Pizza
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-block"
                disabled={selected.length === 0}
                onClick={() => handleAddToCart(true)}
              >
                Build and go to cart
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
