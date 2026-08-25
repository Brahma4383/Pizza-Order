# Frontend

React + Vite. Setup instructions are in the [main README](../README.md).

```bash
npm run dev      # localhost:5173
npm run build
npm run lint
npm run art      # regenerates public/art from the backend menu JSON
```

Folders under `src/`: `pages/` is one file per route, `components/` are the
shared bits, `context/` has the cart reducer and the toast provider, `hooks/`
has `useCart`, `useToast`, `useApi` and `useCartQuote`, `api/client.js` is the
fetch wrapper, and each page has a matching stylesheet in `styles/` (shared
tokens are in `index.css`).

The cart is a `useReducer` saved to localStorage. Totals are not calculated
here, `useCartQuote` posts the cart to `/api/cart/quote` and the bill renders
from the response.
