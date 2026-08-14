import { createSlice } from '@reduxjs/toolkit'

/**
 * The cart is the single source of truth for everything the UI shows about
 * a shopper's selection.
 *
 * It deliberately stores ONLY what cannot be recomputed: which plants were
 * chosen and how many of each. Totals (item count, cart value, per-line
 * subtotals) are derived at render time instead of being kept in state, so
 * there is no second copy of the truth that can drift out of sync with the
 * first. The header badge and the cart page therefore cannot disagree.
 *
 * Each entry looks like: { name, image, cost, quantity }
 * `name` doubles as the identity of a line item — plant names are unique
 * across the catalogue.
 */
export const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    /**
     * Add a plant to the cart. Adding a plant that is already present bumps
     * its quantity rather than creating a duplicate line, which keeps the
     * cart page showing one row per plant type as the spec requires.
     */
    addItem: (state, action) => {
      const { name, image, cost } = action.payload
      const existing = state.items.find((item) => item.name === name)

      if (existing) {
        existing.quantity += 1
      } else {
        state.items.push({ name, image, cost, quantity: 1 })
      }
    },

    /**
     * Remove a plant's line from the cart entirely, whatever its quantity.
     * Payload is the plant name.
     */
    removeItem: (state, action) => {
      state.items = state.items.filter((item) => item.name !== action.payload)
    },

    /**
     * Set an explicit quantity for one plant.
     *
     * Design decision: a quantity of zero or less removes the line instead of
     * leaving a dead "0 x Snake Plant" row in the cart. That makes the minus
     * button feel natural at quantity 1 — one more click and the plant is
     * gone — while the explicit delete button remains the fast path for
     * dropping a large quantity at once.
     *
     * The trade-off is that a shopper can lose a line by clicking minus one
     * time too many. The alternative (clamping at 1 and forcing an explicit
     * delete) protects against that but strands users who expect minus to
     * eventually empty the row. For a small cart like this one, the extra
     * click costs more than the rare mis-click.
     */
    updateQuantity: (state, action) => {
      const { name, quantity } = action.payload
      const existing = state.items.find((item) => item.name === name)

      if (!existing) return

      if (quantity <= 0) {
        state.items = state.items.filter((item) => item.name !== name)
      } else {
        existing.quantity = quantity
      }
    },
  },
})

export const { addItem, removeItem, updateQuantity } = CartSlice.actions

/* ---------------------------------------------------------------------- *
 * Selectors — the derived values described above. Keeping them beside the
 * slice means every component computes totals the same way.
 * ---------------------------------------------------------------------- */

export const selectCartItems = (state) => state.cart.items

/** Total number of individual plants, counting quantities (2 ferns = 2). */
export const selectTotalQuantity = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0)

/** Total value of the cart in dollars. */
export const selectTotalCost = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.cost * item.quantity, 0)

/** Whether a given plant is already in the cart — drives the disabled button. */
export const selectIsInCart = (name) => (state) =>
  state.cart.items.some((item) => item.name === name)

export default CartSlice.reducer
