import type { RoomBundle } from '@/types';

export const ROOM_BUNDLES: RoomBundle[] = [
  {
    id: 'bundle-modern-living',
    slug: 'modern-living-room',
    title: 'Modern Living Room Suite',
    roomType: 'Living Room',
    style: 'Modern',
    description:
      'A complete architectural living room pairing our signature Aurelia Linen Sofa with solid European oak tables, a sculpted bouclé chair, and a hand-knotted wool rug.',
    image: '/images/hero-living.webp',
    productIds: [
      'prod-aurelia-sofa',
      'prod-oslo-coffee-table',
      'prod-solstice-chair',
      'prod-eden-rug',
      'prod-luna-vase',
    ],
    discountPercent: 12,
  },
  {
    id: 'bundle-scandinavian-bedroom',
    slug: 'scandinavian-bedroom',
    title: 'Scandinavian Bedroom Sanctuary',
    roomType: 'Bedroom',
    style: 'Scandinavian',
    description:
      'Restorative warmth crafted around the Kyoto Japandi Bed, paired walnut nightstands, stonewashed Belgian linen bedding, and ceramic bedside lamps.',
    image: '/images/room-bedroom.webp',
    productIds: [
      'prod-kyoto-bed',
      'prod-koto-nightstand',
      'prod-nori-table-lamp',
      'prod-sand-duvet-set',
      'prod-plaster-art',
    ],
    discountPercent: 10,
  },
  {
    id: 'bundle-japandi-office',
    slug: 'japandi-home-office',
    title: 'Japandi Home Office Studio',
    roomType: 'Home Office',
    style: 'Japandi',
    description:
      'Focused tactile craft featuring a solid oak writing desk, tan leather and walnut chair, modular shelving, and warm task lighting.',
    image: '/images/room-office.webp',
    productIds: [
      'prod-sora-desk',
      'prod-verona-armchair',
      'prod-atelier-bookshelf',
      'prod-solis-table-lamp',
    ],
    discountPercent: 10,
  },
  {
    id: 'bundle-luxury-dining',
    slug: 'luxury-dining-room',
    title: 'Luxury Dining Room Collection',
    roomType: 'Dining Room',
    style: 'Contemporary',
    description:
      'Gather in unhurried comfort around the Nordic Walnut Dining Table with sculpted oak dining chairs, terracotta pendant illumination, and stoneware.',
    image: '/images/room-dining.webp',
    productIds: [
      'prod-nordic-dining-table',
      'prod-wishbone-chair',
      'prod-terra-pendant',
      'prod-sora-vessel',
    ],
    discountPercent: 12,
  },
  {
    id: 'bundle-minimalist-apartment',
    slug: 'minimalist-apartment',
    title: 'Minimalist Apartment Edit',
    roomType: 'Entryway',
    style: 'Minimalist',
    description:
      'Space-smart architectural essentials uniting a fluted walnut console, arched brass mirror, compact lounge seating, and layered ambient light.',
    image: '/images/room-entryway.webp',
    productIds: [
      'prod-milan-console',
      'prod-atelier-mirror',
      'prod-siena-chair',
      'prod-aria-floor-lamp',
      'prod-calder-catchall',
    ],
    discountPercent: 15,
  },
];
