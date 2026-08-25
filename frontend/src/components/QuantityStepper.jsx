import '../styles/quantity.css';

export function QuantityStepper({ value, min = 1, max = 20, onChange, label }) {
  const clamp = (next) => Math.max(min, Math.min(max, next));

  return (
    <div className="quantity" role="group" aria-label={label}>
      <button
        type="button"
        className="quantity-button"
        onClick={() => onChange(clamp(value - 1))}
        disabled={value <= min}
        aria-label={`Decrease quantity of ${label}`}
      >
        &minus;
      </button>
      <input
        className="quantity-value"
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={value}
        aria-label={`Quantity of ${label}`}
        onChange={(event) => {
          const next = Number.parseInt(event.target.value, 10);
          onChange(Number.isNaN(next) ? min : clamp(next));
        }}
      />
      <button
        type="button"
        className="quantity-button"
        onClick={() => onChange(clamp(value + 1))}
        disabled={value >= max}
        aria-label={`Increase quantity of ${label}`}
      >
        +
      </button>
    </div>
  );
}
