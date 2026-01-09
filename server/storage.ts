import { db } from "../db";
import { 
  users, 
  categories, 
  products, 
  productImages, 
  inquiries, 
  testimonials,
  type User, 
  type InsertUser,
  type Category,
  type InsertCategory,
  type Product,
  type InsertProduct,
  type ProductImage,
  type InsertProductImage,
  type Inquiry,
  type InsertInquiry,
  type Testimonial,
  type InsertTestimonial,
} from "@shared/schema";
import { eq, desc, and, or, sql, ilike } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getCategories(): Promise<Category[]>;
  getCategoryById(id: number): Promise<Category | undefined>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: number, category: Partial<InsertCategory>): Promise<Category | undefined>;
  deleteCategory(id: number): Promise<void>;
  
  getProducts(filters?: { categoryId?: number; featured?: boolean; isNew?: boolean; search?: string }): Promise<(Product & { images: ProductImage[]; categoryName: string })[]>;
  getProductById(id: number): Promise<(Product & { images: ProductImage[]; categoryName: string }) | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: number, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: number): Promise<void>;
  
  createProductImage(image: InsertProductImage): Promise<ProductImage>;
  deleteProductImage(id: number): Promise<void>;
  
  getInquiries(filters?: { status?: string }): Promise<Inquiry[]>;
  getInquiryById(id: number): Promise<Inquiry | undefined>;
  createInquiry(inquiry: InsertInquiry): Promise<Inquiry>;
  updateInquiryStatus(id: number, status: string, notes?: string): Promise<Inquiry | undefined>;
  
  getTestimonials(onlyPublished?: boolean): Promise<Testimonial[]>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async getCategories(): Promise<Category[]> {
    return db.select().from(categories).orderBy(categories.displayOrder);
  }

  async getCategoryById(id: number): Promise<Category | undefined> {
    const result = await db.select().from(categories).where(eq(categories.id, id)).limit(1);
    return result[0];
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    const result = await db.select().from(categories).where(eq(categories.slug, slug)).limit(1);
    return result[0];
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const result = await db.insert(categories).values(category).returning();
    return result[0];
  }

  async updateCategory(id: number, category: Partial<InsertCategory>): Promise<Category | undefined> {
    const result = await db.update(categories).set(category).where(eq(categories.id, id)).returning();
    return result[0];
  }

  async deleteCategory(id: number): Promise<void> {
    await db.delete(categories).where(eq(categories.id, id));
  }

  async getProducts(filters?: { categoryId?: number; featured?: boolean; isNew?: boolean; search?: string }): Promise<(Product & { images: ProductImage[]; categoryName: string })[]> {
    let query = db.select({
      product: products,
      categoryName: categories.name,
    })
      .from(products)
      .innerJoin(categories, eq(products.categoryId, categories.id))
      .where(eq(products.status, "published"));

    if (filters?.categoryId) {
      query = query.where(eq(products.categoryId, filters.categoryId));
    }
    if (filters?.featured !== undefined) {
      query = query.where(eq(products.featured, filters.featured));
    }
    if (filters?.isNew !== undefined) {
      query = query.where(eq(products.isNew, filters.isNew));
    }
    if (filters?.search) {
      query = query.where(
        or(
          ilike(products.name, `%${filters.search}%`),
          ilike(products.description, `%${filters.search}%`)
        )
      );
    }

    const results = await query.orderBy(desc(products.featured), desc(products.createdAt));
    
    const productIds = results.map((r: any) => r.product.id);
    const images = productIds.length > 0 
      ? await db.select().from(productImages).where(sql`${productImages.productId} = ANY(${productIds})`).orderBy(productImages.displayOrder)
      : [];

    return results.map((r: any) => ({
      ...r.product,
      categoryName: r.categoryName,
      images: images.filter((img: ProductImage) => img.productId === r.product.id),
    }));
  }

  async getProductById(id: number): Promise<(Product & { images: ProductImage[]; categoryName: string }) | undefined> {
    const result = await db.select({
      product: products,
      categoryName: categories.name,
    })
      .from(products)
      .innerJoin(categories, eq(products.categoryId, categories.id))
      .where(eq(products.id, id))
      .limit(1);

    if (!result[0]) return undefined;

    const images = await db.select().from(productImages).where(eq(productImages.productId, id)).orderBy(productImages.displayOrder);

    return {
      ...result[0].product,
      categoryName: result[0].categoryName,
      images,
    };
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const result = await db.insert(products).values(product).returning();
    return result[0];
  }

  async updateProduct(id: number, product: Partial<InsertProduct>): Promise<Product | undefined> {
    const result = await db.update(products).set(product).where(eq(products.id, id)).returning();
    return result[0];
  }

  async deleteProduct(id: number): Promise<void> {
    await db.delete(products).where(eq(products.id, id));
  }

  async createProductImage(image: InsertProductImage): Promise<ProductImage> {
    const result = await db.insert(productImages).values(image).returning();
    return result[0];
  }

  async deleteProductImage(id: number): Promise<void> {
    await db.delete(productImages).where(eq(productImages.id, id));
  }

  async getInquiries(filters?: { status?: string }): Promise<Inquiry[]> {
    let query = db.select().from(inquiries);
    
    if (filters?.status) {
      query = query.where(eq(inquiries.status, filters.status));
    }
    
    return query.orderBy(desc(inquiries.createdAt));
  }

  async getInquiryById(id: number): Promise<Inquiry | undefined> {
    const result = await db.select().from(inquiries).where(eq(inquiries.id, id)).limit(1);
    return result[0];
  }

  async createInquiry(inquiry: InsertInquiry): Promise<Inquiry> {
    const result = await db.insert(inquiries).values(inquiry).returning();
    return result[0];
  }

  async updateInquiryStatus(id: number, status: string, notes?: string): Promise<Inquiry | undefined> {
    const updateData: any = { status };
    if (notes) updateData.notes = notes;
    
    const result = await db.update(inquiries).set(updateData).where(eq(inquiries.id, id)).returning();
    return result[0];
  }

  async getTestimonials(onlyPublished = true): Promise<Testimonial[]> {
    let query = db.select().from(testimonials);
    
    if (onlyPublished) {
      query = query.where(eq(testimonials.isPublished, true));
    }
    
    return query.orderBy(desc(testimonials.createdAt));
  }

  async createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial> {
    const result = await db.insert(testimonials).values(testimonial).returning();
    return result[0];
  }
}

export const storage = new DatabaseStorage();
