import { useState } from "react";
import { Link } from "wouter";
import { X, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import heroImage from "@assets/generated_images/luxury_teak_furniture_showroom.png";
import craftsmanImage from "@assets/generated_images/craftsman_carving_teak_wood.png";
import woodTexture from "@assets/generated_images/teak_wood_grain_texture.png";

const galleryItems = [
  {
    id: 1,
    title: "Luxury Living Room Set",
    category: "Residential",
    location: "Sydney, Australia",
    image: heroImage,
  },
  {
    id: 2,
    title: "Master Craftsman at Work",
    category: "Workshop",
    location: "Jepara, Indonesia",
    image: craftsmanImage,
  },
  {
    id: 3,
    title: "Teak Wood Detail",
    category: "Materials",
    location: "Studio",
    image: woodTexture,
  },
  {
    id: 4,
    title: "Custom Dining Room",
    category: "Residential",
    location: "Singapore",
    image: heroImage,
  },
  {
    id: 5,
    title: "Hand Carving Process",
    category: "Workshop",
    location: "Jepara, Indonesia",
    image: craftsmanImage,
  },
  {
    id: 6,
    title: "Natural Grain Patterns",
    category: "Materials",
    location: "Studio",
    image: woodTexture,
  },
  {
    id: 7,
    title: "Boutique Hotel Lobby",
    category: "Commercial",
    location: "Bali, Indonesia",
    image: heroImage,
  },
  {
    id: 8,
    title: "Traditional Techniques",
    category: "Workshop",
    location: "Jepara, Indonesia",
    image: craftsmanImage,
  },
  {
    id: 9,
    title: "Aged Teak Collection",
    category: "Materials",
    location: "Studio",
    image: woodTexture,
  },
];

const categories = ["All", "Residential", "Commercial", "Workshop", "Materials"];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? filteredItems.length - 1 : prev - 1
    );
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === filteredItems.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb className="mb-8">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Gallery</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="text-center mb-12">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Our Work
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2">
              Project Gallery
            </h1>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Explore our portfolio of completed projects, from private residences
              to commercial spaces, each showcasing our commitment to excellence.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className="rounded-full"
                data-testid={`button-filter-${category.toLowerCase()}`}
              >
                {category}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => openLightbox(index)}
                data-testid={`gallery-item-${item.id}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-white/70 text-sm">{item.category}</span>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-white/70 text-sm">{item.location}</p>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>

        <section className="mt-24 py-24 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <img
              src={woodTexture}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Want to See Your Project Here?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
              Let's create something extraordinary together. Share your vision
              and become part of our growing portfolio of satisfied clients.
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2 h-14 px-8 shadow-lg"
                data-testid="button-start-your-project"
              >
                Start Your Project
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
            data-testid="button-close-lightbox"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
            data-testid="button-lightbox-prev"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
            data-testid="button-lightbox-next"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          <div className="max-w-5xl max-h-[80vh] px-4">
            <img
              src={filteredItems[currentImageIndex].image}
              alt={filteredItems[currentImageIndex].title}
              className="max-w-full max-h-[70vh] object-contain rounded-lg"
            />
            <div className="text-center mt-6">
              <h3 className="font-display text-2xl font-semibold text-white">
                {filteredItems[currentImageIndex].title}
              </h3>
              <p className="text-white/70 mt-1">
                {filteredItems[currentImageIndex].category} •{" "}
                {filteredItems[currentImageIndex].location}
              </p>
            </div>
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {filteredItems.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  currentImageIndex === index ? "bg-white" : "bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
