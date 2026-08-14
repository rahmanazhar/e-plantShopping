import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'

import ShopLayout from './components/ShopLayout.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import AboutUs from './components/AboutUs.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import ProductList from './components/ProductList.jsx'
import CartItem from './components/CartItem.jsx'
import { ArrowRightIcon, ChevronDownIcon, LeafIcon } from './components/icons.jsx'
import { allPlants, plantCategories } from './data/plants.js'
import heroImage from './assets/monstera.jpg'

/**
 * The landing page: a full-bleed hero carrying the background photograph, the
 * company name "Welcome to Paradise Nursery", an introductory paragraph about
 * the company, and the Get Started button that shows the product list.
 *
 * The background is an imported asset rather than a hard-coded URL so Vite
 * rewrites it with the deployed base path; a hand-written "/src/assets/..."
 * string would 404 once the site is served from a subdirectory.
 */
function LandingPage() {
  const navigate = useNavigate()

  /**
   * Get Started click handler — displays the product list.
   *
   * The product listing is a route rather than a boolean toggle so that the
   * navbar, deep links and a hard refresh on /products all keep working;
   * navigate() is what "show the product list" means in that design.
   */
  const handleGetStartedClick = () => {
    navigate('/products')
  }

  /*
   * Scrolling is done imperatively rather than with an <a href="#about">.
   * The app uses HashRouter, so the URL fragment IS the route — an anchor
   * would rewrite the hash to "#about", the router would look for a route by
   * that name, find none, and redirect home. scrollIntoView leaves the hash
   * alone.
   */
  const handleReadOurStoryClick = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="landing-page bg-bone-100">
      <section
        className="landing-hero relative flex min-h-screen flex-col items-center justify-center bg-forest-950 bg-cover bg-center px-5 py-16"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        {/* Layered scrim: keeps the text readable over a busy photo while
            letting the leaves stay visible at the edges. */}
        <div
          className="absolute inset-0 bg-linear-to-br from-forest-950/92 via-forest-900/80 to-forest-950/92"
          aria-hidden="true"
        />

        <div className="landing-content animate-rise relative z-10 w-full max-w-2xl text-center">
          <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-forest-400/30 bg-forest-900/50 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-forest-200 backdrop-blur-sm">
            <LeafIcon className="h-4 w-4" />
            Est. 1998
          </span>

          <h1 className="company-name font-display text-4xl font-semibold leading-[1.08] tracking-tight text-bone-50 sm:text-5xl md:text-6xl">
            Welcome to Paradise Nursery
          </h1>

          <p className="company-tagline mx-auto mt-4 max-w-md text-base text-forest-200 sm:text-lg">
            Where every room becomes a greener place to live.
          </p>

          <p className="company-description mx-auto mt-7 max-w-xl text-[15px] leading-relaxed text-bone-200/90 sm:text-base">
            We are a family-run glasshouse on the edge of the valley, raising
            houseplants slowly and by hand. Every plant we sell is grown from
            cutting to canopy in our own soil, hardened off through a full
            season, and inspected the morning it ships — so what arrives at your
            door is already thriving, not merely surviving. From forgiving first
            plants to the statement specimens people ask about, our collection is
            chosen for the way real homes are actually lit and actually lived in.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleGetStartedClick}
              className="get-started-button group inline-flex items-center gap-2.5 rounded-full bg-clay-500 px-9 py-4 text-base font-semibold text-white shadow-lg shadow-forest-950/40 transition-all hover:-translate-y-0.5 hover:bg-clay-600 hover:shadow-xl active:translate-y-0"
            >
              Get Started
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={handleReadOurStoryClick}
              className="inline-flex items-center gap-2 rounded-full border border-forest-300/30 px-7 py-4 text-base font-medium text-forest-100 transition-colors hover:border-forest-300/60 hover:bg-white/5"
            >
              Read our story
              <ChevronDownIcon className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-6 text-sm text-forest-300/70">
            {allPlants.length} varieties across {plantCategories.length}{' '}
            collections
          </p>
        </div>
      </section>

      <AboutUs />
      <SiteFooter />
    </div>
  )
}

/**
 * Three pages.
 *
 * The landing page sits outside ShopLayout because it is a full-bleed hero
 * with its own call to action; the header belongs to the two shop pages, which
 * is exactly where the brief asks for it.
 */
export default function App() {
  return (
    <div className="app-container">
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
    </div>
  )
}
