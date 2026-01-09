export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  priceMin: number;
  priceMax: number;
  dimensions: string;
  woodType: string;
  images: string[];
  featured: boolean;
  isNew: boolean;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  productCount: number;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  productPurchased: string;
}

export const categories: Category[] = [
  { id: "sofas", name: "Sofas & Lounges", description: "Luxurious teak sofas crafted for comfort", productCount: 12 },
  { id: "beds", name: "Beds & Frames", description: "Solid teak bed frames for restful sleep", productCount: 8 },
  { id: "tables", name: "Dining Tables", description: "Elegant tables for family gatherings", productCount: 15 },
  { id: "chairs", name: "Chairs & Seating", description: "Beautifully carved chairs and stools", productCount: 20 },
  { id: "cabinets", name: "Cabinets & Storage", description: "Functional storage with timeless design", productCount: 10 },
  { id: "outdoor", name: "Outdoor Furniture", description: "Weather-resistant teak for your garden", productCount: 14 },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Bali Heritage Sofa",
    description: "A masterpiece of traditional craftsmanship, this three-seater sofa features hand-carved armrests with intricate floral motifs. The solid teak frame is built to last generations, while the plush cushions provide modern comfort.",
    category: "sofas",
    priceMin: 2500,
    priceMax: 3200,
    dimensions: "210cm x 85cm x 90cm",
    woodType: "Grade A Teak",
    images: ["/placeholder-sofa.jpg"],
    featured: true,
    isNew: false,
  },
  {
    id: "2",
    name: "Java King Bed Frame",
    description: "This majestic king-size bed frame showcases the natural beauty of teak wood with its warm golden hue. The headboard features subtle geometric patterns inspired by Javanese temple architecture.",
    category: "beds",
    priceMin: 3800,
    priceMax: 4500,
    dimensions: "200cm x 180cm x 120cm",
    woodType: "Aged Teak",
    images: ["/placeholder-bed.jpg"],
    featured: true,
    isNew: true,
  },
  {
    id: "3",
    name: "Sumatra Dining Table",
    description: "A stunning 8-seater dining table crafted from a single slab of reclaimed teak. Each table is unique, featuring natural edge details and the distinctive grain patterns that make teak wood so prized.",
    category: "tables",
    priceMin: 4200,
    priceMax: 5000,
    dimensions: "240cm x 100cm x 76cm",
    woodType: "Reclaimed Teak",
    images: ["/placeholder-table.jpg"],
    featured: true,
    isNew: false,
  },
  {
    id: "4",
    name: "Lombok Carved Chair",
    description: "An exquisite dining chair featuring hand-carved backrest with traditional Lombok motifs. The ergonomic design ensures comfort during long dinner conversations.",
    category: "chairs",
    priceMin: 450,
    priceMax: 600,
    dimensions: "45cm x 50cm x 95cm",
    woodType: "Premium Teak",
    images: ["/placeholder-chair.jpg"],
    featured: false,
    isNew: false,
  },
  {
    id: "5",
    name: "Flores Display Cabinet",
    description: "This elegant display cabinet combines form and function, featuring glass-paneled doors and adjustable shelving. The rich teak wood frame adds warmth to any room.",
    category: "cabinets",
    priceMin: 2800,
    priceMax: 3400,
    dimensions: "120cm x 45cm x 180cm",
    woodType: "Grade A Teak",
    images: ["/placeholder-cabinet.jpg"],
    featured: true,
    isNew: true,
  },
  {
    id: "6",
    name: "Komodo Garden Bench",
    description: "A robust outdoor bench designed to withstand the elements while maintaining its beauty. The naturally water-resistant properties of teak make this perfect for gardens and patios.",
    category: "outdoor",
    priceMin: 1200,
    priceMax: 1500,
    dimensions: "150cm x 60cm x 90cm",
    woodType: "Marine-Grade Teak",
    images: ["/placeholder-bench.jpg"],
    featured: false,
    isNew: false,
  },
  {
    id: "7",
    name: "Raja Armchair",
    description: "A statement piece for any living room, this armchair features wide armrests and a gently reclined back for ultimate relaxation. Hand-finished with natural oils.",
    category: "chairs",
    priceMin: 1800,
    priceMax: 2200,
    dimensions: "75cm x 80cm x 85cm",
    woodType: "Premium Teak",
    images: ["/placeholder-armchair.jpg"],
    featured: true,
    isNew: false,
  },
  {
    id: "8",
    name: "Nusa Coffee Table",
    description: "A minimalist coffee table with clean lines and a floating shelf design. The natural teak grain is showcased through a transparent finish.",
    category: "tables",
    priceMin: 950,
    priceMax: 1200,
    dimensions: "120cm x 60cm x 45cm",
    woodType: "Grade A Teak",
    images: ["/placeholder-coffee.jpg"],
    featured: false,
    isNew: true,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Mitchell",
    location: "Sydney, Australia",
    rating: 5,
    text: "The craftsmanship is absolutely stunning. Our dining table has become the centerpiece of our home, and we receive compliments every time we host dinner parties.",
    productPurchased: "Sumatra Dining Table",
  },
  {
    id: "2",
    name: "James Chen",
    location: "Singapore",
    rating: 5,
    text: "I've been collecting teak furniture for years, and Teak & Craft's quality surpasses everything I've seen. The attention to detail is remarkable.",
    productPurchased: "Bali Heritage Sofa",
  },
  {
    id: "3",
    name: "Priya Sharma",
    location: "Mumbai, India",
    rating: 5,
    text: "Working with their custom furniture team was a dream. They understood exactly what I wanted and delivered beyond my expectations.",
    productPurchased: "Custom Wardrobe",
  },
];
