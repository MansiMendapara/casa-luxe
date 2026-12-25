export interface FaqItem {
  question: string;
  answer: string;
  category: 'Orders & Delivery' | 'Materials & Care' | 'Customization' | 'Demonstration Notice';
}

export const FAQS: FaqItem[] = [
  {
    category: 'Demonstration Notice',
    question: 'Is CASA LUXE an active commercial storefront?',
    answer:
      'No. CASA LUXE is a portfolio e-commerce application designed and built by Mansi Mendapara to showcase luxury storefront UX, interactive furniture customization, cart and checkout workflows, and dashboard architecture. No real payments or shipments occur.',
  },
  {
    category: 'Orders & Delivery',
    question: 'How does White-Glove Delivery work in this demonstration?',
    answer:
      'During demonstration checkout, you can choose between Standard Threshold Delivery (free above ₹45,000) and White-Glove Delivery with room-of-choice placement and packaging removal. Delivery timelines shown are illustrative estimates for Indian metro PIN codes.',
  },
  {
    category: 'Orders & Delivery',
    question: 'Which cities are supported in the PIN code availability checker?',
    answer:
      'The demonstration PIN code checker recognizes major Indian metro prefixes (such as Mumbai 400xxx, Delhi NCR 110xxx/122xxx, Bengaluru 560xxx, Hyderabad 500xxx, Ahmedabad 380xxx, Pune 411xxx, and Chennai 600xxx) and returns illustrative dispatch windows for any valid 6-digit Indian PIN code.',
  },
  {
    category: 'Materials & Care',
    question: 'What woods and upholstery fabrics are featured in the catalog?',
    answer:
      'Our curated catalog highlights kiln-dried European oak, American walnut, FSC-certified Burma teak, natural travertine, Belgian stonewashed linen, textured bouclé, and hand-loomed New Zealand wool.',
  },
  {
    category: 'Materials & Care',
    question: 'How should I care for solid oak and walnut furniture?',
    answer:
      'Dust weekly with a dry, lint-free microfiber cloth. Wipe spills immediately with a slightly damp cloth and follow with a dry towel. Keep pieces away from direct harsh sunlight and heat vents to preserve natural grain patina.',
  },
  {
    category: 'Customization',
    question: 'Can I customize upholstery fabrics and wood finishes?',
    answer:
      'Yes. Eligible seating, beds, and tables support interactive fabric, color, wood finish, and size selection both on their product detail pages and inside the dedicated Furniture Customization Studio.',
  },
];

export interface PolicySection {
  heading: string;
  body: string[];
}

export const SHIPPING_POLICY: PolicySection[] = [
  {
    heading: 'Sample Policy Notice',
    body: [
      'This Shipping Policy is sample editorial content created for the CASA LUXE portfolio application and does not represent binding commercial shipping terms.',
    ],
  },
  {
    heading: 'Dispatch & Transit Windows (Illustrative)',
    body: [
      'In-stock lighting, textiles, and décor accents are modeled with 3–5 business day dispatch across serviceable Indian PIN codes.',
      'Ready-to-ship solid wood furniture and upholstered seating are modeled with 7–14 business day transit via scheduled furniture carriers. Made-to-order customized pieces reflect a 3–5 week craft lead time.',
    ],
  },
  {
    heading: 'Delivery Tiers & Assembly',
    body: [
      'Standard Threshold Delivery is complimentary on demonstration orders above ₹45,000 (₹1,500 flat fee below ₹45,000).',
      'Optional White-Glove Delivery & In-Room Assembly (₹2,500 demonstration fee) includes room placement, hardware assembly, and carton removal.',
    ],
  },
];

export const RETURN_POLICY: PolicySection[] = [
  {
    heading: 'Sample Policy Notice',
    body: [
      'This Return & Refund Policy is sample portfolio documentation for demonstration purposes only.',
    ],
  },
  {
    heading: '14-Day Demonstration Return Window',
    body: [
      'Unused décor, lighting, and textile items in original packaging are eligible within 14 days of delivery under our sample return guidelines.',
      'Custom-upholstered furniture and made-to-order pieces are crafted to individual specifications and are generally excluded from change-of-mind returns unless arriving damaged.',
    ],
  },
  {
    heading: 'Inspection & Refund Timeline',
    body: [
      'All furniture deliveries are inspected upon arrival. In a production commerce setup, approved refunds are initiated within 5–7 business days to the original payment method.',
    ],
  },
];

export const PRIVACY_POLICY: PolicySection[] = [
  {
    heading: 'Demonstration Privacy Statement',
    body: [
      'CASA LUXE runs in Demonstration Mode by default. Cart items, wishlist IDs, comparison lists, and illustrative demo orders are stored locally in your browser via LocalStorage.',
      'This application intentionally avoids collecting or storing real credit card numbers, CVVs, UPI PINs, or unencrypted passwords.',
    ],
  },
  {
    heading: 'Optional Backend Configuration',
    body: [
      'When connected to a Supabase project via environment variables, authentication and consultation submissions follow Supabase Auth and PostgreSQL Row-Level Security (RLS) policies defined in the repository.',
    ],
  },
];

export const TERMS_CONDITIONS: PolicySection[] = [
  {
    heading: 'Portfolio & Demonstration Terms',
    body: [
      'CASA LUXE — Home & Living is a non-commercial portfolio web application authored by Mansi Mendapara.',
      'All product names, SKUs, INR prices, stock counts, promotional codes, and order confirmations displayed on this site are demonstration data for software engineering and UI/UX evaluation.',
    ],
  },
  {
    heading: 'Intellectual Property',
    body: [
      'Source code is shared under the MIT License in the public GitHub repository. Original visual assets and editorial copy are included strictly for portfolio showcase.',
    ],
  },
];
