import { NavLink, Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

import { selectTotalQuantity } from '../CartSlice.jsx'
import { CartIcon, LeafIcon } from './icons.jsx'

/**
 * The shop header, shown on both the product listing and the cart page.
 *
 * The badge count is read straight from the store with a selector, so it
 * re-renders the moment any quantity anywhere changes — adding a plant,
 * pressing plus or minus on the cart page, or deleting a line. There is no
 * separate counter to keep in step.
 */
const navLinkClass = ({ isActive }) =>
  [
    'relative rounded-full px-4 py-2 text-sm font-medium transition-colors',
    isActive
      ? 'bg-forest-100 text-forest-800'
      : 'text-forest-100/80 hover:bg-white/10 hover:text-white',
  ].join(' ')

export default function Header() {
  const totalQuantity = useSelector(selectTotalQuantity)

  return (
    <header className="sticky top-0 z-50 border-b border-forest-800/60 bg-forest-900/95 backdrop-blur supports-[backdrop-filter]:bg-forest-900/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="group flex items-center gap-2.5 text-bone-50"
          aria-label="Paradise Nursery home"
        >
          <span className="rounded-full bg-forest-700 p-1.5 text-forest-200 transition-colors group-hover:bg-forest-600">
            <LeafIcon className="h-5 w-5" />
          </span>
          <span className="font-display text-lg leading-none tracking-tight sm:text-xl">
            Paradise&nbsp;Nursery
          </span>
        </Link>

        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-1 sm:gap-2">
            <li>
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/products" className={navLinkClass}>
                Plants
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  [
                    'relative ml-1 flex items-center gap-2 rounded-full py-2 pl-3 pr-4 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-forest-100 text-forest-800'
                      : 'text-forest-100/90 hover:bg-white/10 hover:text-white',
                  ].join(' ')
                }
                aria-label={`Cart, ${totalQuantity} ${
                  totalQuantity === 1 ? 'item' : 'items'
                }`}
              >
                <span className="relative">
                  <CartIcon className="h-6 w-6" />
                  {/*
                    Keyed on the count so React remounts the badge and replays
                    the pop animation on every change — a small confirmation
                    that the click registered.
                  */}
                  <span
                    key={totalQuantity}
                    data-testid="cart-count"
                    className="animate-pop absolute -right-2.5 -top-2 min-w-5 rounded-full bg-clay-500 px-1.5 py-0.5 text-center text-[11px] font-bold leading-none text-white shadow-sm ring-2 ring-forest-900"
                  >
                    {totalQuantity}
                  </span>
                </span>
                <span className="hidden sm:inline">Cart</span>
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
