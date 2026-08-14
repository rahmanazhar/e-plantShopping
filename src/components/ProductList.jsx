import { plantCategories, allPlants } from '../data/plants.js'
import PlantCard from './PlantCard.jsx'

/**
 * The product listing page.
 *
 * Plants are rendered grouped by category rather than as one flat grid, so the
 * three collections are visible as collections. The category list is driven
 * entirely by the data file — adding a fourth collection there needs no change
 * here.
 */
export default function ProductList() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      {/* A plain div, not <header>: the navbar is the page's only header
          landmark, which keeps assistive tech from announcing two. */}
      <div className="mb-12 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-clay-600">
          Our Collection
        </p>
        <h1 className="mt-2.5 font-display text-4xl leading-tight text-forest-900 sm:text-5xl">
          Plants for every corner
        </h1>
        <p className="mt-4 text-base leading-relaxed text-bark-600">
          {allPlants.length} varieties across {plantCategories.length}{' '}
          collections, all glasshouse-grown and ready to settle in. Prices
          include the nursery pot.
        </p>
      </div>

      <div className="space-y-16">
        {plantCategories.map((group) => (
          <section key={group.category} aria-labelledby={slugify(group.category)}>
            <div className="mb-6 border-b border-bone-300 pb-4">
              <h2
                id={slugify(group.category)}
                className="font-display text-2xl text-forest-800 sm:text-3xl"
              >
                {group.category}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-bark-600">
                {group.blurb}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {group.plants.map((plant) => (
                <PlantCard key={plant.name} plant={plant} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

/** Turns "Air Purifying Plants" into "air-purifying-plants" for heading ids. */
function slugify(text) {
  return text.toLowerCase().replace(/\s+/g, '-')
}
