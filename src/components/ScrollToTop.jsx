import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Single-page apps keep the scroll position when the route changes, which
 * lands you halfway down the cart page after clicking a link from the bottom
 * of the product list. This resets it on every navigation.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return null
}
