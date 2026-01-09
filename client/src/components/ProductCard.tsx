import { Link } from "wouter";
import { ArrowRight, Sparkles } from "lucide-react";
import type { Product } from "@/lib/data";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Link href={`/products/${product.id}`} data-testid={`card-product-${product.id}`}>
      <article className="group bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-xl">
        <div className="relative aspect-[4/3] bg-muted overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
            <span className="font-display text-4xl text-primary/30">{product.name.charAt(0)}</span>
          </div>
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {product.isNew && (
            <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-accent text-accent-foreground px-3 py-1.5 rounded-full text-xs font-medium shadow-lg">
              <Sparkles className="w-3 h-3" />
              New Arrival
            </div>
          )}
          
          <div className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-lg">
            <ArrowRight className="w-5 h-5 text-primary" />
          </div>
        </div>
        
        <div className="p-5">
          <div className="flex items-start justify-between gap-2 mb-2">
            <span className="text-xs font-medium text-primary uppercase tracking-wider">
              {product.category.replace("-", " ")}
            </span>
            <span className="text-xs text-muted-foreground">
              {product.woodType}
            </span>
          </div>
          
          <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-1">
            {product.name}
          </h3>
          
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
            {product.description}
          </p>
          
          <div className="flex items-baseline gap-1">
            <span className="text-xs text-muted-foreground">From</span>
            <span className="font-display text-xl font-semibold text-foreground">
              {formatPrice(product.priceMin)}
            </span>
            {product.priceMax !== product.priceMin && (
              <>
                <span className="text-muted-foreground">-</span>
                <span className="font-display text-lg text-muted-foreground">
                  {formatPrice(product.priceMax)}
                </span>
              </>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
