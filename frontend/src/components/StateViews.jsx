import { Link } from 'react-router-dom';

export function Loading({ label = 'Warming the oven...' }) {
  return (
    <div className="state" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
}

export function ErrorState({ error, onRetry }) {
  return (
    <div className="state state-error" role="alert">
      <h2>That did not go through</h2>
      <p>{error?.message || 'Something went wrong. Please try again.'}</p>
      {onRetry ? (
        <button type="button" className="btn btn-dark" onClick={onRetry}>
          Try again
        </button>
      ) : null}
    </div>
  );
}

export function EmptyState({ image, title, children, actionTo, actionLabel }) {
  return (
    <div className="state">
      {image ? <img src={image} alt="" /> : null}
      <h2>{title}</h2>
      {children ? <p>{children}</p> : null}
      {actionTo ? (
        <Link to={actionTo} className="btn btn-primary btn-lg">
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}
