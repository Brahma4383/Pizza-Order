# Pizzeria

A pizza ordering site built with MongoDB, Express, React and Node. You can
browse the menu, build your own pizza from a list of ingredients, edit the cart
and place an order. The bill is worked out on the server.

```
mern/
  backend/    Express + Mongoose API
  frontend/   React + Vite
```

## Running it

You need two terminals.

Backend:

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

That starts on http://localhost:5000.

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Then open http://localhost:5173. Vite proxies anything starting with `/api`
across to port 5000, so there is no CORS setup to worry about in development.

## About MongoDB

`.env` ships with `MONGODB_URI` empty. When it is empty the API reads the menu
out of `backend/src/data/*.json` and keeps orders in a plain array, so you can
run the whole thing without installing Mongo. Orders are lost on restart.

To use a real database, put the URI in `backend/.env`:

```
MONGODB_URI=mongodb://127.0.0.1:27017/pizzeria
```

then `npm run seed` to load the pizzas and ingredients, and `npm run dev` as
usual. The server prints which one it is using when it boots, and
`/api/health` reports it too.

Both stores are behind the same set of functions in `src/repositories/`, so
nothing else in the code has to care which one is live.

## Where the data lives

Orders: `http://localhost:5000/api/orders` shows everything that has been
ordered, newest first. `/api/orders/PZ-XXXXXX` for a single one.

Cart: it is not on the server at all, it is in localStorage under
`pizzeria.cart.v1`. F12 > Application > Local Storage.

Menu: `backend/src/data/pizzas.json` and `ingredients.json`. If you edit them,
restart the API (and re-run the seed if you are on Mongo), then run
`npm run art` in `frontend/` to redraw the pictures.

## API

```
GET  /api/health
GET  /api/pizzas              ?category=veg|nonveg and ?search= are optional
GET  /api/pizzas/:slug
GET  /api/ingredients
GET  /api/options             sizes, crusts, delivery fee, tax
POST /api/cart/quote          prices a cart, returns the bill
POST /api/orders              places an order
GET  /api/orders
GET  /api/orders/:orderNumber
```

Everything comes back as `{ success, data }`, and errors as
`{ success: false, message }`.

## Pricing

The client never sends prices, only slugs, sizes, crusts and quantities. If it
did send a price the server would ignore it (there is a test for that). The
maths lives in `backend/src/services/pricing.js`:

```
line base  = menu price * size multiplier
             custom pizza: 149 * multiplier + crust price
line total = (base + toppings) * quantity
subtotal   = all lines added up
delivery   = 40, free over 500
tax        = 5%
total      = subtotal + delivery + tax
```

The cart and checkout pages display whatever `/api/cart/quote` sends back
rather than adding things up themselves, so the two can never disagree.

## Validation

Rules are in `backend/src/services/validateOrder.js`. The same rules are
repeated in `frontend/src/utils/validation.js` so the form can show errors
before submitting. A bad order comes back as a 422 with one message per field
and the form puts each one under the right input. If you change one file
remember to change the other.

## Images

Out of the box every picture is a drawn SVG in `frontend/public/art`, generated
by `frontend/scripts/generate-art.mjs` from the menu JSON. Run `npm run art` in
`frontend/` after editing the menu. It throws if a pizza uses a topping that has
no drawing for it.

To use real photos instead, drop them in `frontend/public/images/` named after
the slug, then:

```bash
cd frontend
npm run images
```

That rewrites the `image` field in `backend/src/data/*.json` for every photo it
finds and tells you which items are still on the drawn artwork. Remove a photo
and run it again and that item goes back to its SVG.

```
public/images/pizzas/paneer-tikka-twist.jpg    -> the Paneer Tikka pizza
public/images/ingredients/mushroom.png         -> the Mushroom topping
```

Never put photos in `public/art/`, `npm run art` overwrites that folder.

The home page and navbar pictures are not in the JSON, so they have to be
changed in the code:

| Picture | Where |
| --- | --- |
| Hero pizza | `frontend/src/pages/Home.jsx` |
| Chefs, delivery | `frontend/src/pages/Home.jsx` |
| Navbar logo | `frontend/src/components/Navbar.jsx` |
| Custom pizza | `frontend/src/pages/BuildPizza.jsx` and `backend/src/services/pricing.js` |
| Empty cart, success | `frontend/src/pages/Cart.jsx`, `OrderConfirmed.jsx` |

## Tests

```bash
cd backend
npm test
```

Covers the pricing rules and the checkout validation. There are no frontend
tests yet.

## Still to do

- order status never changes, everything sits at "confirmed"
- no login, so you cannot look up your own past orders from the UI
- `/api/orders` is wide open, it needs some kind of admin auth
