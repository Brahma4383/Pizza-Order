import { DietBadge } from './DietBadge.jsx';
import { formatPrice } from '../utils/currency.js';

export function PizzaCard({ pizza, onAdd }) {
  return (
    <article className="pizza-card">
      <div className="pizza-card-left">
        <h3>{pizza.name}</h3>
        <DietBadge category={pizza.category} />
        <p className="pizza-card-price">{formatPrice(pizza.price)}</p>
      </div>

      <div className="pizza-card-mid">
        <p className="pizza-card-description">{pizza.description}</p>
        <p className="pizza-card-list">
          <strong>Ingredients:</strong> {pizza.ingredients.join(', ')}
        </p>
        <p className="pizza-card-list">
          <strong>Toppings:</strong> {pizza.toppings.join(', ')}
        </p>
      </div>

      <div className="pizza-card-right">
        <img src={pizza.image} alt={pizza.name} width="400" height="400" loading="lazy" />
        <button type="button" className="btn btn-primary" onClick={() => onAdd(pizza)}>
          Add to Cart
        </button>
      </div>
    </article>
  );
}
