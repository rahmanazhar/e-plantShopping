import { Link } from 'react-router-dom'
import { ArrowRightIcon, LeafIcon } from './icons.jsx'
import heroImage from '../assets/monstera.jpg'

/**
 * The landing page: a full-bleed background photograph, the company name, a
 * paragraph about the business, and the call to action through to the shop.
 *
 * The background is an imported asset rather than a hard-coded URL so Vite
 * rewrites it with the deployed base path; a hand-written "/src/assets/..."
 * string would 404 once the site is served from a subdirectory.
 */
export default function LandingPage() {
  return (
    <div
      className="relative flex min-h-screen flex-col items-center justify-center bg-forest-950 bg-cover bg-center px-5 py-16"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      {/* Layered scrim: keeps the text readable over a busy photo while
          letting the leaves stay visible at the edges. */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-forest-950/92 via-forest-900/80 to-forest-950/92"
        aria-hidden="true"
      />

      <section className="animate-rise relative z-10 w-full max-w-2xl text-center">
        <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-forest-400/30 bg-forest-900/50 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-forest-200 backdrop-blur-sm">
          <LeafIcon className="h-4 w-4" />
          Est. 1998
        </span>

        <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-bone-50 sm:text-6xl md:text-7xl">
          Paradise Nursery
        </h1>

        <p className="mx-auto mt-3 max-w-md text-base text-forest-200 sm:text-lg">
          Where every room becomes a greener place to live.
        </p>

        <p className="mx-auto mt-7 max-w-xl text-[15px] leading-relaxed text-bone-200/90 sm:text-base">
          We are a family-run glasshouse on the edge of the valley, raising
          houseplants slowly and by hand. Every plant we sell is grown from
          cutting to canopy in our own soil, hardened off through a full
          season, and inspected the morning it ships — so what arrives at your
          door is already thriving, not merely surviving. From forgiving first
          plants to the statement specimens people ask about, our collection is
          chosen for the way real homes are actually lit and actually lived in.
        </p>

        <div className="mt-10">
          <Link
            to="/products"
            className="group inline-flex items-center gap-2.5 rounded-full bg-clay-500 px-9 py-4 text-base font-semibold text-white shadow-lg shadow-forest-950/40 transition-all hover:-translate-y-0.5 hover:bg-clay-600 hover:shadow-xl active:translate-y-0"
          >
            Get Started
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <p className="mt-6 text-sm text-forest-300/70">
          18 varieties across 3 collections
        </p>
      </section>
    </div>
  )
}
