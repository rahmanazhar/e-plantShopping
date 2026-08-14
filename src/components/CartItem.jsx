import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import {
  removeItem,
  updateQuantity,
  selectCartItems,
  selectTotalQuantity,
} from '../CartSlice.jsx'
import { formatCurrency, pluralisePlants } from '../utils/format.js'
import { MinusIcon, PlusIcon, TrashIcon, ArrowRightIcon, LeafIcon } from './icons.jsx'

/**
 * The shopping cart page.
 *
 * Every number shown here — the header badge, the plant count, the cart total
 * and each line subtotal — is derived from the same `items` array in the
 * store. Nothing is cached, so pressing plus updates all of them in the same
 * render and they cannot disagree.
 */
export default function CartItem() {
  const dispatch = useDispatch()

  // The cart lines themselves: [{ name, image, cost, quantity }, ...]
  const cartItems = useSelector(selectCartItems)

  // Total number of plants in the cart, counting quantities (2 ferns = 2).
  const totalQuantity = useSelector(selectTotalQuantity)

  // Local UI state only — the "Coming Soon" notice shown after Checkout.
  const [checkoutMessage, setCheckoutMessage] = useState('')

  /**
   * Total cost of ONE cart line: this plant's unit price times how many of it
   * the shopper has chosen. Used for the per-item subtotal on each row.
   */
  const calculateTotalCost = (item) => item.cost * item.quantity

  /**
   * TOTAL CART AMOUNT — the total cost of every plant in the cart.
   *
   * Calculated from the cart lines on each render rather than being stored,
   * so it can never fall out of step with the quantities it is derived from.
   * Incrementing, decrementing or deleting anything recomputes this in the
   * same render that updates the row.
   */
  const calculateTotalAmount = () =>
    cartItems.reduce((total, item) => total + calculateTotalCost(item), 0)

  const totalCartAmount = calculateTotalAmount()

  /** Plus button — raise this plant's quantity by one. */
  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }))
  }

  /**
   * Minus button — lower this plant's quantity by one.
   * At a quantity of 1 this drops to 0, and the reducer removes the line.
   */
  const handleDecrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }))
  }

  /** Delete button — drop this plant's line entirely, whatever its quantity. */
  const handleRemove = (item) => {
    dispatch(removeItem(item.name))
  }

  /** Checkout is not built yet, so say so plainly. */
  const handleCheckout = () => {
    setCheckoutMessage('Coming Soon — online checkout opens next season!')
  }

  /** Continue Shopping returns to the listing; clear any stale notice first. */
  const handleContinueShopping = () => {
    setCheckoutMessage('')
  }

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-md rounded-2xl border border-bone-300 bg-bone-50 p-10 text-center shadow-sm">
          <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-forest-100 text-forest-600">
            <LeafIcon className="h-7 w-7" />
          </span>
          <h1 className="font-display text-2xl text-forest-900">
            Your cart is empty
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-bark-600">
            Nothing potted up yet. Have a look through the collection and pick
            something for that empty windowsill.
          </p>
          <Link
            to="/products"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-forest-700 px-6 py-3 text-sm font-semibold text-bone-50 transition-colors hover:bg-forest-800"
          >
            Continue Shopping
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-clay-600">
          Your Order
        </p>
        <h1 className="mt-2.5 font-display text-4xl leading-tight text-forest-900 sm:text-5xl">
          Shopping Cart
        </h1>
      </div>

      {/* Headline totals, stated plainly and prominently. */}
      <section
        aria-label="Cart summary"
        className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        <div className="rounded-2xl border border-forest-200 bg-forest-100/60 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest-700">
            Total number of plants
          </p>
          <p
            data-testid="total-quantity"
            className="mt-1.5 font-display text-4xl text-forest-900"
          >
            {totalQuantity}
          </p>
          <p className="mt-1 text-sm text-bark-600">
            {pluralisePlants(totalQuantity)} across {cartItems.length}{' '}
            {cartItems.length === 1 ? 'variety' : 'varieties'}
          </p>
        </div>

        <div className="rounded-2xl border border-clay-400/40 bg-clay-500/10 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay-600">
            Total cart amount
          </p>
          <p
            data-testid="total-cost"
            className="mt-1.5 font-display text-4xl text-forest-900"
          >
            {formatCurrency(totalCartAmount)}
          </p>
          <p className="mt-1 text-sm text-bark-600">
            Delivery calculated at checkout
          </p>
        </div>
      </section>

      {/* One row per plant type. */}
      <ul className="space-y-4">
        {cartItems.map((item) => (
          <li
            key={item.name}
            data-testid="cart-line"
            data-plant={item.name}
            className="flex flex-col gap-4 rounded-2xl border border-bone-300/70 bg-bone-50 p-4 shadow-sm sm:flex-row sm:items-center sm:gap-5"
          >
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              className="h-24 w-full rounded-xl object-cover sm:h-20 sm:w-20 sm:shrink-0"
            />

            <div className="min-w-0 flex-1">
              <h2 className="font-display text-lg text-forest-900">
                {item.name}
              </h2>
              <p className="mt-0.5 text-sm text-bark-600">
                <span className="font-medium text-forest-700">
                  {formatCurrency(item.cost)}
                </span>{' '}
                each
              </p>
            </div>

            {/* Quantity stepper */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 rounded-full border border-bone-300 bg-bone-100 p-1">
                <button
                  type="button"
                  onClick={() => handleDecrement(item)}
                  aria-label={`Decrease quantity of ${item.name}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-forest-800 transition-colors hover:bg-forest-200 active:scale-95"
                >
                  <MinusIcon />
                </button>
                <span
                  data-testid="line-quantity"
                  aria-live="polite"
                  className="min-w-8 text-center text-sm font-bold tabular-nums text-forest-900"
                >
                  {item.quantity}
                </span>
                <button
                  type="button"
                  onClick={() => handleIncrement(item)}
                  aria-label={`Increase quantity of ${item.name}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-forest-800 transition-colors hover:bg-forest-200 active:scale-95"
                >
                  <PlusIcon />
                </button>
              </div>

              <div className="ml-auto text-right sm:ml-0 sm:w-24">
                <p className="text-[11px] uppercase tracking-wide text-bark-600">
                  Subtotal
                </p>
                <p
                  data-testid="line-subtotal"
                  className="font-display text-lg text-forest-900"
                >
                  {formatCurrency(calculateTotalCost(item))}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleRemove(item)}
                aria-label={`Delete ${item.name} from cart`}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-bark-600 transition-colors hover:bg-clay-500/10 hover:text-clay-600 active:scale-95"
              >
                <TrashIcon className="h-[18px] w-[18px]" />
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Actions */}
      <div className="mt-9 flex flex-col gap-3 border-t border-bone-300 pt-7 sm:flex-row-reverse sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={handleCheckout}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-clay-500 px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-clay-600 active:scale-[0.99]"
        >
          Checkout
          <ArrowRightIcon className="h-4 w-4" />
        </button>

        <Link
          to="/products"
          onClick={handleContinueShopping}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-forest-700 px-8 py-3.5 text-sm font-semibold text-forest-800 transition-colors hover:bg-forest-100"
        >
          Continue Shopping
        </Link>
      </div>

      {checkoutMessage && (
        <p
          role="status"
          data-testid="checkout-message"
          className="animate-rise mt-5 rounded-xl border border-forest-300 bg-forest-100 px-5 py-4 text-center text-sm font-medium text-forest-800"
        >
          {checkoutMessage}
        </p>
      )}
    </div>
  )
}
