export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  featured: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Diamond Solitaire Ring",
    price: 2499,
    category: "Rings",
    description: "A stunning solitaire diamond ring featuring a brilliant-cut diamond set in 18k white gold. Perfect for engagements or special occasions.",
    image: "#fef3c7, #fbbf24",
    featured: true,
  },
  {
    id: "2",
    name: "Pearl Drop Earrings",
    price: 899,
    category: "Earrings",
    description: "Elegant freshwater pearl earrings with 14k gold settings. These timeless pieces add sophistication to any outfit.",
    image: "#f3f4f6, #d1d5db",
    featured: true,
  },
  {
    id: "3",
    name: "Emerald Tennis Bracelet",
    price: 3299,
    category: "Bracelets",
    description: "Luxurious tennis bracelet adorned with genuine emeralds and diamonds in platinum setting.",
    image: "#d1fae5, #10b981",
    featured: true,
  },
  {
    id: "4",
    name: "Gold Chain Necklace",
    price: 1599,
    category: "Necklaces",
    description: "Classic 18k yellow gold chain necklace with intricate link design. A versatile piece for everyday elegance.",
    image: "#fef3c7, #f59e0b",
    featured: true,
  },
  {
    id: "5",
    name: "Sapphire Halo Ring",
    price: 2899,
    category: "Rings",
    description: "Exquisite sapphire center stone surrounded by a halo of diamonds in white gold.",
    image: "#dbeafe, #3b82f6",
    featured: false,
  },
  {
    id: "6",
    name: "Ruby Pendant Necklace",
    price: 1899,
    category: "Necklaces",
    description: "Beautiful ruby pendant with diamond accents on a delicate gold chain.",
    image: "#fecaca, #ef4444",
    featured: false,
  },
  {
    id: "7",
    name: "Diamond Stud Earrings",
    price: 1299,
    category: "Earrings",
    description: "Classic diamond stud earrings in 14k white gold. Perfect for any occasion.",
    image: "#f3f4f6, #e5e7eb",
    featured: false,
  },
  {
    id: "8",
    name: "Rose Gold Bangle",
    price: 799,
    category: "Bracelets",
    description: "Elegant rose gold bangle with subtle engraving. A modern classic.",
    image: "#fce7f3, #ec4899",
    featured: false,
  },
  {
    id: "9",
    name: "Vintage Pearl Ring",
    price: 1199,
    category: "Rings",
    description: "Vintage-inspired pearl ring with intricate filigree work in yellow gold.",
    image: "#fef3c7, #fbbf24",
    featured: false,
  },
  {
    id: "10",
    name: "Topaz Drop Earrings",
    price: 699,
    category: "Earrings",
    description: "Stunning blue topaz earrings with sterling silver settings.",
    image: "#dbeafe, #60a5fa",
    featured: false,
  },
  {
    id: "11",
    name: "Infinity Bracelet",
    price: 599,
    category: "Bracelets",
    description: "Delicate infinity symbol bracelet in sterling silver with cubic zirconia accents.",
    image: "#f3f4f6, #9ca3af",
    featured: false,
  },
  {
    id: "12",
    name: "Heart Locket Necklace",
    price: 899,
    category: "Necklaces",
    description: "Romantic heart-shaped locket in 14k gold, perfect for keeping memories close.",
    image: "#fef3c7, #f59e0b",
    featured: false,
  },
];

export const categories = ["All", "Rings", "Necklaces", "Earrings", "Bracelets"];

export function getFeaturedProducts(): Product[] {
  return products.filter((product) => product.featured);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "All") return products;
  return products.filter((product) => product.category === category);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
