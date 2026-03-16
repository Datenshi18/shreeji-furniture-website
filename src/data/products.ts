export interface Product {
  id: number;
  slug: string;
  name: string;
  category: string;
  description: string;
  material: string;
  images: string[];
  featured: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    slug: "oak-lounge-chair",
    name: "Oak Lounge Chair",
    category: "Chairs",
    material: "Solid oak wood, Premium Boucle Fabric",
    description: "Minimal handcrafted lounge chair with an ergonomic sloping backrest designed for profound comfort and conversational settings. The solid oak frame offers unwavering sturdiness while the boucle upholstery adds a layer of soft elegance.",
    images: ["/images/products/oak-lounge-chair-1.webp", "/images/products/oak-lounge-chair-2.webp"],
    featured: true
  },
  {
    id: 2,
    slug: "linen-sculpted-sofa",
    name: "Linen Sculpted Sofa",
    category: "Sofas",
    material: "100% Belgian Linen, Ash Wood Frame",
    description: "A masterful balance of volume and lightness, this sofa features deep seats and rounded, sculpted lines. Covered in natural Belgian linen, it invites relaxation into the heart of your living room.",
    images: ["/images/products/linen-sofa-1.webp", "/images/products/linen-sofa-2.webp"],
    featured: true
  },
  {
    id: 3,
    slug: "monolith-coffee-table",
    name: "Monolith Coffee Table",
    category: "Tables",
    material: "Travertine Marble",
    description: "Carved from a single block of natural travertine marble, the Monolith table functions as a sculptural anchor for seating arrangements. Its porous texture speaks to raw, unrefined beauty.",
    images: ["/images/products/monolith-table-1.webp"],
    featured: true
  },
  {
    id: 4,
    slug: "curved-walnut-credenza",
    name: "Curved Walnut Credenza",
    category: "Storage",
    material: "American Walnut, Brass Hardware",
    description: "Featuring soft curved edges and fluted detailing, this credenza offers spacious storage without visually weighing down the room. The rich walnut grain adds warmth to any hallway or dining space.",
    images: ["/images/products/walnut-credenza-1.webp"],
    featured: false
  },
  {
    id: 5,
    slug: "woven-cane-dining-chair",
    name: "Woven Cane Dining Chair",
    category: "Chairs",
    material: "Beech Wood, Natural Cane",
    description: "A nod to mid-century aesthetics with a contemporary twist. The breathable natural cane backrest provides a striking contrast against the dark-stained beech wood frame.",
    images: ["/images/products/cane-dining-chair-1.webp"],
    featured: false
  },
  {
    id: 6,
    slug: "arch-floor-lamp",
    name: "Arch Floor Lamp",
    category: "Lighting",
    material: "Brushed Steel, Marble Base",
    description: "An elegant sweeping arc of brushed steel anchored by a heavy marble base. This floor lamp illuminates your living space while acting as a striking architectural element.",
    images: ["/images/products/arch-lamp-1.webp"],
    featured: false
  }
];

export const getFeaturedProducts = (): Product[] => {
  return products.filter(product => product.featured);
};

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find(product => product.slug === slug);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category.toLowerCase() === category.toLowerCase());
};

export const getNewArrivals = (): Product[] => {
  // New arrivals could be the ones not featured or last few items
  return products.filter(product => !product.featured).slice(0, 3);
};

