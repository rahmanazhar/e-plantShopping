import { allPlants, plantCategories } from '../data/plants.js'
import {
  SproutIcon,
  HeartIcon,
  BoxIcon,
  MapPinIcon,
  ClockIcon,
  MailIcon,
  LeafIcon,
} from './icons.jsx'

/**
 * About Us — details about the company: who we are, our mission, the services
 * we offer, how the plants are grown, and where to find us.
 *
 * Structure note: the root element is a <div className="about-us-container">
 * and the introductory copy is a series of <p> elements carrying explicit
 * about-us-* class names. Those class names are semantic hooks kept stable on
 * purpose; the Tailwind utilities that follow them in each className do the
 * actual styling, so the two can coexist without either interfering.
 *
 * The component makes no layout assumptions of its own, so it can sit beneath
 * the landing-page hero as it does today or be dropped into its own route
 * without modification.
 *
 * The catalogue numbers are read from the data file rather than typed in, so
 * the copy cannot quietly go stale when a plant or a category is added.
 */

const FACTS = [
  { value: '1998', label: 'Family-run since' },
  { value: `${allPlants.length}`, label: 'Varieties in stock' },
  { value: `${plantCategories.length}`, label: 'Curated collections' },
  { value: '30 days', label: 'Settle-in guarantee' },
]

const PRINCIPLES = [
  {
    icon: SproutIcon,
    title: 'Propagated here, not bought in',
    body: 'Every plant on the bench started as a cutting or a division in our own glasshouse. Nothing is bought in at the last minute and relabelled — we know exactly how old each plant is and what it has been through.',
  },
  {
    icon: HeartIcon,
    title: 'Hardened off, never forced',
    body: 'Forced growth looks impressive for a fortnight and then collapses in a real living room. Ours are grown at their own pace through a full season, in peat-free compost, so they arrive already used to ordinary conditions.',
  },
  {
    icon: BoxIcon,
    title: 'Inspected the morning it ships',
    body: 'Each order is checked leaf by leaf on the day it leaves us, wrapped in recycled paper and packed into moulded pulp trays. No plastic sleeves, no polystyrene, nothing you have to feel guilty about binning.',
  },
]

const VISIT = [
  { icon: MapPinIcon, label: 'Find us', lines: ['Glasshouse Nine, Marden Valley Road', 'Ashcombe, Devon'] },
  { icon: ClockIcon, label: 'Opening hours', lines: ['Wednesday to Sunday, 9am – 5pm', 'Closed Monday and Tuesday'] },
  { icon: MailIcon, label: 'Say hello', lines: ['hello@paradisenursery.example', 'We reply within two working days'] },
]

export default function AboutUs() {
  return (
    <div
      id="about"
      role="region"
      aria-labelledby="about-heading"
      className="about-us-container scroll-mt-8 bg-bone-100 px-5 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        {/* --- Who we are, our mission, our services --- */}
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-forest-100 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest-700">
            <LeafIcon className="h-3.5 w-3.5" />
            About Us
          </span>

          <h2
            id="about-heading"
            className="about-us-heading mt-5 font-display text-3xl leading-tight text-forest-900 sm:text-4xl"
          >
            About Paradise Nursery
          </h2>

          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-bark-600 sm:text-base">
            <p className="about-us-description">
              Welcome to Paradise Nursery. We are a family-run glasshouse that has been growing
              houseplants by hand on the same three acres since 1998. We began
              when Ada and Tom Whitlock took over a derelict Victorian
              glasshouse at the top of the Marden valley and spent two winters
              re-glazing it themselves. They started with a single bench of
              spider plants and a stubborn conviction that a houseplant should
              be sold ready to live in a house — not straight out of a heated
              production shed with six weeks of decline ahead of it.
            </p>

            <p className="about-us-mission">
              Our mission is to bring the calm of living greenery into every
              home, and to do it honestly. That means selling only plants we
              have raised ourselves and would keep on our own windowsills,
              telling customers plainly which plants suit their light and their
              habits, and growing in peat-free compost so that a greener living
              room never comes at the cost of a damaged peatland. We would
              rather sell you one plant that thrives for a decade than four
              that look impressive for a month.
            </p>

            <p className="about-us-services">
              Our services cover everything from choosing a plant to keeping it
              alive. We offer {allPlants.length} varieties across{' '}
              {plantCategories.length} curated collections — air-purifying,
              aromatic and low-maintenance — with nationwide plastic-free
              delivery and a 30-day settle-in guarantee on every order. We also
              provide repotting and plant-health clinics at the glasshouse,
              seasonal care guides written for real homes rather than
              greenhouses, and free advice by email for as long as you own the
              plant.
            </p>

            <p className="about-us-content">
              Nearly three decades on, the nursery is still family-run. We
              propagate almost everything we sell from our own mother stock and
              grow on at ambient temperature through a full season. It makes us
              slower than the wholesalers and it means we sell out of things.
              We have decided we are fine with both.
            </p>
          </div>
        </div>

        {/* --- Numbers --- */}
        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-bone-300 bg-bone-300 sm:grid-cols-4">
          {FACTS.map((fact) => (
            <div key={fact.label} className="bg-bone-50 px-5 py-6 text-center">
              <dt className="sr-only">{fact.label}</dt>
              <dd>
                <span className="block font-display text-3xl text-forest-800">
                  {fact.value}
                </span>
                <span className="mt-1 block text-xs uppercase tracking-[0.12em] text-bark-600">
                  {fact.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>

        {/* --- How we work --- */}
        <div className="mt-16">
          <h3 className="font-display text-2xl text-forest-900">How we grow</h3>
          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PRINCIPLES.map(({ icon: Icon, title, body }) => (
              <article
                key={title}
                className="rounded-2xl border border-bone-300/70 bg-bone-50 p-6 shadow-sm"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-100 text-forest-700">
                  <Icon className="h-5 w-5" />
                </span>
                <h4 className="mt-4 font-display text-lg leading-snug text-forest-900">
                  {title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-bark-600">
                  {body}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* --- Visit --- */}
        <div className="mt-16 rounded-2xl bg-forest-900 px-6 py-9 sm:px-10 sm:py-11">
          <h3 className="font-display text-2xl text-bone-50">
            Come and see the glasshouse
          </h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-forest-200">
            The benches are open to visitors most of the week. Bring a plant
            that is struggling and someone will usually take a look at it for
            you.
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-3">
            {VISIT.map(({ icon: Icon, label, lines }) => (
              <div key={label}>
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest-300">
                  <Icon className="h-4 w-4" />
                  {label}
                </dt>
                <dd className="mt-2 space-y-0.5 text-sm leading-relaxed text-bone-200">
                  {lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
