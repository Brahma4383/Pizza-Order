import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { api } from '../api/client.js';
import { PizzaCard } from '../components/PizzaCard.jsx';
import { EmptyState, ErrorState, Loading } from '../components/StateViews.jsx';
import { useApi } from '../hooks/useApi.js';
import { useCart } from '../hooks/useCart.js';
import { useToast } from '../hooks/useToast.js';
import '../styles/menu.css';

const FILTERS = [
  { value: 'all', label: 'Everything' },
  { value: 'veg', label: 'Veg only' },
  { value: 'nonveg', label: 'Non-veg' },
];

const SORTS = [
  { value: 'popular', label: 'Most popular' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name A to Z' },
];

export function OrderPizza() {
  // category stays in the query string so the link can be shared
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || 'all';
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('popular');

  const { addItem } = useCart();
  const { notify } = useToast();

  const { data, loading, error, reload } = useApi(
    (signal) => api.getPizzas({ category: category === 'all' ? '' : category }, signal),
    [category]
  );

  const pizzas = useMemo(() => {
    const needle = search.trim().toLowerCase();
    const filtered = (data || []).filter(
      (pizza) =>
        !needle ||
        pizza.name.toLowerCase().includes(needle) ||
        pizza.description.toLowerCase().includes(needle) ||
        pizza.toppings.some((topping) => topping.toLowerCase().includes(needle))
    );

    const sorted = [...filtered];
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sort === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'popular') sorted.sort((a, b) => Number(b.popular) - Number(a.popular));
    return sorted;
  }, [data, search, sort]);

  function selectCategory(value) {
    setSearchParams(value === 'all' ? {} : { category: value }, { replace: true });
  }

  function handleAdd(pizza) {
    addItem({
      kind: 'menu',
      slug: pizza.slug,
      name: pizza.name,
      image: pizza.image,
      category: pizza.category,
      size: 'regular',
      crust: 'hand-tossed',
      basePrice: pizza.price,
      unitPrice: pizza.price,
      toppings: [],
      quantity: 1,
    });
    notify(`${pizza.name} added to your cart.`);
  }

  return (
    <div className="section container">
      <h1 className="page-title">Order Pizza</h1>

      <div className="menu-toolbar">
        <div className="filter-group" role="group" aria-label="Filter by kitchen">
          {FILTERS.map((filter) => (
            <button
              key={filter.value}
              type="button"
              className={`filter-chip${category === filter.value ? ' is-active' : ''}`}
              aria-pressed={category === filter.value}
              onClick={() => selectCategory(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="menu-tools">
          <label className="menu-search">
            <span className="visually-hidden">Search the menu</span>
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
              <circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M13.5 13.5 L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={search}
              placeholder="Search paneer, olives, BBQ..."
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>

          <label className="menu-sort">
            <span className="visually-hidden">Sort the menu</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              {SORTS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {loading ? <Loading label="Loading the menu..." /> : null}
      {error ? <ErrorState error={error} onRetry={reload} /> : null}

      {!loading && !error && pizzas.length === 0 ? (
        <EmptyState title="Nothing matches that search" actionTo="/build-pizza" actionLabel="Build your own instead">
          Try a different topping, or clear the filters and browse the whole menu.
        </EmptyState>
      ) : null}

      {!loading && !error && pizzas.length > 0 ? (
        <>
          <p className="menu-count" aria-live="polite">
            Showing {pizzas.length} {pizzas.length === 1 ? 'pizza' : 'pizzas'}
          </p>
          <div className="pizza-grid">
            {pizzas.map((pizza) => (
              <PizzaCard key={pizza.slug} pizza={pizza} onAdd={handleAdd} />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
