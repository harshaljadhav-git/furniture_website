import { Star, Quote } from "lucide-react";
import type { Testimonial } from "@/lib/data";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="bg-card rounded-2xl p-8 border border-border/50 relative overflow-hidden" data-testid={`card-testimonial-${testimonial.id}`}>
      <Quote className="absolute top-6 right-6 w-12 h-12 text-primary/10" />
      
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < testimonial.rating
                ? "fill-accent text-accent"
                : "fill-muted text-muted"
            }`}
          />
        ))}
      </div>
      
      <blockquote className="text-foreground leading-relaxed mb-6 relative z-10">
        "{testimonial.text}"
      </blockquote>
      
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="font-display text-lg font-semibold text-primary">
            {testimonial.name.charAt(0)}
          </span>
        </div>
        <div>
          <p className="font-medium text-foreground">{testimonial.name}</p>
          <p className="text-sm text-muted-foreground">{testimonial.location}</p>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground">
          Purchased: <span className="text-primary font-medium">{testimonial.productPurchased}</span>
        </p>
      </div>
    </article>
  );
}
