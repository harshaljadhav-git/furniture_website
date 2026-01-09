import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Shield, Truck, Award, Leaf, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/ProductCard";
import { CategoryCard } from "@/components/CategoryCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { fetchProducts, fetchCategories, fetchTestimonials } from "@/lib/data";
import heroImage from "@assets/generated_images/luxury_teak_furniture_showroom.png";
import craftsmanImage from "@assets/generated_images/craftsman_carving_teak_wood.png";
import woodTexture from "@assets/generated_images/teak_wood_grain_texture.png";

const features = [
  {
    icon: Shield,
    title: "Lifetime Warranty",
    description: "Every piece comes with our commitment to quality",
  },
  {
    icon: Truck,
    title: "Worldwide Shipping",
    description: "Safe delivery to your doorstep, anywhere",
  },
  {
    icon: Award,
    title: "Master Craftsmanship",
    description: "Three generations of furniture-making expertise",
  },
  {
    icon: Leaf,
    title: "Sustainable Teak",
    description: "Responsibly sourced from certified plantations",
  },
];

export default function Home() {
  const { data: products = [] } = useQuery({
    queryKey: ["products", { featured: true }],
    queryFn: () => fetchProducts({ featured: true }),
  });

  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });

  const { data: testimonials = [] } = useQuery({
    queryKey: ["testimonials"],
    queryFn: fetchTestimonials,
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Luxury teak furniture showroom"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/30" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
          <div className="max-w-2xl space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
              <Award className="w-4 h-4" />
              Crafted with 50+ Years of Expertise
            </div>

            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] text-balance">
              Timeless Teak,{" "}
              <span className="text-primary">Crafted</span> for Generations
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              Discover our collection of handcrafted teak wood furniture, where
              traditional craftsmanship meets contemporary design. Each piece is
              a testament to quality that lasts lifetimes.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/products">
                <Button
                  size="lg"
                  className="gap-2 bg-primary hover:bg-primary/90 text-lg h-14 px-8 shadow-lg hover:shadow-xl transition-all"
                  data-testid="button-explore-collection"
                >
                  Explore Collection
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg h-14 px-8 border-2 hover:bg-muted/50"
                  data-testid="button-custom-order"
                >
                  Custom Order
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="flex flex-col items-center text-center gap-3 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Our Collection
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2">
                Featured Pieces
              </h2>
            </div>
            <Link href="/products" className="group flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all" data-testid="link-view-all-products">
              View All Collection
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 6).map((product, index) => (
              <div
                key={product.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/30 grain relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Browse By Category
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2">
              Find Your Style
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <div
                key={category.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CategoryCard category={category} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={craftsmanImage}
                  alt="Master craftsman at work"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-48 h-48 rounded-2xl overflow-hidden shadow-xl border-4 border-background hidden md:block">
                <img
                  src={woodTexture}
                  alt="Teak wood grain"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-6">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Our Story
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
                Three Generations of{" "}
                <span className="text-primary">Excellence</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Founded in 1970 in the heart of Jepara, Indonesia's furniture capital,
                Teak & Craft has been crafting exceptional teak wood furniture for over
                five decades. What began as a small workshop has grown into a renowned
                name in premium furniture.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our master craftsmen carry forward techniques passed down through
                generations, combining time-honored methods with modern design sensibilities
                to create pieces that are both beautiful and built to last.
              </p>
              <div className="flex flex-wrap gap-8 pt-4">
                <div>
                  <div className="font-display text-4xl font-bold text-primary">50+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
                <div>
                  <div className="font-display text-4xl font-bold text-primary">10K+</div>
                  <div className="text-sm text-muted-foreground">Pieces Crafted</div>
                </div>
                <div>
                  <div className="font-display text-4xl font-bold text-primary">45</div>
                  <div className="text-sm text-muted-foreground">Countries Served</div>
                </div>
              </div>
              <Link href="/about">
                <Button variant="outline" className="gap-2 mt-4" data-testid="button-read-our-story">
                  Read Our Story
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Testimonials
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src={woodTexture}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Have a Vision? Let's Create It Together
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
            Whether you're looking for a statement piece or furnishing an entire space,
            our team is ready to bring your vision to life with custom-crafted teak furniture.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2 h-14 px-8 shadow-lg"
                data-testid="button-start-custom-project"
              >
                Start Your Custom Project
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/gallery">
              <Button
                variant="outline"
                size="lg"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 h-14 px-8"
                data-testid="button-view-gallery"
              >
                View Our Gallery
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
