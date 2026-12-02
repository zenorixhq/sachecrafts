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
    dimensions: "34cm × 30cm × 10cm (Strap drop 26cm)",
    care: "Gentle hand wash in cold water, dry flat",
    description:
      "Hand-crocheted in small batches with an intricate braided cable motif and a detachable purple blossom charm. Lined with unbleached muslin and an interior pocket.",
    colors: ["Oatmeal Beige", "Dusty Mauve", "Sage Olive"],
  },
  {
    id: "sc-2",
    slug: "barnabas-amigurumi-bear",
    name: "Barnabas Striped-Sweater Amigurumi Bear",
    category: "Amigurumi",
    price: 1290,
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=900&q=80",
    badge: "Handmade Gift",
    rating: 5.0,
    reviews: 28,
    inStock: true,
    yarnType: "Hypoallergenic Mercerized Cotton",
    dimensions: "24cm seated height",
    care: "Spot clean with mild soap",
    description:
      "Heirloom-quality amigurumi bear stitched with tight, child-safe tension, embroidered nose, and a cozy striped knit sweater. Stuffed with recycled polyfill.",
    colors: ["Cloud Grey & Denim", "Warm Honey", "Blush Rose"],
  },
  {
    id: "sc-3",
    slug: "burgundy-orchid-brooch",
    name: "Velvet Burgundy Orchid Hairpin & Brooch",
    category: "Wearables",
    price: 540,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80",
    badge: "New",
    rating: 4.8,
    reviews: 19,
    inStock: true,
    yarnType: "Fine Mercerized Thread",
    dimensions: "8cm × 7cm",
    care: "Keep dry; reshape petals gently by hand",
    description:
      "Delicately sculpted 3D crochet orchid with a pearl-beaded center. Doubles as a saree/hair pin or coat lapel brooch.",
    colors: ["Deep Burgundy", "Plum Rose", "Ivory Cream"],
  },
  {
    id: "sc-4",
    slug: "granny-square-coasters-set",
    name: "Botanical Granny Square Coaster Set (Set of 4)",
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
      "Vibrant floral-center granny square coasters bordered in deep teal and sage. Adds a warm, artisanal touch to your coffee table.",
    colors: ["Teal & Violet", "Terracotta & Mustard"],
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
    yarnType: "5× 50g Soft Cotton Skeins (Teal, Mustard, Rust, Sage, Cream)",
    dimensions: "Includes 3.5mm & 4.5mm rosewood-handle hooks",
    care: "Store hooks in included linen roll",
    description:
      "Everything you need to start crocheting from scratch: 5 curated yarn skeins, ergonomic hooks, stitch markers, tapestry needle, and printed beginner's stitch guide.",
    colors: ["Earth & Berry Palette", "Pastel Meadow Palette"],
  },
  {
    id: "sc-6",
    slug: "sunflower-crochet-pouch",
    name: "Sunburst Granny Coin & AirPods Pouch",
    category: "Bags & Totes",
    price: 490,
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
