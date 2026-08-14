# e-plantShopping

**Project name:** `e-plantShopping`
**Repository:** https://github.com/rahmanazhar/e-plantShopping
**Live site:** https://rahmanazhar.github.io/e-plantShopping/

`e-plantShopping` is a React shopping-cart front end built for the final
project of the *Developing Front-End Apps with React* course. The storefront it
implements belongs to a fictional houseplant nursery called **Paradise
Nursery** — that is the company name displayed inside the application, while
`e-plantShopping` is the name of this project and repository.

Browse 18 houseplants across 3 categories, add them to a cart, adjust
quantities, and watch the totals update live.

---

## Pages

| Route       | Component         | What it does                                                                          |
| ----------- | ----------------- | ------------------------------------------------------------------------------------- |
| `/`         | `LandingPage.jsx` | Background photograph, company name, company paragraph, **Get Started** button          |
| `/products` | `ProductList.jsx` | 18 plants in 3 categories, each with thumbnail, name, price and **Add to Cart**         |
| `/cart`     | `CartItem.jsx`    | Cart contents, quantity steppers, delete, totals, **Continue Shopping**, **Checkout**   |

The header (`Header.jsx`) appears on `/products` and `/cart`, with links to all
three pages and a cart icon whose badge shows the live item count.

## Running it

```bash
npm install
npm run dev      # http://localhost:5173/e-plantShopping/
npm run build    # production build into dist/
npm run preview  # serve the production build locally
npm run deploy   # build and publish dist/ to the gh-pages branch
```

Requires Node 20.19+ or 22.12+ (a Vite 8 constraint).

## How it is put together

```
src/
├── main.jsx              Redux Provider + HashRouter
├── App.jsx               landing page + routes
├── App.css               landing page background image and hero styles
├── index.css             Tailwind import + design tokens
├── store.js              configureStore
├── CartSlice.jsx         cart reducers + selectors
├── data/plants.js        the catalogue
├── utils/format.js       currency formatting
├── assets/               18 plant photographs
└── components/
    ├── ShopLayout.jsx    header + footer shell for the shop pages
    ├── Header.jsx        navbar with live cart badge
    ├── SiteFooter.jsx    shared footer
    ├── ScrollToTop.jsx   resets scroll on navigation
    ├── AboutUs.jsx       company intro, mission, services, visiting details
    ├── ProductList.jsx   categories, plant cards, Add to Cart
    ├── CartItem.jsx      the shopping cart page
    └── icons.jsx         inline SVG icons
```

Each page keeps its behaviour in one file so it can be read end to end:

- **`App.jsx`** holds the landing page — the company name "Welcome to Paradise
  Nursery", the introductory paragraph, and the `Get Started` button whose
  `onClick` handler displays the product list — alongside the route table.
- **`App.css`** implements the landing page's background image on
  `.landing-hero`, plus the translucent scrim that keeps the heading readable
  over the photograph. The image is referenced with a relative `url()`, which
  Vite fingerprints and rewrites with the deployed base path at build time.
- **`ProductList.jsx`** holds the category grouping, the plant cards, the
  `addItem` dispatch to the Redux store, the disabled state of each Add to Cart
  button, and the live cart quantity read back out of the store.
- **`CartItem.jsx`** holds the cart page, including `calculateTotalCost(item)`
  for a single line and `calculateTotalAmount()` for the total cart amount.
- **`AboutUs.jsx`** is a standalone `<div className="about-us-container">` with
  no layout assumptions of its own. It sits below the landing-page hero today,
  but can be dropped into its own route without modification — add
  `<Route path="/about" element={<AboutUs />} />` in `App.jsx` if you want it as
  a fourth page.

### Three decisions worth knowing about

**The cart stores only what cannot be recomputed.** State is a single array of
`{ name, image, cost, quantity }`. The header badge, the plant count, the cart
total and each line subtotal are all derived at render time via selectors in
`CartSlice.jsx`. Because there is no second copy of any total, the badge and
the cart page cannot fall out of sync.

**The Add to Cart disabled state is derived, not stored.** `PlantCard` reads
`selectIsInCart(plant.name)` from the store instead of keeping a local `added`
flag. With a local flag, deleting a plant from the cart would leave its button
permanently disabled and the plant could never be re-added — deriving it means
the button re-enables the moment the line is removed.

**Routing uses `HashRouter`.** GitHub Pages is a static host with no rewrite
rules, so `BrowserRouter` would 404 on a hard refresh at `/cart`. Keeping the
route in the URL fragment means deep links and refreshes always resolve.

One consequence worth knowing: because the fragment *is* the route, ordinary
in-page anchors are unsafe. `<a href="#about">` would rewrite the hash to
`#about`, the router would fail to match a route by that name and redirect
home. The landing page's "Read our story" button therefore scrolls with
`scrollIntoView` rather than an anchor.

### Decrementing to zero removes the line

Pressing **−** at a quantity of 1 removes the plant rather than clamping at 1.
The trade-off: it is possible to lose a line with one extra click, but the
minus button behaves the way people expect it to, and the explicit delete
button remains the fast path for dropping a large quantity at once.

### Deploying under a different repository name

`vite.config.js` sets `base: '/e-plantShopping/'`. That string must match the
repository name exactly. If the repository is ever renamed, update `base` and
`homepage` in `package.json` in the same commit — otherwise every asset URL
404s and the deployed page renders blank with no error in the console.

## Stack

React 19 · Redux Toolkit 2 · React Router 7 · Tailwind CSS 4 · Vite 8

## Images

Photographs are committed to the repository rather than hotlinked — see
[ATTRIBUTIONS.md](ATTRIBUTIONS.md) for sources and licences.
