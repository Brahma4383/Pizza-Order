import { EmptyState } from '../components/StateViews.jsx';

export function NotFound() {
  return (
    <div className="section container">
      <EmptyState
        image="/art/scenes/empty-cart.svg"
        title="This page went cold"
        actionTo="/"
        actionLabel="Back to the home page"
      >
        We could not find what you were looking for. The menu is still hot though.
      </EmptyState>
    </div>
  );
}
