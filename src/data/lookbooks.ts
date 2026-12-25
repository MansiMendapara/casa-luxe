import type { LookbookScene } from '@/types';

export const LOOKBOOK_SCENES: LookbookScene[] = [
  {
    id: 'look-sunlit-living',
    slug: 'sunlit-japandi-living',
    title: 'The Sunlit Japandi Living Room',
    roomType: 'Living Room',
    style: 'Japandi',
    description:
      'Morning light washes over oatmeal Belgian linen, pale European oak, and sculptural ceramics in this serene gathering space.',
    image: '/images/hero-living.webp',
    bundleDiscountPercent: 10,
    hotspots: [
      {
        id: 'hs-sofa',
        productId: 'prod-aurelia-sofa',
        xPercent: 36,
        yPercent: 66,
        note: 'Deep oatmeal linen seating',
      },
      {
        id: 'hs-coffee-table',
        productId: 'prod-oslo-coffee-table',
        xPercent: 57,
        yPercent: 76,
        note: 'Solid European oak plinth',
      },
      {
        id: 'hs-chair',
        productId: 'prod-solstice-chair',
        xPercent: 78,
        yPercent: 66,
        note: 'Sculpted bouclé lounge chair',
      },
      {
        id: 'hs-vase',
        productId: 'prod-luna-vase',
        xPercent: 60,
        yPercent: 65,
        note: 'Hand-thrown stoneware vessel',
      },
      {
        id: 'hs-rug',
        productId: 'prod-eden-rug',
        xPercent: 35,
        yPercent: 86,
        note: 'Hand-knotted wool area rug',
      },
    ],
  },
  {
    id: 'look-serene-bedroom',
    slug: 'serene-walnut-bedroom',
    title: 'The Serene Walnut & Linen Sanctuary',
    roomType: 'Bedroom',
    style: 'Japandi',
    description:
      'Grounded low-profile walnut joinery paired with stonewashed ivory bedding and warm bedside ceramic lamps.',
    image: '/images/room-bedroom.webp',
    bundleDiscountPercent: 10,
    hotspots: [
      {
        id: 'hs-bed',
        productId: 'prod-kyoto-bed',
        xPercent: 50,
        yPercent: 63,
        note: 'Low-profile walnut platform',
      },
      {
        id: 'hs-bedside',
        productId: 'prod-koto-nightstand',
        xPercent: 25,
        yPercent: 65,
        note: 'Floating walnut bedside table',
      },
      {
        id: 'hs-lamp',
        productId: 'prod-nori-table-lamp',
        xPercent: 25,
        yPercent: 53,
        note: 'Warm ceramic table lamp',
      },
      {
        id: 'hs-bedding',
        productId: 'prod-sand-duvet-set',
        xPercent: 52,
        yPercent: 72,
        note: 'Stonewashed Belgian linen',
      },
    ],
  },
  {
    id: 'look-nordic-dining',
    slug: 'nordic-walnut-dining',
    title: 'The Nordic Smoked Walnut Dining Room',
    roomType: 'Dining Room',
    style: 'Scandinavian',
    description:
      'Architectural dining proportions anchored by smoked walnut timber, woven paper-cord seating, and matte terracotta illumination.',
    image: '/images/room-dining.webp',
    bundleDiscountPercent: 10,
    hotspots: [
      {
        id: 'hs-dining-table',
        productId: 'prod-nordic-dining-table',
        xPercent: 48,
        yPercent: 63,
        note: 'Solid smoked walnut table',
      },
      {
        id: 'hs-dining-chair',
        productId: 'prod-wishbone-chair',
        xPercent: 31,
        yPercent: 73,
        note: 'Oak & woven cord dining chair',
      },
      {
        id: 'hs-pendant',
        productId: 'prod-terra-pendant',
        xPercent: 55,
        yPercent: 32,
        note: 'Matte terracotta & brass pendant',
      },
      {
        id: 'hs-vessel',
        productId: 'prod-sora-vessel',
        xPercent: 58,
        yPercent: 53,
        note: 'Speckled stoneware centerpiece',
      },
    ],
  },
];
