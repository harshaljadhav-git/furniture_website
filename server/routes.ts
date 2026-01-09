import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertInquirySchema } from "@shared/schema";
import { z } from "zod";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/categories", async (_req, res) => {
    try {
      const categories = await storage.getCategories();
      const categoriesWithCount = await Promise.all(
        categories.map(async (cat) => {
          const products = await storage.getProducts({ categoryId: cat.id });
          return {
            id: cat.id.toString(),
            name: cat.name,
            slug: cat.slug,
            description: cat.description,
            imageUrl: cat.imageUrl,
            productCount: products.length,
          };
        })
      );
      res.json(categoriesWithCount);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ error: "Failed to fetch categories" });
    }
  });

  app.get("/api/products", async (req, res) => {
    try {
      const { categoryId, featured, isNew, search } = req.query;
      
      const filters: any = {};
      if (categoryId) filters.categoryId = parseInt(categoryId as string);
      if (featured === "true") filters.featured = true;
      if (isNew === "true") filters.isNew = true;
      if (search) filters.search = search as string;

      const products = await storage.getProducts(filters);
      
      const formattedProducts = products.map((p) => ({
        id: p.id.toString(),
        name: p.name,
        description: p.description,
        category: p.categoryName.toLowerCase().replace(/\s+/g, "-"),
        priceMin: p.priceMin,
        priceMax: p.priceMax,
        dimensions: p.dimensions,
        woodType: p.woodType,
        images: p.images.map((img) => img.imageUrl),
        featured: p.featured,
        isNew: p.isNew,
      }));

      res.json(formattedProducts);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const product = await storage.getProductById(id);

      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }

      const formattedProduct = {
        id: product.id.toString(),
        name: product.name,
        description: product.description,
        category: product.categoryName.toLowerCase().replace(/\s+/g, "-"),
        priceMin: product.priceMin,
        priceMax: product.priceMax,
        dimensions: product.dimensions,
        woodType: product.woodType,
        images: product.images.map((img) => img.imageUrl),
        featured: product.featured,
        isNew: product.isNew,
      };

      res.json(formattedProduct);
    } catch (error) {
      console.error("Error fetching product:", error);
      res.status(500).json({ error: "Failed to fetch product" });
    }
  });

  app.post("/api/inquiries", async (req, res) => {
    try {
      const validatedData = insertInquirySchema.parse(req.body);
      const inquiry = await storage.createInquiry(validatedData);
      res.status(201).json(inquiry);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const validationError = fromZodError(error);
        return res.status(400).json({ error: validationError.message });
      }
      console.error("Error creating inquiry:", error);
      res.status(500).json({ error: "Failed to submit inquiry" });
    }
  });

  app.get("/api/testimonials", async (_req, res) => {
    try {
      const testimonials = await storage.getTestimonials(true);
      
      const formattedTestimonials = testimonials.map((t) => ({
        id: t.id.toString(),
        name: t.name,
        location: t.location,
        rating: t.rating,
        text: t.text,
        productPurchased: t.productPurchased,
      }));

      res.json(formattedTestimonials);
    } catch (error) {
      console.error("Error fetching testimonials:", error);
      res.status(500).json({ error: "Failed to fetch testimonials" });
    }
  });

  return httpServer;
}
