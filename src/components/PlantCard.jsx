import { useDispatch, useSelector } from 'react-redux'

import { addItem, selectIsInCart } from '../CartSlice.jsx'
import { formatCurrency } from '../utils/format.js'
import { CheckIcon } from './icons.jsx'

/**
 * A single plant in the listing: thumbnail, name, price and the add button.
 *
 * The disabled state is derived from the store rather than held in local
 * component state. That matters: with a local `added` flag, removing the plant
 * on the cart page would leave this button stuck disabled forever and the
 * plant could never be re-added. Reading the store means deleting from the
 * cart re-enables the button automatically.
 */
export default function PlantCard({ plant }) {
  const dispatch = useDispatch()
  const isInCart = useSelector(selectIsInCart(plant.name))

  const handleAddToCart = () => {
    dispatch(
      addItem({ name: plant.name, image: plant.image, cost: plant.cost }),
    )
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-bone-300/70 bg-bone-50 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-forest-300 hover:shadow-lg">
      <div className="relative aspect-4/3 overflow-hidden bg-forest-100">
        <img
          src={plant.image}
          alt={plant.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute right-3 top-3 rounded-full bg-bone-50/95 px-3 py-1 text-sm font-bold text-forest-800 shadow-sm backdrop-blur-sm">
          {formatCurrency(plant.cost)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-lg leading-snug text-forest-900">
          {plant.name}
        </h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-bark-600">
          {plant.description}
        </p>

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
            'mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all',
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
