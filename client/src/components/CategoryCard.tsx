import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@/lib/data";

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link 
      href={`/products?category=${category.id}`}
      data-testid={`card-category-${category.id}`}
    >
      <article className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-primary/40" />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        
        <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
          <div className="transform group-hover:translate-y-[-8px] transition-transform duration-300">
            <span className="text-white/70 text-sm font-medium">
              {category.productCount} pieces
            </span>
            <h3 className="font-display text-2xl font-semibold mt-1 mb-2">
              {category.name}
            </h3>
            <p className="text-white/80 text-sm line-clamp-2">
              {category.description}
            </p>
          </div>
          
          <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-300">
            <ArrowUpRight className="w-5 h-5 text-white" />
          </div>
        </div>
      </article>
    </Link>
  );
}
