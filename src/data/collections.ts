import type { CollectionName, RoomType } from '@/types';

export interface CollectionMeta {
  name: CollectionName;
  slug: string;
  tagline: string;
  description: string;
  image: string;
  palette: string[];
}

export interface RoomMeta {
  name: RoomType;
  slug: string;
  subtitle: string;
  description: string;
  image: string;
  recommendedCategories: string[];
  styleTip: string;
}

export interface CategoryTile {
  title: string;
  slug: string;
  subtitle: string;
  image: string;
  href: string;
}

export const COLLECTIONS_META: CollectionMeta[] = [
  {
    name: 'Modern Minimalism',
    slug: 'modern-minimalism',
    tagline: 'Architectural restraint in warm stone and timber',
    description:
      'Defined by clean architectural silhouettes, honed travertine surfaces, and uncluttered proportions that let natural daylight shape every room.',
    image: '/images/coffee-table-studio.webp',
    palette: ['#F8F5EF', '#D8C8B6', '#252525'],
  },
  {
    name: 'Scandinavian Living',
    slug: 'scandinavian-living',
    tagline: 'Soft European oak, organic curves, and tactile textiles',
    description:
      'Rooted in Nordic craft heritage, uniting pale European oak joinery with breathable Belgian linen and enveloping bouclé upholstery.',
    image: '/images/sofa-studio.webp',
    palette: ['#F8F5EF', '#D8C8B6', '#626B50'],
  },
  {
    name: 'Japandi Collection',
    slug: 'japandi-collection',
    tagline: 'Japanese calm meets Scandinavian warmth',
    description:
      'Low-profile proportions, fluted walnut craftsmanship, and wabi-sabi stoneware designed for quiet rituals and restorative spaces.',
    image: '/images/room-bedroom.webp',
    palette: ['#F8F5EF', '#795548', '#252525'],
  },
  {
    name: 'Contemporary Luxury',
    slug: 'contemporary-luxury',
    tagline: 'Sculptural forms, brushed brass, and rich textures',
    description:
      'Elevated statement pieces pairing smoked walnut, velvet upholstery, and hand-finished brass accents for refined urban residences.',
    image: '/images/room-dining.webp',
    palette: ['#795548', '#626B50', '#252525'],
  },
  {
    name: 'Natural Living',
    slug: 'natural-living',
    tagline: 'Untreated fibres, raw clay, and sunlit timber',
    description:
      'Celebrating honest, tactile materials—hand-knotted wool rugs, stonewashed cotton throws, terracotta lighting, and solid teak.',
    image: '/images/textiles-studio.webp',
    palette: ['#F8F5EF', '#D8C8B6', '#626B50'],
  },
  {
    name: 'Timeless Classics',
    slug: 'timeless-classics',
    tagline: 'Heirloom proportions crafted to endure decades',
    description:
      'Enduring dining tables, tailored armchairs, and archival mirrors conceived without fleeting trends in mind.',
    image: '/images/storage-studio.webp',
    palette: ['#795548', '#D8C8B6', '#252525'],
  },
];

export const ROOMS_META: RoomMeta[] = [
  {
    name: 'Living Room',
    slug: 'living-room',
    subtitle: 'Gathering spaces grounded in natural calm',
    description:
      'Anchor your living space with deep linen seating, sculptural solid wood coffee tables, layered wool rugs, and warm ambient floor lighting.',
    image: '/images/hero-living.webp',
    recommendedCategories: ['Sofas', 'Sectional Sofas', 'Coffee Tables', 'Rugs', 'Floor Lamps'],
    styleTip: 'Anchor seating on an oversized wool rug with at least the front legs resting cleanly on the weave.',
  },
  {
    name: 'Bedroom',
    slug: 'bedroom',
    subtitle: 'Restorative sanctuaries in walnut and stonewashed linen',
    description:
      'Thoughtfully proportioned low-profile beds, floating nightstands, and breathable bedding crafted to quiet the mind at the end of the day.',
    image: '/images/room-bedroom.webp',
    recommendedCategories: ['Beds', 'Bedside Tables', 'Wardrobes', 'Bedding', 'Table Lamps'],
    styleTip: 'Pair warm 2700K ceramic bedside lamps with layered oatmeal and sand linen for depth without visual clutter.',
  },
  {
    name: 'Dining Room',
    slug: 'dining-room',
    subtitle: 'Crafted timber tables for unhurried conversation',
    description:
      'Solid smoked walnut and European oak dining tables paired with ergonomic woven-cord chairs and architectural pendant illumination.',
    image: '/images/room-dining.webp',
    recommendedCategories: ['Dining Tables', 'Dining Chairs', 'Pendant Lights', 'Vases'],
    styleTip: 'Hang linear or dome pendants 75–85 cm above the tabletop to preserve clear sightlines across the table.',
  },
  {
    name: 'Home Office',
    slug: 'home-office',
    subtitle: 'Focused workspaces with tactile timber craft',
    description:
      'Minimalist writing desks, supportive leather and walnut seating, modular shelving, and glare-free task lighting for calm productivity.',
    image: '/images/room-office.webp',
    recommendedCategories: ['Office Desks', 'Accent Chairs', 'Bookshelves', 'Table Lamps'],
    styleTip: 'Position your desk perpendicular to natural daylight and ground acoustics with a flat-weave wool rug.',
  },
  {
    name: 'Outdoor Spaces',
    slug: 'outdoor-spaces',
    subtitle: 'Architectural teak and travertine for sunlit terraces',
    description:
      'Weather-seasoned Burma teak seating, honed stone tables, and hand-thrown terracotta planters built for tranquil verandas and balconies.',
    image: '/images/room-outdoor.webp',
    recommendedCategories: ['Accent Chairs', 'Side Tables', 'Planters', 'Cushions'],
    styleTip: 'Cluster terracotta planters in odd-numbered heights to soften limestone and concrete terraces.',
  },
  {
    name: 'Entryway',
    slug: 'entryway',
    subtitle: 'Poised first impressions with fluted wood and brass',
    description:
      'Slender fluted console tables, arched brass mirrors, stone catchall trays, and woven runners that welcome you home with grace.',
    image: '/images/room-entryway.webp',
    recommendedCategories: ['Console Tables', 'Mirrors', 'Decorative Objects', 'Wall Lights'],
    styleTip: 'Bounce morning light deeper into foyers by centering an oversized arched mirror above a narrow console.',
  },
];

export const HOME_CATEGORIES: CategoryTile[] = [
  {
    title: 'Sofas & Seating',
    slug: 'sofas-seating',
    subtitle: 'Linen & bouclé silhouettes',
    image: '/images/sofa-studio.webp',
    href: '/shop?category=Furniture&sub=Sofas',
  },
  {
    title: 'Tables',
    slug: 'tables',
    subtitle: 'Oak, walnut & travertine',
    image: '/images/coffee-table-studio.webp',
    href: '/shop?category=Furniture&sub=Coffee+Tables',
  },
  {
    title: 'Beds & Bedroom',
    slug: 'beds-bedroom',
    subtitle: 'Low-profile sanctuary pieces',
    image: '/images/room-bedroom.webp',
    href: '/shop?category=Furniture&sub=Beds',
  },
  {
    title: 'Chairs',
    slug: 'chairs',
    subtitle: 'Lounge, accent & dining',
    image: '/images/chair-studio.webp',
    href: '/shop?category=Furniture&sub=Accent+Chairs',
  },
  {
    title: 'Storage',
    slug: 'storage',
    subtitle: 'Sideboards, shelves & wardrobes',
    image: '/images/storage-studio.webp',
    href: '/shop?category=Furniture&sub=Bookshelves',
  },
  {
    title: 'Lighting',
    slug: 'lighting',
    subtitle: 'Brass, linen & terracotta',
    image: '/images/lighting-studio.webp',
    href: '/lighting',
  },
  {
    title: 'Rugs & Textiles',
    slug: 'rugs-textiles',
    subtitle: 'Hand-knotted wool & linen',
    image: '/images/textiles-studio.webp',
    href: '/textiles',
  },
  {
    title: 'Home Décor',
    slug: 'home-decor',
    subtitle: 'Vases, mirrors & objects',
    image: '/images/decor-studio.webp',
    href: '/home-decor',
  },
];
