/**
 * The Paradise Nursery catalogue.
 *
 * Images are imported rather than referenced by path so that Vite fingerprints
 * them and rewrites every URL with the deployed base path
 * (/ParadiseNurseryReact/). Hand-written string paths are the usual reason
 * images vanish once a Vite app is served from a GitHub Pages subdirectory.
 */
import snakePlant from '../assets/snake-plant.jpg'
import spiderPlant from '../assets/spider-plant.jpg'
import peaceLily from '../assets/peace-lily.jpg'
import aloeVera from '../assets/aloe-vera.jpg'
import bostonFern from '../assets/boston-fern.jpg'
import englishIvy from '../assets/english-ivy.jpg'

import lavender from '../assets/lavender.jpg'
import jasmine from '../assets/jasmine.jpg'
import rosemary from '../assets/rosemary.jpg'
import mint from '../assets/mint.jpg'
import scentedGeranium from '../assets/scented-geranium.jpg'
import gardenia from '../assets/gardenia.jpg'

import zzPlant from '../assets/zz-plant.jpg'
import goldenPothos from '../assets/golden-pothos.jpg'
import monstera from '../assets/monstera.jpg'
import castIronPlant from '../assets/cast-iron-plant.jpg'
import chineseEvergreen from '../assets/chinese-evergreen.jpg'
import rubberPlant from '../assets/rubber-plant.jpg'

export const plantCategories = [
  {
    category: 'Air Purifying Plants',
    blurb:
      'Quiet workhorses that scrub the air while you get on with your day. Ideal for bedrooms, studies and stuffy corners.',
    plants: [
      {
        name: 'Snake Plant',
        image: snakePlant,
        cost: 17,
        description: 'Architectural, near-indestructible, and happy in low light.',
      },
      {
        name: 'Spider Plant',
        image: spiderPlant,
        cost: 12,
        description: 'Sends out baby plantlets you can pot up and give away.',
      },
      {
        name: 'Peace Lily',
        image: peaceLily,
        cost: 21,
        description: 'Glossy leaves and white blooms; tells you when it is thirsty.',
      },
      {
        name: 'Aloe Vera',
        image: aloeVera,
        cost: 15,
        description: 'A sunny windowsill succulent with a useful soothing gel.',
      },
      {
        name: 'Boston Fern',
        image: bostonFern,
        cost: 19,
        description: 'Feathery fronds that thrive in humid, bright-shade spots.',
      },
      {
        name: 'English Ivy',
        image: englishIvy,
        cost: 14,
        description: 'Trailing evergreen that softens shelves and mantelpieces.',
      },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    blurb:
      'Plants earning their place by scent alone. Brush past them and the whole room changes.',
    plants: [
      {
        name: 'Lavender',
        image: lavender,
        cost: 18,
        description: 'Silver foliage, purple spikes, and a calming evening scent.',
      },
      {
        name: 'Jasmine',
        image: jasmine,
        cost: 23,
        description: 'Star-shaped blooms that perfume a room after dark.',
      },
      {
        name: 'Rosemary',
        image: rosemary,
        cost: 13,
        description: 'Woody, resinous and every bit as useful in the kitchen.',
      },
      {
        name: 'Mint',
        image: mint,
        cost: 11,
        description: 'Vigorous grower best kept in its own pot — it spreads.',
      },
      {
        name: 'Scented Geranium',
        image: scentedGeranium,
        cost: 16,
        description: 'Rose-scented leaves that release fragrance at a touch.',
      },
      {
        name: 'Gardenia',
        image: gardenia,
        cost: 26,
        description: 'Waxy cream flowers with an unmistakable heady perfume.',
      },
    ],
  },
  {
    category: 'Low Maintenance Plants',
    blurb:
      'For travellers, the forgetful, and anyone who has killed a plant before. These forgive you.',
    plants: [
      {
        name: 'ZZ Plant',
        image: zzPlant,
        cost: 24,
        description: 'Waxy green spears that shrug off weeks without water.',
      },
      {
        name: 'Golden Pothos',
        image: goldenPothos,
        cost: 13,
        description: 'Marbled trailing vines that grow in almost any light.',
      },
      {
        name: 'Monstera Deliciosa',
        image: monstera,
        cost: 32,
        description: 'The split-leaf statement plant, and easier than it looks.',
      },
      {
        name: 'Cast Iron Plant',
        image: castIronPlant,
        cost: 20,
        description: 'Named for its toughness — survives deep shade and neglect.',
      },
      {
        name: 'Chinese Evergreen',
        image: chineseEvergreen,
        cost: 22,
        description: 'Patterned foliage that stays handsome in dim rooms.',
      },
      {
        name: 'Rubber Plant',
        image: rubberPlant,
        cost: 27,
        description: 'Broad burgundy-green leaves on a fast-growing upright stem.',
      },
    ],
  },
]

/** Flat list, handy for lookups and for counting the catalogue. */
export const allPlants = plantCategories.flatMap((group) => group.plants)

export default plantCategories
