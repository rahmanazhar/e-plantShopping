import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'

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
      <footer className="border-t border-bone-300 bg-bone-50 py-6 text-center text-sm text-bark-600">
        <p>
          Paradise Nursery — grown with care since 1998. This is a student
          project; no plants will actually be shipped.
        </p>
      </footer>
    </div>
  )
}
