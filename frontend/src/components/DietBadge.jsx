export function DietBadge({ category }) {
  const isVeg = category === 'veg';
  return (
    <span
      className={`diet-badge ${isVeg ? 'is-veg' : 'is-nonveg'}`}
      role="img"
      aria-label={isVeg ? 'Vegetarian' : 'Non vegetarian'}
      title={isVeg ? 'Vegetarian' : 'Non vegetarian'}
    />
  );
}
