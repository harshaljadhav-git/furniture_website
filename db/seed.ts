import { db } from "./index";
import { categories, products, productImages, testimonials } from "@shared/schema";

async function seed() {
  console.log("Seeding database...");

  const categoryData = [
    {
      name: "Sofas & Lounges",
      slug: "sofas",
      description: "Luxurious teak sofas crafted for comfort",
      displayOrder: 1,
    },
    {
      name: "Beds & Frames",
      slug: "beds",
      description: "Solid teak bed frames for restful sleep",
      displayOrder: 2,
    },
    {
      name: "Dining Tables",
      slug: "tables",
      description: "Elegant tables for family gatherings",
      displayOrder: 3,
    },
    {
      name: "Chairs & Seating",
      slug: "chairs",
      description: "Beautifully carved chairs and stools",
      displayOrder: 4,
    },
    {
      name: "Cabinets & Storage",
      slug: "cabinets",
      description: "Functional storage with timeless design",
      displayOrder: 5,
    },
    {
      name: "Outdoor Furniture",
      slug: "outdoor",
      description: "Weather-resistant teak for your garden",
      displayOrder: 6,
    },
  ];

  console.log("Creating categories...");
  const insertedCategories = await db.insert(categories).values(categoryData).returning();
  console.log(`Created ${insertedCategories.length} categories`);

  const categoryMap = insertedCategories.reduce((acc, cat) => {
    acc[cat.slug] = cat.id;
    return acc;
  }, {} as Record<string, number>);

  const productData = [
    {
      name: "Bali Heritage Sofa",
      description: "A masterpiece of traditional craftsmanship, this three-seater sofa features hand-carved armrests with intricate floral motifs. The solid teak frame is built to last generations, while the plush cushions provide modern comfort.",
      categoryId: categoryMap["sofas"],
      priceMin: 2500,
      priceMax: 3200,
      dimensions: "210cm x 85cm x 90cm",
      woodType: "Grade A Teak",
      featured: true,
      isNew: false,
      status: "published",
    },
    {
      name: "Java King Bed Frame",
      description: "This majestic king-size bed frame showcases the natural beauty of teak wood with its warm golden hue. The headboard features subtle geometric patterns inspired by Javanese temple architecture.",
      categoryId: categoryMap["beds"],
      priceMin: 3800,
      priceMax: 4500,
      dimensions: "200cm x 180cm x 120cm",
      woodType: "Aged Teak",
      featured: true,
      isNew: true,
      status: "published",
    },
    {
      name: "Sumatra Dining Table",
      description: "A stunning 8-seater dining table crafted from a single slab of reclaimed teak. Each table is unique, featuring natural edge details and the distinctive grain patterns that make teak wood so prized.",
      categoryId: categoryMap["tables"],
      priceMin: 4200,
      priceMax: 5000,
      dimensions: "240cm x 100cm x 76cm",
      woodType: "Reclaimed Teak",
      featured: true,
      isNew: false,
      status: "published",
    },
    {
      name: "Lombok Carved Chair",
      description: "An exquisite dining chair featuring hand-carved backrest with traditional Lombok motifs. The ergonomic design ensures comfort during long dinner conversations.",
      categoryId: categoryMap["chairs"],
      priceMin: 450,
      priceMax: 600,
      dimensions: "45cm x 50cm x 95cm",
      woodType: "Premium Teak",
      featured: false,
      isNew: false,
      status: "published",
    },
    {
      name: "Flores Display Cabinet",
      description: "This elegant display cabinet combines form and function, featuring glass-paneled doors and adjustable shelving. The rich teak wood frame adds warmth to any room.",
      categoryId: categoryMap["cabinets"],
      priceMin: 2800,
      priceMax: 3400,
      dimensions: "120cm x 45cm x 180cm",
      woodType: "Grade A Teak",
      featured: true,
      isNew: true,
      status: "published",
    },
    {
      name: "Komodo Garden Bench",
      description: "A robust outdoor bench designed to withstand the elements while maintaining its beauty. The naturally water-resistant properties of teak make this perfect for gardens and patios.",
      categoryId: categoryMap["outdoor"],
      priceMin: 1200,
      priceMax: 1500,
      dimensions: "150cm x 60cm x 90cm",
      woodType: "Marine-Grade Teak",
      featured: false,
      isNew: false,
      status: "published",
    },
    {
      name: "Raja Armchair",
      description: "A statement piece for any living room, this armchair features wide armrests and a gently reclined back for ultimate relaxation. Hand-finished with natural oils.",
      categoryId: categoryMap["chairs"],
      priceMin: 1800,
      priceMax: 2200,
      dimensions: "75cm x 80cm x 85cm",
      woodType: "Premium Teak",
      featured: true,
      isNew: false,
      status: "published",
    },
    {
      name: "Nusa Coffee Table",
      description: "A minimalist coffee table with clean lines and a floating shelf design. The natural teak grain is showcased through a transparent finish.",
      categoryId: categoryMap["tables"],
      priceMin: 950,
      priceMax: 1200,
      dimensions: "120cm x 60cm x 45cm",
      woodType: "Grade A Teak",
      featured: false,
      isNew: true,
      status: "published",
    },
  ];

  console.log("Creating products...");
  const insertedProducts = await db.insert(products).values(productData).returning();
  console.log(`Created ${insertedProducts.length} products`);

  const testimonialData = [
    {
      name: "Sarah Mitchell",
      location: "Sydney, Australia",
      rating: 5,
      text: "The craftsmanship is absolutely stunning. Our dining table has become the centerpiece of our home, and we receive compliments every time we host dinner parties.",
      productPurchased: "Sumatra Dining Table",
      isPublished: true,
    },
    {
      name: "James Chen",
      location: "Singapore",
      rating: 5,
      text: "I've been collecting teak furniture for years, and Teak & Craft's quality surpasses everything I've seen. The attention to detail is remarkable.",
      productPurchased: "Bali Heritage Sofa",
      isPublished: true,
    },
    {
      name: "Priya Sharma",
      location: "Mumbai, India",
      rating: 5,
      text: "Working with their custom furniture team was a dream. They understood exactly what I wanted and delivered beyond my expectations.",
      productPurchased: "Custom Wardrobe",
      isPublished: true,
    },
  ];

  console.log("Creating testimonials...");
  const insertedTestimonials = await db.insert(testimonials).values(testimonialData).returning();
  console.log(`Created ${insertedTestimonials.length} testimonials`);

  console.log("Database seeded successfully!");
}

seed()
  .catch((error) => {
    console.error("Error seeding database:", error);
    process.exit(1);
  })
  .finally(() => {
    process.exit(0);
  });
