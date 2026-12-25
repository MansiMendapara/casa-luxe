import type { BlogArticle } from '@/types';

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blog-japandi-calm',
    slug: 'the-architecture-of-japandi-calm',
    title: 'The Architecture of Japandi Calm: Balancing Oak, Linen & Negative Space',
    category: 'Design Philosophy',
    readTime: '5 min read',
    publishedAt: '2026-12-04',
    author: 'CASA LUXE Editorial Studio',
    excerpt:
      'How the meeting of Japanese wabi-sabi restraint and Scandinavian warmth creates rooms that feel both grounded and effortlessly inviting.',
    coverImage: '/images/hero-living.webp',
    content: [
      'True calm in an interior rarely comes from adding more objects—it arrives when every remaining piece carries intention, honest materiality, and breathing room around it.',
      'In our Japandi curation, low-slung silhouettes allow natural daylight to travel uninterrupted across limewash walls and wide-plank oak flooring. Pair an oatmeal Belgian linen sofa with a rounded European oak coffee table to soften rectilinear architecture.',
      'When choosing accents, favor tactile contrast over bright color: matte stoneware beside oiled walnut, brushed brass next to raw travertine, and hand-loomed wool beneath bare feet.',
    ],
    featuredProductIds: ['prod-aurelia-sofa', 'prod-oslo-coffee-table', 'prod-luna-vase'],
  },
  {
    id: 'blog-material-pairing',
    slug: 'pairing-walnut-travertine-and-belgian-linen',
    title: 'Material Studies: Pairing Smoked Walnut, Honed Travertine & Belgian Linen',
    category: 'Craft & Materials',
    readTime: '4 min read',
    publishedAt: '2026-11-22',
    author: 'Mansi Mendapara · Design Notes',
    excerpt:
      'A practical guide to combining warm timber grains, porous mineral stone, and breathable upholstery in Indian homes.',
    coverImage: '/images/atelier-craft.webp',
    content: [
      'Great rooms rely on a disciplined three-material chord: one warm organic timber, one cool architectural mineral, and one soft woven textile.',
      'In warmer Indian climates, breathable Belgian linen and cotton-bouclé blends age gracefully while keeping seating cool. Grounding those pale textiles with smoked walnut joinery prevents a neutral room from feeling sterile.',
      'Introduce travertine sparingly—on a coffee table plinth, candle holder, or pedestal planter—so its natural pitting catches morning light like quiet sculpture.',
    ],
    featuredProductIds: ['prod-nordic-dining-table', 'prod-travertine-plinth', 'prod-eden-rug'],
  },
  {
    id: 'blog-lighting-layers',
    slug: 'layering-warm-light-from-morning-to-dusk',
    title: 'Layering Warm Light: Dining Pendants, Floor Lamps & Ceramic Glow',
    category: 'Styling Guides',
    readTime: '4 min read',
    publishedAt: '2026-11-08',
    author: 'CASA LUXE Editorial Studio',
    excerpt:
      'Why relying on a single overhead fixture flattens a room—and how three pools of warm 2700K light transform evening atmosphere.',
    coverImage: '/images/lighting-studio.webp',
    content: [
      'Interior atmosphere shifts dramatically after sunset. Replacing harsh overhead glare with three overlapping pools of diffused light immediately makes timber richer and linen softer.',
      'Start with an architectural focal point over the dining table, add a slender brass-and-linen floor lamp beside your reading chair, and anchor consoles or bedside tables with ceramic table lamps that cast light downward.',
    ],
    featuredProductIds: ['prod-aria-floor-lamp', 'prod-terra-pendant', 'prod-nori-table-lamp'],
  },
  {
    id: 'blog-entryway-ritual',
    slug: 'designing-an-unhurried-entryway',
    title: 'Designing an Unhurried Entryway: Consoles, Mirrors & Tactile Thresholds',
    category: 'Room Guides',
    readTime: '3 min read',
    publishedAt: '2026-10-19',
    author: 'CASA LUXE Editorial Studio',
    excerpt:
      'Simple spatial proportions to turn even a compact apartment foyer into an architectural moment of arrival.',
    coverImage: '/images/room-entryway.webp',
    content: [
      'The entryway sets the emotional cadence of a home before you even take off your shoes. A slim 38 cm fluted console leaves walkways unobstructed while creating a stage for daily essentials.',
      'Hang an arched brass mirror at eye level to reflect daylight into deeper corridors, place a travertine catchall for keys, and soften stone floors with a flat-weave jute or wool runner.',
    ],
    featuredProductIds: ['prod-milan-console', 'prod-atelier-mirror', 'prod-calder-catchall'],
  },
];
