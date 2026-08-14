import { Routes, Route, Navigate } from 'react-router-dom'

import ShopLayout from './components/ShopLayout.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import LandingPage from './components/LandingPage.jsx'
import ProductList from './components/ProductList.jsx'
import CartItem from './components/CartItem.jsx'

/**
 * Three pages.
 *
 * The landing page sits outside ShopLayout because it is a full-bleed hero
 * with its own call to action; the header belongs to the two shop pages, which
 * is exactly where the brief asks for it.
 */
export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route element={<ShopLayout />}>
          <Route path="/products" element={<ProductList />} />
          <Route path="/cart" element={<CartItem />} />
        </Route>
        {/* Anything unrecognised goes home rather than rendering blank. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
