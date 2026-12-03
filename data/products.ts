export interface Product {
  id: string;
  slug: string;
  name: string;
  category: "Crochet Flowers" | "Amigurumi" | "Handmade Gifts" | "DIY Kits";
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
    slug: "tulip-crochet-bouquet",
    name: "Everlasting Crochet Tulip Bouquet (5 Stems)",
    category: "Crochet Flowers",
    price: 899,
    originalPrice: 1150,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80",
    badge: "Bestseller",
    rating: 5.0,
    reviews: 52,
    inStock: true,
    yarnType: "4-Ply Milk Cotton",
    dimensions: "32cm stem height",
    care: "Dust gently with soft brush",
    description:
      "Five hand-crocheted tulips with sage-olive leaves wrapped in kraft paper and satin ribbon—flowers that never wilt.",
    colors: ["Pink & Cream", "Lavender & White", "Sunset Yellow"],
    swatches: ["#ee2761", "#8a9a6b", "#ffd166"],
  },
  {
    id: "sc-2",
    slug: "burgundy-orchid-stem",
    name: "Velvet Burgundy Crochet Orchid Pot",
    category: "Crochet Flowers",
    price: 740,
    originalPrice: 899,
    image: "/images/hero-crochet.jpg",
    badge: "New",
    rating: 4.9,
    reviews: 24,
    inStock: true,
    yarnType: "Fine Mercerized Cotton",
    dimensions: "18cm × 10cm",
    care: "Keep dry; reshape petals gently by hand",
    description:
      "Delicately sculpted 3D crochet orchid blooms nestled in a mini woven pot with olive-green foliage.",
    colors: ["Deep Burgundy", "Blush Pink", "Ivory Cream"],
    swatches: ["#720026", "#f4acb7", "#8a9a6b"],
  },
  {
    id: "sc-3",
    slug: "sunflower-crochet-stem-duo",
    name: "Sunny Crochet Sunflower & Daisy Duo",
    category: "Crochet Flowers",
    price: 520,
    originalPrice: 650,
    image: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?auto=format&fit=crop&w=900&q=80",
    rating: 4.8,
    reviews: 19,
    inStock: true,
    yarnType: "100% Organic Cotton",
    dimensions: "28cm stem height",
    care: "Spot clean only",
    description:
      "Cheerful hand-stitched sunflower and daisy stems for desk vases, car dashboards, or thoughtful gifting.",
    colors: ["Sunflower Gold", "Daisy White"],
    swatches: ["#ffb703", "#8a9a6b"],
  },
  {
    id: "sc-4",
    slug: "barnabas-amigurumi-bear",
    name: "Barnabas Striped-Sweater Amigurumi Bear",
    category: "Amigurumi",
    price: 1290,
    originalPrice: 1599,
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=900&q=80",
    badge: "Bestseller",
    rating: 5.0,
    reviews: 38,
    inStock: true,
    yarnType: "Hypoallergenic Mercerized Cotton",
    dimensions: "24cm seated height",
    care: "Spot clean with mild soap",
    description:
      "Heirloom-quality amigurumi bear stitched with tight, child-safe tension and a cozy striped knit sweater.",
    colors: ["Cloud Grey", "Olive Moss", "Blush Rose"],
    swatches: ["#adb5bd", "#8a9a6b", "#f4acb7"],
  },
  {
    id: "sc-5",
    slug: "pastel-bunny-amigurumi-keychain",
    name: "Kawaii Pastel Bunny Amigurumi Keychain",
    category: "Amigurumi",
    price: 349,
    originalPrice: 449,
    image: "/images/hero-craft-desk.jpg",
    badge: "Cute Pick",
    rating: 4.9,
    reviews: 47,
    inStock: true,
    yarnType: "Milk Cotton Yarn",
    dimensions: "9cm height",
    care: "Spot clean",
    description:
      "Pocket-sized pastel crochet bunny with floppy ears and gold keyring.",
    colors: ["Blush Pink", "Light Olive", "Buttercream"],
    swatches: ["#ffafcc", "#8a9a6b", "#fefae0"],
  },
  {
    id: "sc-6",
    slug: "cable-knit-crochet-tote",
    name: "Meadow Cable-Stitch Crochet Gift Tote",
    category: "Handmade Gifts",
    price: 1850,
    originalPrice: 2200,
    image: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=900&q=80",
    badge: "Gift Pick",
    rating: 4.9,
    reviews: 42,
    inStock: true,
    yarnType: "100% Combed Organic Cotton Cord",
    dimensions: "34cm × 30cm × 10cm",
    care: "Gentle hand wash in cold water, dry flat",
    description:
      "Hand-crocheted in small batches with an intricate braided cable motif and a detachable blossom charm.",
    colors: ["Oatmeal Beige", "Dusty Rose", "Light Olive"],
    swatches: ["#e6dccf", "#ee2761", "#8a9a6b"],
  },
  {
    id: "sc-7",
    slug: "granny-square-coasters-set",
    name: "Botanical Granny Square Coaster Gift Set (4 Pcs)",
    category: "Handmade Gifts",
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
      "Vibrant floral-center granny square coasters bordered in soft pink and olive green. Gift-boxed and ribbon-tied.",
    colors: ["Olive & Pink", "Terracotta & Cream"],
    swatches: ["#8a9a6b", "#ee2761"],
  },
  {
    id: "sc-8",
    slug: "sunflower-crochet-pouch",
    name: "Sunburst Granny Coin & AirPods Gift Pouch",
    category: "Handmade Gifts",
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
      "Cheerful sunflower motif pouch with brass clasp, perfect for earbuds, coins, or gifting.",
    colors: ["Sunflower Gold", "Olive Sage"],
    swatches: ["#ffb703", "#8a9a6b"],
  },
  {
    id: "sc-9",
    slug: "beginners-crochet-starter-kit",
    name: "Sachecrafts Beginner's Crochet Starter Kit",
    category: "DIY Kits",
    price: 1450,
    originalPrice: 1750,
    image: "/images/hero-crochet.jpg",
    badge: "Workshop Kit",
    rating: 5.0,
    reviews: 64,
    inStock: true,
    yarnType: "5× 50g Soft Cotton Skeins",
    dimensions: "Includes 3.5mm & 4.5mm hooks",
    care: "Store hooks in included linen roll",
    description:
      "Everything you need to start crocheting from scratch: 5 curated yarn skeins, ergonomic hooks, stitch markers, and stitch guide.",
    colors: ["Pink & Olive", "Pastel Meadow"],
    swatches: ["#ee2761", "#8a9a6b", "#ffb703"],
  },
];

export const CATEGORIES = [
  "All",
  "Crochet Flowers",
  "Amigurumi",
  "Handmade Gifts",
  "DIY Kits",
] as const;
