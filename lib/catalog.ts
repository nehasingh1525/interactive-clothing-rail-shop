import type { RailGarment } from "@/components/ui/product-rail-gallery";

export type SizeOption = "XS" | "S" | "M" | "L" | "XL";

export type ProductCategory = "Tees" | "Knitwear" | "Shirts" | "Hoodies";

export interface StoreProduct extends RailGarment {
  price: number;
  category: ProductCategory;
  colorName: string;
  fabric: string;
  weight: string;
  fit: string;
  care: string[];
  sizes: SizeOption[];
  badge?: "New Arrival" | "Bestseller" | "Limited";
  rating: number;
  reviewCount: number;
  sku: string;
}

export interface LookbookCapsule {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  itemIds: string[];
  discountLabel: string;
}

export const ALL_SIZES: SizeOption[] = ["XS", "S", "M", "L", "XL"];

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: "bone-tee",
    sku: "AR-TEE-01",
    name: "Heavyweight tee · Bone",
    kind: "tee",
    category: "Tees",
    color: "#EFEBE2",
    colorName: "Raw Bone",
    price: 48,
    tag: "$48",
    badge: "Bestseller",
    description: "240 gsm organic cotton with a tonal DHxWHY embroidery on the chest.",
    details: ["240 gsm", "Regular fit", "Tonal embroidery"],
    fabric: "100% GOTS Organic Combed Cotton",
    weight: "240 gsm",
    fit: "Regular tailored block",
    care: ["Machine wash cold inside out", "Dry flat away from direct heat", "Warm iron on reverse"],
    sizes: ["XS", "S", "M", "L", "XL"],
    rating: 4.9,
    reviewCount: 142,
    image: "https://cdn.21st.dev/assets/mirror/14/1485bf44725b18fcdba71bfae54d67d648ab3bff4b24215a042c0cc4c895a2e6.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/69/69937e656430ae33d950303e0d53051273e5b02189750ef1e7429ec4bbf95e20.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/83/838468c32f16b4acba62e4601276737411156052444712ff2534fefe994a7bed.webp",
  },
  {
    id: "cc-graphic",
    sku: "AR-TEE-02",
    name: "Graphic tee · CCgather",
    kind: "tee",
    category: "Tees",
    color: "#101214",
    colorName: "Obsidian Ink",
    price: 52,
    tag: "$52",
    badge: "New Arrival",
    description: "Black tee with the CCgather wordmark printed front and back.",
    details: ["240 gsm", "Regular fit", "Screen print"],
    fabric: "100% Ring-Spun Organic Cotton",
    weight: "240 gsm",
    fit: "Regular structured drape",
    care: ["Cold gentle wash", "Do not tumble dry", "Do not iron print directly"],
    sizes: ["XS", "S", "M", "L", "XL"],
    rating: 4.8,
    reviewCount: 96,
    image: "https://cdn.21st.dev/assets/mirror/d7/d769f183472d0fd98a7aff2a643593748cd36ef9da1497d9bf6f0d87d1025a9b.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/fe/fec6f7e96b198cc5b9aad333ca2c4c10968a746d87f6dc11d9c118607b509058.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/b3/b3b6984ea94b8b8cd19fb15387e89dca457ac0f947115c2a54a33217e4fb4571.webp",
  },
  {
    id: "oxford-sky",
    sku: "AR-SHT-03",
    name: "Oxford shirt · Sky",
    kind: "shirt",
    category: "Shirts",
    color: "#A3D3EB",
    colorName: "Sky Chambray",
    price: 74,
    tag: "$74",
    description: "Pale sky oxford with a button-down collar and a tiny Maestiq embroidery.",
    details: ["Oxford cotton", "Button-down collar", "Chest pocket"],
    fabric: "100% Japanese Basketweave Oxford Cotton",
    weight: "195 gsm",
    fit: "Relaxed tailored cut",
    care: ["Machine wash 30°C", "Hang dry on wide wooden hanger", "Steam or medium iron"],
    sizes: ["XS", "S", "M", "L", "XL"],
    rating: 4.9,
    reviewCount: 74,
    image: "https://cdn.21st.dev/assets/mirror/47/470a7723cef068f81e8a4c09d1ab3f8630c61b734c2168b10f3858e45efbf31f.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/9b/9be14e5dce879756775677e2d82dadc2ad9a1690b7df2f82de360cb3600d0ee5.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/59/5984d5ca60fd1aeee7e688ec33c2219a1c537fcde90d2accab813c13985f8632.webp",
  },
  {
    id: "cardigan-olive",
    sku: "AR-KNT-04",
    name: "Knit cardigan · Olive",
    kind: "knit",
    category: "Knitwear",
    color: "#758151",
    colorName: "Moss Olive",
    price: 96,
    tag: "$96",
    badge: "Limited",
    description: "Chunky olive wool cardigan with wooden buttons and ribbed trims.",
    details: ["Lambswool", "Wooden buttons", "V-neck"],
    fabric: "80% Responsible Lambswool, 20% Recycled Polyamide",
    weight: "5-gauge heavy knit",
    fit: "Relaxed layering fit",
    care: ["Hand wash cold with wool detergent", "Reshape and dry flat", "Store folded"],
    sizes: ["S", "M", "L", "XL"],
    rating: 5.0,
    reviewCount: 58,
    image: "https://cdn.21st.dev/assets/mirror/58/581b13c5ca241c653dc94d2c8048c92a60f022cfbaaf153261076d3a6655827e.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/d9/d9178d906d37268565cf10af3431aee543aacfc73610f7fa7b0fa4758c498cb3.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/de/dee1c529600e0460413f1a9b07a29bedb7ea7dc96181fce5d9d6501231e6e45d.webp",
  },
  {
    id: "hoodie-heather",
    sku: "AR-HDY-05",
    name: "Hoodie · Maestiq",
    kind: "hoodie",
    category: "Hoodies",
    color: "#A0A5AB",
    colorName: "Atelier Heather",
    price: 88,
    tag: "$88",
    badge: "Bestseller",
    description: "Heather fleece hoodie with the Maestiq wordmark across the chest.",
    details: ["400 gsm fleece", "Kangaroo pocket", "Chest print"],
    fabric: "100% Loopback Heavyweight Cotton Fleece",
    weight: "400 gsm",
    fit: "Boxy drop-shoulder",
    care: ["Wash cold with similar colors", "Line dry to preserve fleece loft", "Do not bleach"],
    sizes: ["XS", "S", "M", "L", "XL"],
    rating: 4.9,
    reviewCount: 184,
    image: "https://cdn.21st.dev/assets/mirror/51/51750ba098dd622df46695bca781b3f0ec336a36b93b070e638cc04455def6d6.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/e7/e75c4ac8fb7f14caae756338a31f81f1437bb312b78e0d7d906e9f956e7968fa.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/a2/a2eb2463d52146c341ede6bb9f6067e917a23eb29b7b1d1d4c40ac084a01c7ce.webp",
  },
  {
    id: "sweat-lilac",
    sku: "AR-KNT-06",
    name: "Crewneck sweatshirt · Lilac",
    kind: "knit",
    category: "Hoodies",
    color: "#CCB2E0",
    colorName: "Muted Lilac",
    price: 78,
    tag: "$78",
    badge: "New Arrival",
    description: "Muted lilac fleece crewneck with a raised DHxWHY puff print.",
    details: ["400 gsm fleece", "Ribbed trims", "Puff print"],
    fabric: "100% Brushed Organic Cotton Fleece",
    weight: "400 gsm",
    fit: "Relaxed studio fit",
    care: ["Cold wash inside out", "Air dry flat", "Avoid high-heat ironing over puff print"],
    sizes: ["XS", "S", "M", "L", "XL"],
    rating: 4.7,
    reviewCount: 61,
    image: "https://cdn.21st.dev/assets/mirror/8e/8e38660e2add9637c27846d9b8d620f2abb228a5a153ccfd7b1c808b6845e1f8.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/b9/b9214a6e009ce4b3044595a51ea010c299135bab5b26775c43d7175c86e77898.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/59/591872e42b483c43c1cd08a3ac4d7d40c0b5fa2bc585a36096faded2e696e84e.webp",
  },
  {
    id: "polo-forest",
    sku: "AR-TEE-07",
    name: "Piqué polo · Forest",
    kind: "tee",
    category: "Shirts",
    color: "#185B37",
    colorName: "Deep Forest",
    price: 62,
    tag: "$62",
    description: "Forest piqué polo with a bone CCgather embroidery on the chest.",
    details: ["Piqué knit", "Two-button placket", "Embroidered"],
    fabric: "100% Long-Staple Cotton Piqué",
    weight: "230 gsm",
    fit: "Classic structured fit",
    care: ["Machine wash 30°C", "Reshape collar while damp", "Warm iron"],
    sizes: ["XS", "S", "M", "L", "XL"],
    rating: 4.8,
    reviewCount: 52,
    image: "https://cdn.21st.dev/assets/mirror/19/19fe43cb681195ae227e3164088d86a07a1b6e33cc54c6e35637374736a16894.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/e0/e095182b1a7f04e600c5662aa871b4c055c294b152586817d84e312c22f744cf.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/00/005a8e10be234bc40917f3153208b8196ba1610c53c987e39942da1f4a7cd808.webp",
  },
  {
    id: "henley-brick",
    sku: "AR-KNT-08",
    name: "Henley · Brick",
    kind: "knit",
    category: "Knitwear",
    color: "#B05139",
    colorName: "Dusty Brick",
    price: 56,
    tag: "$56",
    description: "Dusty brick henley with a three-button placket, worn in from day one.",
    details: ["Slub cotton", "Three buttons", "Long sleeve"],
    fabric: "100% Garment-Dyed Slub Jersey",
    weight: "220 gsm",
    fit: "Slim-regular sleeve",
    care: ["Machine wash cold separately", "Line dry", "Low steam"],
    sizes: ["XS", "S", "M", "L", "XL"],
    rating: 4.8,
    reviewCount: 47,
    image: "https://cdn.21st.dev/assets/mirror/84/84aa4b0e21ed11fcbc083647a607b94ee3a6c21cb66c114cfb1dad0792c15499.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/01/01c299df56a29afca8dad4a64858bd506667338bfbd0435118e6c3698c7881b3.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/9c/9ca38eeb156aae7d199d3c1ffb7947e395f77d1f094eea006c1b5fbb22352b4e.webp",
  },
  {
    id: "breton",
    sku: "AR-KNT-09",
    name: "Breton long sleeve",
    kind: "knit",
    category: "Knitwear",
    color: "#E4DFD3",
    colorName: "Bone & Ink Stripe",
    price: 58,
    tag: "$58",
    badge: "Bestseller",
    description: "Classic ink-and-bone Breton stripe with a boat neck.",
    details: ["220 gsm", "Boat neck", "Long sleeve"],
    fabric: "100% Yarn-Dyed Combed Cotton",
    weight: "220 gsm",
    fit: "Easy coastal fit",
    care: ["Machine wash cold", "Dry flat", "Steam lightly"],
    sizes: ["XS", "S", "M", "L", "XL"],
    rating: 4.9,
    reviewCount: 119,
    image: "https://cdn.21st.dev/assets/mirror/09/096002a95aba7de9c197de4cb5c78cbbe17c1677b19c547cc20c6dbef47a899c.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/74/74408a7dbb4f4fc6761ebb8d6ed93187248cddf75e1c2e70d38d04dfdd328776.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/ed/eda3afca537071a80d7d82b3f0d1055b56f1f3263c20772224bae6660bf4072c.webp",
  },
  {
    id: "oversized-ochre",
    sku: "AR-TEE-10",
    name: "Oversized tee · CCgather",
    kind: "tee",
    category: "Tees",
    color: "#DE9C31",
    colorName: "Warm Ochre",
    price: 52,
    tag: "$52",
    badge: "Limited",
    description: "Boxy ochre tee with a small chest mark and a large CCgather back print.",
    details: ["Oversized", "Dropped shoulder", "Back print"],
    fabric: "100% Heavyweight Dry-Hand Cotton",
    weight: "265 gsm",
    fit: "Boxy oversized silhouette",
    care: ["Wash cold inside out", "Do not tumble dry", "Cool iron on reverse"],
    sizes: ["XS", "S", "M", "L", "XL"],
    rating: 4.9,
    reviewCount: 83,
    image: "https://cdn.21st.dev/assets/mirror/72/7208c811f54e123dd7b1a5c1c3926f43ca832f6c4c20c45de10671ffd544409d.webp",
    backImage: "https://cdn.21st.dev/assets/mirror/d3/d356989b7bc741c5cfc934cac34983dfb24d5d6a6b6e7b8b7f6b27cd3eceae69.webp",
    sideImage: "https://cdn.21st.dev/assets/mirror/bf/bf94beeafb21f9cb21aa45057a67dc8a2e23ba95c7ac0f79dd27ba3ce4a1230c.webp",
  },
];

export const LOOKBOOK_CAPSULES: LookbookCapsule[] = [
  {
    id: "studio-monochrome",
    title: "The Studio Uniform",
    subtitle: "3-piece architectural base",
    description: "Built around 240 gsm Bone cotton, 400 gsm Heather loopback fleece, and structured Obsidian print jersey.",
    itemIds: ["bone-tee", "hoodie-heather", "cc-graphic"],
    discountLabel: "Save 15% with code RAIL15",
  },
  {
    id: "textured-autumn",
    title: "Textured Layers",
    subtitle: "Wool, slub & basketweave",
    description: "Responsible olive lambswool layered cleanly over crisp Japanese oxford and garment-dyed slub cotton.",
    itemIds: ["cardigan-olive", "oxford-sky", "henley-brick"],
    discountLabel: "Complimentary express shipping",
  },
  {
    id: "coastal-weekend",
    title: "Weekend Edit",
    subtitle: "Yarn-dyed & heavy jersey",
    description: "Classic Breton stripe meets raised puff-print lilac fleece and warm ochre boxy jersey.",
    itemIds: ["breton", "sweat-lilac", "oversized-ochre"],
    discountLabel: "Ships in 24 hours",
  },
];

export const SIZE_GUIDE_ROWS = [
  { size: "XS", chest: '36–38"', length: '26.5"', shoulder: '17.5"' },
  { size: "S", chest: '38–40"', length: '27.5"', shoulder: '18.2"' },
  { size: "M", chest: '40–42"', length: '28.5"', shoulder: '19.0"' },
  { size: "L", chest: '42–44"', length: '29.5"', shoulder: '19.8"' },
  { size: "XL", chest: '44–47"', length: '30.5"', shoulder: '20.6"' },
];

export function getProductById(id: string): StoreProduct | undefined {
  return STORE_PRODUCTS.find((item) => item.id === id);
}

/** Sibling colorways within the same category for interactive swatch switching. */
export function getProductSwatches(product: StoreProduct): StoreProduct[] {
  const peers = STORE_PRODUCTS.filter((item) => item.category === product.category);
  return peers.length > 1 ? peers : [product];
}

/** Personalized bag cross-sells prioritizing complementary categories not yet in the cart. */
export function getRecommendedProducts(cartProductIds: string[], limit = 3): StoreProduct[] {
  const inBag = new Set(cartProductIds);
  const bagCategories = new Set(
    cartProductIds
      .map((id) => getProductById(id)?.category)
      .filter((c): c is ProductCategory => Boolean(c)),
  );

  const candidates = STORE_PRODUCTS.filter((p) => !inBag.has(p.id));
  const prioritized = [
    ...candidates.filter((p) => !bagCategories.has(p.category)),
    ...candidates.filter((p) => bagCategories.has(p.category)),
  ];

  return prioritized.slice(0, limit);
}
