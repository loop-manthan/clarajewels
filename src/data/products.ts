import type { Product } from '../types';

const image1 = new URL('../../assets/1784046670196.png', import.meta.url).href;
const image2 = new URL('../../assets/1784046697699.png', import.meta.url).href;
const image3 = new URL('../../assets/1784046951491.png', import.meta.url).href;
const image4 = new URL('../../assets/1784047284102.png', import.meta.url).href;
const image5 = new URL('../../assets/1784047304218.png', import.meta.url).href;
const image6 = new URL('../../assets/1784047315105.png', import.meta.url).href;
const image7 = new URL('../../assets/1784047340697.png', import.meta.url).href;
const image8 = new URL('../../assets/1784047354857.png', import.meta.url).href;
const image9 = new URL('../../assets/1784047521934.png', import.meta.url).href;
const image10 = new URL('../../assets/1784047648830.png', import.meta.url).href;
const image11 = new URL('../../assets/1784047822810.png', import.meta.url).href;
const image12 = new URL('../../assets/1784047847587.png', import.meta.url).href;
const image13 = new URL('../../assets/1784047953431.png', import.meta.url).href;
const image14 = new URL('../../assets/1784048039750.png', import.meta.url).href;
const image15 = new URL('../../assets/1784048607947.png', import.meta.url).href;
const image16 = new URL('../../assets/1784048619337.png', import.meta.url).href;
const image17 = new URL('../../assets/1784048946515.png', import.meta.url).href;
const image18 = new URL('../../assets/1784048953198.png', import.meta.url).href;
const image19 = new URL('../../assets/1784049191420.png', import.meta.url).href;
const image20 = new URL('../../assets/1784049400174.png', import.meta.url).href;
const image21 = new URL('../../assets/1784049571034.png', import.meta.url).href;
const image22 = new URL('../../assets/1784049585820.png', import.meta.url).href;
const image23 = new URL('../../assets/1784049840196.png', import.meta.url).href;

export const products: Product[] = [
  {
    id: 'aurelia-cuff',
    name: 'Aurelia Earrings',
    category: 'Earrings',
    price: 1299,
    description: 'A polished earrings earrings with a clean, refined finish.',
    image: image1,
    featured: true
  },
  {
    id: 'blush-arc-set',
    name: 'Blush Arc Earrings',
    category: 'Earrings',
    price: 1599,
    description: 'A graceful earrings with a soft blush tone and neat profile.',
    image: image2,
    featured: true
  },
  {
    id: 'silver-sky-hoops',
    name: 'Silver Sky Earrings',
    category: 'Earrings',
    price: 899,
    description: 'A light everyday earrings with a bright silver finish.',
    image: image3
  },
  {
    id: 'moonlit-earrings',
    name: 'Moonlit Earrings',
    category: 'Earrings',
    price: 1399,
    description: 'A delicate earrings that sits neatly on the neckline.',
    image: image4,
    featured: true
  },
  {
    id: 'rose-sheen-ring',
    name: 'Rose Sheen Earrings',
    category: 'Earrings',
    price: 699,
    description: 'A slim earrings with a subtle blush tone and polished surface.',
    image: image5
  },
  {
    id: 'ivory-drop-earrings',
    name: 'Ivory Drop Earrings',
    category: 'Earrings',
    price: 1799,
    description: 'A longer earrings that layers easily with both casual and festive looks.',
    image: image6
  },
  {
    id: 'petal-stud-pair',
    name: 'Petal Stud Earrings',
    category: 'Earrings',
    price: 599,
    description: 'A fine earrings earrings with a soft shimmer and neat silhouette.',
    image: image7
  },
  {
    id: 'luna-bangle',
    name: 'Luna Layer Earrings',
    category: 'Earrings',
    price: 1499,
    description: 'A clean layered earrings with a quiet, premium look.',
    image: image8
  },
  {
    id: 'pearl-dusk-set',
    name: 'Pearl Dusk Earrings',
    category: 'Earrings',
    price: 1899,
    description: 'A coordinated-looking earrings with a statement silhouette.',
    image: image9,
    featured: true
  },
  {
    id: 'cora-earrings',
    name: 'Cora Earrings',
    category: 'Earrings',
    price: 999,
    description: 'A simple earrings with a polished finish and balanced weight.',
    image: image10
  },
  {
    id: 'silver-bloom-clips',
    name: 'Silver Bloom Earrings',
    category: 'Earrings',
    price: 1099,
    description: 'An elegant earrings earrings with a softly sculpted surface.',
    image: image11
  },
  {
    id: 'opal-curve-ring',
    name: 'Opal Curve Earrings',
    category: 'Earrings',
    price: 799,
    description: 'A curved earrings with a refined, modern profile.',
    image: image12
  },
  {
    id: 'velvet-glow-set',
    name: 'Velvet Glow Earrings',
    category: 'Earrings',
    price: 2099,
    description: 'A fuller earrings earrings with a rich, polished presence.',
    image: image13,
    featured: true
  },
  {
    id: 'satin-loop-earrings',
    name: 'Satin Loop Earrings',
    category: 'Earrings',
    price: 999,
    description: 'A smooth loop earrings that complements most outfits.',
    image: image14
  },
  {
    id: 'desert-rose-anklet',
    name: 'Desert Rose Earrings',
    category: 'Earrings',
    price: 749,
    description: 'A delicate earrings earrings for a soft finishing touch.',
    image: image15
  },
  {
    id: 'argent-lace-set',
    name: 'Argent Lace Earrings',
    category: 'Earrings',
    price: 2199,
    description: 'A polished earrings with a fine, lacy appearance.',
    image: image16
  },
  {
    id: 'blush-trail-earrings',
    name: 'Blush Trail Earrings',
    category: 'Earrings',
    price: 1199,
    description: 'A earrings with a neat drop that keeps the look minimal.',
    image: image17
  },
  {
    id: 'moon-silk-ring',
    name: 'Moon Silk Earrings',
    category: 'Earrings',
    price: 899,
    description: 'A clean earrings earrings with a bright silver tone.',
    image: image18
  },
  {
    id: 'calm-light-hoops',
    name: 'Calm Light Earrings',
    category: 'Earrings',
    price: 1099,
    description: 'A light earrings earrings with a versatile silhouette.',
    image: image19
  },
  {
    id: 'opal-thread-bracelet',
    name: 'Opal Thread Earrings',
    category: 'Earrings',
    price: 1299,
    description: 'A slender earrings that layers well with other pieces.',
    image: image20
  },
  {
    id: 'silk-curve-set',
    name: 'Silk Curve Earrings',
    category: 'Earrings',
    price: 2399,
    description: 'A balanced earrings with smooth, contemporary styling.',
    image: image21,
    featured: true
  },
  {
    id: 'ivory-bloom-ring',
    name: 'Ivory Bloom Earrings',
    category: 'Earrings',
    price: 699,
    description: 'A minimal earrings with a polished finish.',
    image: image22
  },
  {
    id: 'lilac-silver-set',
    name: 'Lilac Silver Earrings',
    category: 'Earrings',
    price: 1999,
    description: 'A polished earrings with a soft lilac-silver tone.',
    image: image23
  }
];