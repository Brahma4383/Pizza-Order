import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

import { useCart } from '../hooks/useCart.js';
import '../styles/navbar.css';

const LINKS = [
  { to: '/order', label: 'Order Pizza' },
  { to: '/build-pizza', label: 'Build Ur Pizza' },
  { to: '/my-orders', label: 'My Orders' },
];

export function Navbar() {
  const { itemCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" aria-label="Pizzeria home">
          <span className="brand-name">Pizzeria</span>
          <img src="/art/brand/logo.svg" alt="" width="44" height="44" className="brand-mark" />
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          <span className={`nav-toggle-bars${menuOpen ? ' is-open' : ''}`} aria-hidden="true" />
        </button>

        <nav
          id="primary-navigation"
          className={`nav-links${menuOpen ? ' is-open' : ''}`}
          aria-label="Primary"
        >
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/cart" className="cart-button">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
            <path
              d="M3 4h2.2l2.4 11.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L21 8H6.4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="10" cy="20" r="1.6" fill="currentColor" />
            <circle cx="17" cy="20" r="1.6" fill="currentColor" />
          </svg>
          <span className="cart-button-label">Shopping Cart</span>
          <span className="cart-count" aria-hidden={itemCount === 0}>
            {itemCount}
          </span>
          <span className="visually-hidden">
            {itemCount === 1 ? '1 item in cart' : `${itemCount} items in cart`}
          </span>
        </Link>
      </div>
    </header>
  );
}
