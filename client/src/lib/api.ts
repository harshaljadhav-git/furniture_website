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
  slug: string;
  description: string;
  imageUrl?: string;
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

export interface InquiryData {
  customerName: string;
  email: string;
  phone: string;
  address?: string;
  productId?: string;
  customRequirements: string;
  contactMethod: "email" | "phone" | "whatsapp";
  referenceImages?: string[];
}

export async function fetchCategories(): Promise<Category[]> {
  const response = await fetch("/api/categories");
  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }
  return response.json();
}

export async function fetchProducts(filters?: {
  categoryId?: string;
  featured?: boolean;
  isNew?: boolean;
  search?: string;
}): Promise<Product[]> {
  const params = new URLSearchParams();
  if (filters?.categoryId) params.set("categoryId", filters.categoryId);
  if (filters?.featured !== undefined) params.set("featured", String(filters.featured));
  if (filters?.isNew !== undefined) params.set("isNew", String(filters.isNew));
  if (filters?.search) params.set("search", filters.search);

  const response = await fetch(`/api/products?${params}`);
  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }
  return response.json();
}

export async function fetchProductById(id: string): Promise<Product> {
  const response = await fetch(`/api/products/${id}`);
  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }
  return response.json();
}

export async function submitInquiry(data: InquiryData): Promise<void> {
  const response = await fetch("/api/inquiries", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to submit inquiry");
  }
}

export async function fetchTestimonials(): Promise<Testimonial[]> {
  const response = await fetch("/api/testimonials");
  if (!response.ok) {
    throw new Error("Failed to fetch testimonials");
  }
  return response.json();
}
