import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import SiteFooter from './SiteFooter.jsx'

/**
 * Wraps the two shop pages (products and cart) so the header is declared once
 * and is guaranteed identical on both, rather than each page rendering its own
 * copy that could drift.
 */
export default function ShopLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-bone-100">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
