import { Link } from 'react-router-dom';

import '../styles/footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-brand">Pizzeria</p>
          <p className="footer-note">
            Hand stretched bases, slow cooked sauce and a 45 minute promise.
          </p>
        </div>

        <nav className="footer-links" aria-label="Footer">
          <Link to="/">Home</Link>
          <Link to="/order">Order Pizza</Link>
          <Link to="/build-pizza">Build Ur Pizza</Link>
          <Link to="/cart">Shopping Cart</Link>
        </nav>
      </div>
      <p className="footer-legal">
        Copyright {new Date().getFullYear()} Pizzeria. All artwork on this site is original vector
        illustration drawn for this project.
      </p>
    </footer>
  );
}
