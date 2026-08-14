import { useDispatch, useSelector } from 'react-redux'

import { plantCategories, allPlants } from '../data/plants.js'
import {
  addItem,
  selectTotalQuantity,
  selectIsInCart,
} from '../CartSlice.jsx'
import { formatCurrency } from '../utils/format.js'
import { CheckIcon, CartIcon } from './icons.jsx'

/**
 * The product listing page.
 *
 * Responsibilities, all in this one file so the whole listing behaviour can be
 * read in one place:
 *
 *   1. Group the catalogue into categories and render each group with a
 *      heading, mapping over its plants with map().
 *   2. Render every plant card with its thumbnail, name and price.
 *   3. Dispatch addItem() to the Redux store when Add to Cart is clicked.
 *   4. Disable that button once the plant is in the cart.
 *   5. Read the live cart quantity back out of the store and display it, so
 *      the total number of items in the cart is visible from this page.
 */

/**
 * A single plant in the listing: thumbnail, name, price and the add button.
 *
 * The disabled state is DERIVED FROM THE REDUX STORE rather than held in local
 * component state. That matters: with a local `added` flag, removing the plant
 * on the cart page would leave this button stuck disabled forever and the
 * plant could never be re-added. Reading the store means deleting from the
 * cart re-enables the button automatically.
 */
function PlantCard({ plant }) {
  const dispatch = useDispatch()

  // true when this plant already has a line in the cart
  const isInCart = useSelector(selectIsInCart(plant.name))

  /**
   * Add to Cart click handler.
   *
   * Dispatches the plant to the Redux store. The cart reducer creates a new
   * line at quantity 1, or bumps the quantity if a line already exists. Every
   * total in the app (the header badge, the cart page counts, the line
   * subtotals) is derived from that store, so this single dispatch is what
   * updates all of them.
   */
  const handleAddToCart = () => {
    dispatch(
      addItem({ name: plant.name, image: plant.image, cost: plant.cost }),
    )
  }

  return (
    <article className="product-card group flex flex-col overflow-hidden rounded-2xl border border-bone-300/70 bg-bone-50 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-forest-300 hover:shadow-lg">
      <div className="relative aspect-4/3 overflow-hidden bg-forest-100">
        <img
          src={plant.image}
          alt={plant.name}
          loading="lazy"
          decoding="async"
          className="product-image h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="product-price absolute right-3 top-3 rounded-full bg-bone-50/95 px-3 py-1 text-sm font-bold text-forest-800 shadow-sm backdrop-blur-sm">
          {formatCurrency(plant.cost)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="product-title font-display text-lg leading-snug text-forest-900">
          {plant.name}
        </h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-bark-600">
          {plant.description}
        </p>

        {/* Add to Cart — dispatches to Redux, then disables itself. */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isInCart}
          aria-label={
            isInCart
              ? `${plant.name} is already in your cart`
              : `Add ${plant.name} to cart`
          }
          className={[
            'product-button mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all',
            isInCart
              ? 'cursor-not-allowed bg-forest-100 text-forest-600 ring-1 ring-inset ring-forest-200'
              : 'bg-forest-700 text-bone-50 shadow-sm hover:bg-forest-800 active:scale-[0.98]',
          ].join(' ')}
        >
          {isInCart ? (
            <>
              <CheckIcon className="h-4 w-4" />
              Added to Cart
            </>
          ) : (
            'Add to Cart'
          )}
        </button>
      </div>
    </article>
  )
}

export default function ProductList() {
  /*
   * The live number of plants in the cart, summed across quantities and read
   * straight from the Redux store. It re-renders the moment any addItem,
   * updateQuantity or removeItem is dispatched anywhere in the app, which is
   * what keeps this figure and the header badge permanently in agreement.
   */
  const totalQuantity = useSelector(selectTotalQuantity)

  return (
    <div className="product-list mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      {/* A plain div, not <header>: the navbar is the page's only header
          landmark, which keeps assistive tech from announcing two. */}
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-clay-600">
            Our Collection
          </p>
          <h1 className="mt-2.5 font-display text-4xl leading-tight text-forest-900 sm:text-5xl">
            Plants for every corner
          </h1>
          <p className="mt-4 text-base leading-relaxed text-bark-600">
            {allPlants.length} varieties across {plantCategories.length}{' '}
            collections, all glasshouse-grown and ready to settle in. Prices
            include the nursery pot.
          </p>
        </div>

        {/* Live cart quantity, displayed on the listing page itself. */}
        <p
          data-testid="listing-cart-quantity"
          className="cart-quantity inline-flex items-center gap-2 rounded-full border border-forest-200 bg-forest-100 px-4 py-2 text-sm font-semibold text-forest-800"
        >
          <CartIcon className="h-5 w-5" />
          {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'} in your cart
        </p>
      </div>

      {/* One section per category, each mapping over its own plants. */}
      <div className="space-y-16">
        {plantCategories.map((group) => (
          <section
            key={group.category}
            className="product-category"
            aria-labelledby={slugify(group.category)}
          >
            <div className="mb-6 border-b border-bone-300 pb-4">
              <h2
                id={slugify(group.category)}
                className="category-heading font-display text-2xl text-forest-800 sm:text-3xl"
              >
                {group.category}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-bark-600">
                {group.blurb}
              </p>
            </div>

            <div className="product-grid grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {group.plants.map((plant) => (
                <PlantCard key={plant.name} plant={plant} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

/** Turns "Air Purifying Plants" into "air-purifying-plants" for heading ids. */
function slugify(text) {
  return text.toLowerCase().replace(/\s+/g, '-')
}
