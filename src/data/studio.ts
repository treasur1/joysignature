export type HighlightFilter =
  | 'All'
  | 'Good Nails Only'
  | 'Pink Lovers'
  | 'Lashes Lovers';

export type ServiceId = 'nail-art' | 'mani-pedi' | 'eyelashes';

export interface StudioService {
  id: ServiceId;
  number: string;
  title: string;
  pricePlaceholder: string;
  summary: string;
  highlights: string[];
  note?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<HighlightFilter, 'All'>;
  serviceId: ServiceId;
  webpSrc: string;
  jpgSrc: string;
  alt: string;
  caption: string;
  finishDetail: string;
}

export const STUDIO_CONTACT = {
  brandName: 'Joy Signature',
  instagramHandle: '@joy_signature1',
  instagramUrl: 'https://www.instagram.com/joy_signature1/',
  phoneDisplay: '+234 800 000 0000',
  phoneHref: 'tel:+2348000000000',
  whatsappNumberRaw: '2348000000000',
  city: 'Lagos, Nigeria',
  addressPlaceholder: 'Lagos Studio · Exact address shared upon booking confirmation',
  hoursPlaceholder: 'Tue – Sun · 9:00 AM – 7:00 PM (By appointment)',
};

export const HIGHLIGHT_FILTERS: HighlightFilter[] = [
  'All',
  'Good Nails Only',
  'Pink Lovers',
  'Lashes Lovers',
];

export const SERVICES: StudioService[] = [
  {
    id: 'nail-art',
    number: '01',
    title: 'Nail Art and Extensions',
    pricePlaceholder: 'Starting from ₦XX,XXX',
    summary:
      'Custom sculpted acrylics, builder gel, glossy French tips, chrome finishes, and hand-detailed nail art tailored to your preferred shape and length.',
    highlights: ['Custom nail art', 'Acrylics & gel extensions', 'Classic & coloured French tips'],
  },
  {
    id: 'mani-pedi',
    number: '02',
    title: 'Manicure and Pedicure',
    pricePlaceholder: 'Starting from ₦XX,XXX',
    summary:
      'Thorough cuticle care, nail shaping, gentle exfoliation, and long-lasting polish or sheer gloss grooming for clean, healthy hands and feet.',
    highlights: ['Cuticle care & shaping', 'Gel or regular polish', 'Clean spa grooming'],
  },
  {
    id: 'eyelashes',
    number: '03',
    title: 'Eyelash Extensions',
    pricePlaceholder: 'Starting from ₦XX,XXX',
    summary:
      'Soft, lightweight lash sets customized to flatter your eye shape. Classic, hybrid, or volume menu options will be finalized with confirmed pricing.',
    highlights: ['Classic sets', 'Hybrid wispy sets', 'Full volume sets'],
    note: 'Placeholder details — confirm exact lash styles & pricing before launch.',
  },
];

export const HERO_MEDIA = {
  webpSrc: '/src/assets/images/hero_lavender_stiletto_1797837039309.webp',
  jpgSrc: '/src/assets/images/hero_lavender_stiletto_1797837039309.jpg',
  alt: 'Close-up of glossy iridescent lavender stiletto nail extensions by Joy Signature',
  label: 'Signature Lavender Stiletto Set',
};

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'lavender-stiletto',
    title: 'Lavender Pearl Stiletto',
    category: 'Good Nails Only',
    serviceId: 'nail-art',
    webpSrc: '/src/assets/images/hero_lavender_stiletto_1797837039309.webp',
    jpgSrc: '/src/assets/images/hero_lavender_stiletto_1797837039309.jpg',
    alt: 'Glossy lavender stiletto acrylic nails with subtle pearl finish against off-white linen',
    caption: 'Long sculpted stiletto extensions glazed with a soft iridescent lavender sheen.',
    finishDetail: 'Acrylic extension · Pearl chrome glaze',
  },
  {
    id: 'crimson-french',
    title: 'Cherry Red French Tips',
    category: 'Good Nails Only',
    serviceId: 'nail-art',
    webpSrc: '/src/assets/images/portfolio_red_french_1797837038768.webp',
    jpgSrc: '/src/assets/images/portfolio_red_french_1797837038768.jpg',
    alt: 'Sleek almond nails with glossy cherry red French tips over a sheer milky nude base',
    caption: 'Sharp almond silhouette with a crisp cherry-red French tip over a translucent nude base.',
    finishDetail: 'Almond gel · Glossy French tip',
  },
  {
    id: 'blush-chrome',
    title: 'Blush Chrome & Gold Leaf',
    category: 'Pink Lovers',
    serviceId: 'nail-art',
    webpSrc: '/src/assets/images/portfolio_pink_chrome_1797837039380.webp',
    jpgSrc: '/src/assets/images/portfolio_pink_chrome_1797837039380.jpg',
    alt: 'Medium coffin blush pink nails with pearl chrome shimmer and delicate rose gold foil accents',
    caption: 'Soft baby-pink medium coffin extensions finished with mirror pearl sheen and fine rose gold foil.',
    finishDetail: 'Coffin extensions · Minimal foil art',
  },
  {
    id: 'rose-pearl-art',
    title: 'Rose Jelly & Pearl 3D Art',
    category: 'Pink Lovers',
    serviceId: 'nail-art',
    webpSrc: '/src/assets/images/portfolio_rose_art_1797837040012.webp',
    jpgSrc: '/src/assets/images/portfolio_rose_art_1797837040012.jpg',
    alt: 'Translucent dusty rose almond nails decorated with dainty micro pearls and clear 3D dewdrop gel art',
    caption: 'Dusty rose jelly base dressed with hand-placed micro pearls and clear sculpted dewdrop textures.',
    finishDetail: 'Almond gel · 3D pearl detailing',
  },
  {
    id: 'clean-spa-mani',
    title: 'Sheer Milky Rose Manicure',
    category: 'Good Nails Only',
    serviceId: 'mani-pedi',
    webpSrc: '/src/assets/images/portfolio_mani_pedi_1797837039450.webp',
    jpgSrc: '/src/assets/images/portfolio_mani_pedi_1797837039450.jpg',
    alt: 'Impeccably groomed short squoval nails with clean sheer milky rose gloss manicure on a crisp white towel',
    caption: 'Precision cuticle work, balanced squoval shaping, and a breathable milky rose gloss finish.',
    finishDetail: 'Manicure & grooming · Cuticle care',
  },
  {
    id: 'wispy-volume-lashes',
    title: 'Wispy Hybrid Volume Lashes',
    category: 'Lashes Lovers',
    serviceId: 'eyelashes',
    webpSrc: '/src/assets/images/portfolio_volume_lashes_1797837040310.webp',
    jpgSrc: '/src/assets/images/portfolio_volume_lashes_1797837040310.jpg',
    alt: 'Editorial macro close-up of wispy hybrid volume eyelash extensions with natural feathered curls',
    caption: 'Feathered, lightweight curl mapping crafted for soft everyday definition or evening fullness.',
    finishDetail: 'Lash extensions · Style options TBD',
  },
];

export const TRUST_ITEMS = [
  {value: '2,050+', label: 'Instagram community'},
  {value: 'Lagos', label: 'Studio appointments'},
  {value: 'Home Visits', label: 'Travel bookings available'},
  {value: 'Nails & Lashes', label: 'Hands, feet & eye styling'},
];

export const LASH_GUIDE_PLACEHOLDERS = [
  {
    name: 'Classic Set',
    detail: 'Natural one-to-one lengthening for effortless everyday wear. Final pricing TBD.',
  },
  {
    name: 'Hybrid Set',
    detail: 'Balanced blend of single lashes and soft fans for light wispy texture. Final pricing TBD.',
  },
  {
    name: 'Volume Set',
    detail: 'Full, plush fanned coverage tailored for special occasions and bold definition. Final pricing TBD.',
  },
];
