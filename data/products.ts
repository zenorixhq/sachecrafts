export interface Product {
  id: string;
  slug: string;
  name: string;
  category: "Bags & Totes" | "Amigurumi" | "Home Decor" | "Wearables" | "DIY Kits";
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  yarnType: string;
  dimensions: string;
  care: string;
  description: string;
  colors: string[];
  swatches?: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: "sc-1",
    slug: "cable-knit-crochet-tote",
    name: "Meadow Cable-Stitch Crochet Tote",
    category: "Bags & Totes",
    price: 1850,
    originalPrice: 2200,
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=80",
    badge: "Bestseller",
    rating: 4.9,
    reviews: 42,
    inStock: true,
    yarnType: "100% Combed Organic Cotton Cord",
    dimensions: "34cm × 30cm × 10cm",
    care: "Gentle hand wash in cold water, dry flat",
    description:
      "Hand-crocheted in small batches with an intricate braided cable motif and a detachable purple blossom charm.",
    colors: ["Oatmeal Beige", "Dusty Mauve", "Sage Olive"],
    swatches: ["#e6dccf", "#b5838d", "#84a98c"],
  },
  {
    id: "sc-2",
    slug: "barnabas-amigurumi-bear",
    name: "Barnabas Striped-Sweater Amigurumi Bear",
    category: "Amigurumi",
    price: 1290,
    originalPrice: 1599,
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=900&q=80",
    badge: "Handmade Gift",
    rating: 5.0,
    reviews: 28,
    inStock: true,
    yarnType: "Hypoallergenic Mercerized Cotton",
    dimensions: "24cm seated height",
    care: "Spot clean with mild soap",
    description:
      "Heirloom-quality amigurumi bear stitched with tight, child-safe tension and a cozy striped knit sweater.",
    colors: ["Cloud Grey", "Warm Honey", "Blush Rose"],
    swatches: ["#adb5bd", "#e9c46a", "#f4acb7"],
  },
  {
    id: "sc-3",
    slug: "burgundy-orchid-brooch",
    name: "Velvet Burgundy Orchid Hairpin & Brooch",
    category: "Wearables",
    price: 540,
    originalPrice: 699,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80",
    badge: "New",
    rating: 4.8,
    reviews: 19,
    inStock: true,
    yarnType: "Fine Mercerized Thread",
    dimensions: "8cm × 7cm",
    care: "Keep dry; reshape petals gently by hand",
    description:
      "Delicately sculpted 3D crochet orchid with a pearl-beaded center. Doubles as a hair pin or lapel brooch.",
    colors: ["Deep Burgundy", "Plum Rose", "Ivory Cream"],
    swatches: ["#720026", "#b56576", "#faf3dd"],
  },
  {
    id: "sc-4",
    slug: "granny-square-coasters-set",
    name: "Botanical Granny Square Coaster Set (4 Pcs)",
    category: "Home Decor",
    price: 680,
    originalPrice: 820,
    image: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?auto=format&fit=crop&w=900&q=80",
    rating: 4.9,
    reviews: 31,
    inStock: true,
    yarnType: "4-Ply Organic Cotton",
    dimensions: "11cm × 11cm each",
    care: "Machine wash gentle in mesh bag",
    description:
      "Vibrant floral-center granny square coasters bordered in deep teal and sage.",
    colors: ["Teal & Violet", "Terracotta & Mustard"],
    swatches: ["#2a9d8f", "#e76f51"],
  },
  {
    id: "sc-5",
    slug: "beginners-crochet-starter-kit",
    name: "Sachecrafts Beginner's Crochet Starter Kit",
    category: "DIY Kits",
    price: 1450,
    originalPrice: 1750,
    image: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=900&q=80",
    badge: "Workshop Kit",
    rating: 5.0,
    reviews: 64,
    inStock: true,
    yarnType: "5× 50g Soft Cotton Skeins",
    dimensions: "Includes 3.5mm & 4.5mm hooks",
    care: "Store hooks in included linen roll",
    description:
      "Everything you need to start crocheting from scratch: 5 curated yarn skeins, ergonomic hooks, stitch markers, and stitch guide.",
    colors: ["Earth & Berry", "Pastel Meadow"],
    swatches: ["#ee2761", "#8ecae6", "#ffb703"],
  },
  {
    id: "sc-6",
    slug: "sunflower-crochet-pouch",
    name: "Sunburst Granny Coin & AirPods Pouch",
    category: "Bags & Totes",
    price: 490,
    originalPrice: 599,
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80",
    rating: 4.7,
    reviews: 23,
    inStock: true,
    yarnType: "100% Cotton",
    dimensions: "10cm × 9cm",
    care: "Hand wash cold",
    description:
      "Cheerful sunflower motif pouch with brass clasp, perfect for earbuds, coins, or lip balm.",
    colors: ["Sunflower Gold", "Lavender Bloom"],
    swatches: ["#ffb703", "#cdb4db"],
  },
  {
    id: "sc-7",
    slug: "pastel-bunny-amigurumi-keychain",
    name: "Kawaii Pastel Bunny Amigurumi Keychain",
    category: "Amigurumi",
    price: 349,
    originalPrice: 449,
    image: "https://images.unsplash.com/photo-1604671801908-6f0c6a092c05?auto=format&fit=crop&w=900&q=80",
    badge: "Under 499",
    rating: 4.9,
    reviews: 47,
    inStock: true,
    yarnType: "Milk Cotton Yarn",
    dimensions: "9cm height",
    care: "Spot clean",
    description:
      "Pocket-sized pastel crochet bunny with floppy ears and gold keyring.",
    colors: ["Blush Pink", "Sky Blue", "Buttercream"],
    swatches: ["#ffafcc", "#a2d2ff", "#fefae0"],
  },
  {
    id: "sc-8",
    slug: "daisy-crochet-bucket-hat",
    name: "Handmade Daisy Granny Bucket Hat",
    category: "Wearables",
    price: 999,
    originalPrice: 1299,
    image: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=900&q=80",
    badge: "Trending",
    rating: 4.8,
    reviews: 35,
    inStock: true,
    yarnType: "Breathable Combed Cotton",
    dimensions: "Free Size (56–58cm)",
    care: "Hand wash cold, dry flat",
    description:
      "Breezy summer bucket hat crafted from cheerful daisy granny squares.",
    colors: ["Sage & Cream", "Berry & Ivory"],
    swatches: ["#84a98c", "#ee2761"],
  },
  {
    id: "sc-9",
    slug: "tulip-crochet-bouquet",
    name: "Everlasting Crochet Tulip Bouquet (5 Stems)",
    category: "Home Decor",
    price: 899,
    originalPrice: 1150,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80",
    badge: "Gift Pick",
    rating: 5.0,
    reviews: 52,
    inStock: true,
    yarnType: "4-Ply Milk Cotton",
    dimensions: "32cm stem height",
    care: "Dust gently with soft brush",
    description:
      "Five hand-crocheted tulips wrapped in kraft paper and satin ribbon—flowers that never wilt.",
    colors: ["Pink & Cream", "Lavender & White", "Sunset Yellow"],
    swatches: ["#ff758f", "#cdb4db", "#ffd166"],
  },
  {
    id: "sc-10",
    slug: "desk-crochet-pen-holder",
    name: "Chunky Ribbed Crochet Desk Pen Holder",
    category: "Home Decor",
    price: 449,
    originalPrice: 599,
    image: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?auto=format&fit=crop&w=900&q=80",
    rating: 4.8,
    reviews: 18,
    inStock: true,
    yarnType: "T-Shirt Cotton Yarn",
    dimensions: "11cm × 9cm",
    care: "Spot clean",
    description:
      "Sturdy ribbed crochet organizer for your kawaii pens, hooks, and brushes.",
    colors: ["Strawberry Pink", "Matcha Green", "Cream"],
    swatches: ["#ee2761", "#95d5b2", "#f8f9fa"],
  },
];

export const CATEGORIES = [
  "All",
  "Bags & Totes",
  "Amigurumi",
  "Home Decor",
  "Wearables",
  "DIY Kits",
] as const;
