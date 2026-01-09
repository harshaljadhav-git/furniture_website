import { useState } from "react";
import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Minus, Plus, Phone, MessageCircle, Share2, Heart, Truck, Shield, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/ProductCard";
import { fetchProductById, fetchProducts } from "@/lib/data";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import woodTexture from "@assets/generated_images/teak_wood_grain_texture.png";

export default function ProductDetail() {
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const { data: product, isLoading } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProductById(id!),
    enabled: !!id,
  });

  const { data: allProducts = [] } = useQuery({
    queryKey: ["products"],
    queryFn: () => fetchProducts(),
  });

  if (isLoading || !product) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-32 pb-16 text-center">
          <h1 className="font-display text-3xl font-bold text-foreground">
            {isLoading ? "Loading..." : "Product Not Found"}
          </h1>
          {!isLoading && (
            <>
              <p className="text-muted-foreground mt-2">
                The product you're looking for doesn't exist.
              </p>
              <Link href="/products">
                <Button className="mt-6">Back to Collection</Button>
              </Link>
            </>
          )}
        </div>
        <Footer />
      </div>
    );
  }

  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const mockImages = [woodTexture, woodTexture, woodTexture, woodTexture];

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
                <BreadcrumbLink href="/products">Collection</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{product.name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted">
                <img
                  src={mockImages[currentImageIndex]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                
                {mockImages.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setCurrentImageIndex((prev) =>
                          prev === 0 ? mockImages.length - 1 : prev - 1
                        )
                      }
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-background transition-colors"
                      data-testid="button-prev-image"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() =>
                        setCurrentImageIndex((prev) =>
                          prev === mockImages.length - 1 ? 0 : prev + 1
                        )
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-background transition-colors"
                      data-testid="button-next-image"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                {product.isNew && (
                  <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-3 py-1.5 rounded-full text-sm font-medium">
                    New Arrival
                  </div>
                )}
              </div>

              <div className="flex gap-3 overflow-x-auto pb-2">
                {mockImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden shrink-0 border-2 transition-colors ${
                      currentImageIndex === index
                        ? "border-primary"
                        : "border-transparent hover:border-border"
                    }`}
                    data-testid={`button-thumbnail-${index}`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <span className="text-primary font-medium text-sm uppercase tracking-wider">
                  {product.category.replace("-", " ")}
                </span>
                <h1 className="font-display text-4xl font-bold text-foreground mt-2">
                  {product.name}
                </h1>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="font-display text-3xl font-bold text-foreground">
                  {formatPrice(product.priceMin)}
                </span>
                {product.priceMax !== product.priceMin && (
                  <>
                    <span className="text-muted-foreground text-xl">-</span>
                    <span className="font-display text-2xl text-muted-foreground">
                      {formatPrice(product.priceMax)}
                    </span>
                  </>
                )}
              </div>

              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>

              <div className="grid grid-cols-2 gap-4 py-6 border-y border-border">
                <div>
                  <span className="text-sm text-muted-foreground">Dimensions</span>
                  <p className="font-medium text-foreground">{product.dimensions}</p>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">Wood Type</span>
                  <p className="font-medium text-foreground">{product.woodType}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-foreground">Quantity:</span>
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-muted transition-colors"
                    data-testid="button-quantity-minus"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-medium" data-testid="text-quantity">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-10 h-10 flex items-center justify-center hover:bg-muted transition-colors"
                    data-testid="button-quantity-plus"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="flex-1 min-w-[200px]">
                  <Button
                    size="lg"
                    className="w-full gap-2 h-14"
                    data-testid="button-send-inquiry"
                  >
                    <Phone className="w-5 h-5" />
                    Send Inquiry
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 gap-2 border-green-500 text-green-600 hover:bg-green-50"
                  data-testid="button-whatsapp"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  className="h-14 w-14"
                  data-testid="button-wishlist"
                >
                  <Heart className="w-5 h-5" />
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  className="h-14 w-14"
                  data-testid="button-share"
                >
                  <Share2 className="w-5 h-5" />
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4 py-6">
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Truck className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-xs text-muted-foreground">Free Shipping</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-xs text-muted-foreground">Lifetime Warranty</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <RotateCcw className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-xs text-muted-foreground">Easy Returns</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <Tabs defaultValue="details" className="w-full">
              <TabsList className="w-full justify-start border-b border-border rounded-none bg-transparent h-auto p-0">
                <TabsTrigger
                  value="details"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-4"
                >
                  Details
                </TabsTrigger>
                <TabsTrigger
                  value="customization"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-4"
                >
                  Customization
                </TabsTrigger>
                <TabsTrigger
                  value="care"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-4"
                >
                  Care Instructions
                </TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="py-8">
                <div className="prose prose-stone max-w-none">
                  <h3 className="font-display text-xl font-semibold mb-4">Product Details</h3>
                  <p className="text-muted-foreground mb-4">{product.description}</p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Handcrafted by master artisans in Jepara, Indonesia</li>
                    <li>• Made from sustainably sourced {product.woodType}</li>
                    <li>• Finished with natural oils to enhance wood grain</li>
                    <li>• Dimensions: {product.dimensions}</li>
                    <li>• Weight: Approximately 45-60 kg (varies by piece)</li>
                  </ul>
                </div>
              </TabsContent>

              <TabsContent value="customization" className="py-8">
                <div className="prose prose-stone max-w-none">
                  <h3 className="font-display text-xl font-semibold mb-4">Customization Options</h3>
                  <p className="text-muted-foreground mb-4">
                    Every piece can be tailored to your specific requirements:
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Custom dimensions to fit your space</li>
                    <li>• Choice of wood finish (natural, honey, walnut, ebony)</li>
                    <li>• Upholstery fabric selection for cushioned pieces</li>
                    <li>• Custom carving patterns and motifs</li>
                    <li>• Hardware finish options (brass, bronze, nickel)</li>
                  </ul>
                  <p className="text-muted-foreground mt-4">
                    Contact us to discuss your customization needs. Lead time for custom orders is typically 8-12 weeks.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="care" className="py-8">
                <div className="prose prose-stone max-w-none">
                  <h3 className="font-display text-xl font-semibold mb-4">Care Instructions</h3>
                  <p className="text-muted-foreground mb-4">
                    Teak wood is naturally durable, but proper care will ensure your furniture lasts generations:
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Dust regularly with a soft, dry cloth</li>
                    <li>• Clean spills immediately with a damp cloth</li>
                    <li>• Apply teak oil every 6-12 months for indoor furniture</li>
                    <li>• Avoid placing in direct sunlight for extended periods</li>
                    <li>• Use coasters and placemats to prevent water rings</li>
                  </ul>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {relatedProducts.length > 0 && (
            <div className="mt-20">
              <h2 className="font-display text-3xl font-bold text-foreground mb-8">
                You May Also Like
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
