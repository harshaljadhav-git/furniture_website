import { Link } from "wouter";
import { Award, Users, TreePine, Globe, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import craftsmanImage from "@assets/generated_images/craftsman_carving_teak_wood.png";
import woodTexture from "@assets/generated_images/teak_wood_grain_texture.png";
import heroImage from "@assets/generated_images/luxury_teak_furniture_showroom.png";

const milestones = [
  { year: "1970", title: "Founded", description: "Started as a small workshop in Jepara" },
  { year: "1985", title: "First Export", description: "Began exporting to Australia and Europe" },
  { year: "1998", title: "Expansion", description: "Opened new facility with 50 craftsmen" },
  { year: "2010", title: "Certification", description: "FSC certified for sustainable forestry" },
  { year: "2020", title: "Digital Era", description: "Launched online showroom and global shipping" },
  { year: "2024", title: "Today", description: "Serving clients in 45+ countries worldwide" },
];

const values = [
  {
    icon: Award,
    title: "Uncompromising Quality",
    description: "Every piece is built to last generations. We use only the finest Grade A teak and employ techniques perfected over decades.",
  },
  {
    icon: Users,
    title: "Master Craftsmanship",
    description: "Our artisans are among the best in Indonesia, with skills passed down through families for generations.",
  },
  {
    icon: TreePine,
    title: "Sustainable Practices",
    description: "We source exclusively from certified teak plantations, ensuring responsible forestry for future generations.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "From our workshop in Jepara to homes worldwide, we deliver excellence with care to every corner of the globe.",
  },
];

const processSteps = [
  {
    step: 1,
    title: "Consultation",
    description: "Share your vision and requirements. Our design team works with you to understand your space, style, and needs.",
  },
  {
    step: 2,
    title: "Design",
    description: "We create detailed drawings and 3D renderings for your approval, ensuring every detail matches your expectations.",
  },
  {
    step: 3,
    title: "Selection",
    description: "Choose from our curated collection of woods, finishes, and hardware. Each option is selected for quality and beauty.",
  },
  {
    step: 4,
    title: "Crafting",
    description: "Our master craftsmen bring your piece to life, employing traditional techniques with modern precision.",
  },
  {
    step: 5,
    title: "Finishing",
    description: "Multiple layers of hand-applied finish protect and enhance the natural beauty of the teak wood.",
  },
  {
    step: 6,
    title: "Delivery",
    description: "Your furniture is carefully packed and shipped worldwide, with white-glove delivery available.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt="Showroom"
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <Breadcrumb className="mb-8">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/">Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>About Us</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <div className="max-w-3xl">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Our Story
              </span>
              <h1 className="font-display text-5xl md:text-6xl font-bold text-foreground mt-4 mb-6">
                Crafting Excellence Since 1970
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                For over five decades, Teak & Craft has been at the forefront of Indonesian
                furniture craftsmanship, creating pieces that blend traditional artistry
                with contemporary design sensibilities.
              </p>
            </div>
          </div>
        </section>

        <section className="py-24">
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
                <div className="absolute -bottom-6 -right-6 w-40 h-40 rounded-2xl overflow-hidden shadow-xl border-4 border-background">
                  <img
                    src={woodTexture}
                    alt="Teak wood detail"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="space-y-6">
                <h2 className="font-display text-4xl font-bold text-foreground">
                  A Legacy of{" "}
                  <span className="text-primary">Craftsmanship</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our journey began in 1970 when master craftsman Ahmad Wijaya opened
                  a small workshop in Jepara, Indonesia—the furniture capital of Southeast Asia.
                  What started as a one-man operation has grown into a respected name in
                  premium furniture, while never losing sight of the values that define us.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Today, our workshop employs over 80 skilled artisans, many of whom
                  are second and third-generation craftsmen. We combine time-honored
                  techniques with modern design to create furniture that is both
                  beautiful and built to last.
                </p>
                <div className="grid grid-cols-3 gap-8 pt-6">
                  <div>
                    <div className="font-display text-4xl font-bold text-primary">50+</div>
                    <div className="text-sm text-muted-foreground">Years Experience</div>
                  </div>
                  <div>
                    <div className="font-display text-4xl font-bold text-primary">80+</div>
                    <div className="text-sm text-muted-foreground">Master Craftsmen</div>
                  </div>
                  <div>
                    <div className="font-display text-4xl font-bold text-primary">45</div>
                    <div className="text-sm text-muted-foreground">Countries Served</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                What Drives Us
              </span>
              <h2 className="font-display text-4xl font-bold text-foreground mt-2">
                Our Core Values
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className="bg-card rounded-2xl p-8 border border-border/50 hover:shadow-lg transition-shadow animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Our Journey
              </span>
              <h2 className="font-display text-4xl font-bold text-foreground mt-2">
                Milestones & Achievements
              </h2>
            </div>

            <div className="relative">
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border hidden md:block" />

              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div
                    key={milestone.year}
                    className={`flex flex-col md:flex-row gap-8 items-center ${
                      index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                      <div className="bg-card rounded-xl p-6 border border-border/50 inline-block">
                        <span className="font-display text-2xl font-bold text-primary">
                          {milestone.year}
                        </span>
                        <h3 className="font-semibold text-foreground mt-1">
                          {milestone.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                    <div className="w-4 h-4 rounded-full bg-primary border-4 border-background shadow-lg shrink-0 hidden md:block" />
                    <div className="flex-1" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Custom Furniture
              </span>
              <h2 className="font-display text-4xl font-bold text-foreground mt-2">
                Our Process
              </h2>
              <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                From concept to completion, we guide you through every step of creating
                your perfect piece of furniture.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {processSteps.map((item, index) => (
                <div
                  key={item.step}
                  className="relative bg-card rounded-2xl p-8 border border-border/50 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold shadow-lg">
                    {item.step}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3 mt-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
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
              Ready to Create Something Beautiful?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
              Whether you're looking for a signature piece or furnishing an entire home,
              our team is ready to bring your vision to life.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2 h-14 px-8 shadow-lg"
                  data-testid="button-start-project"
                >
                  Start Your Project
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/products">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 h-14 px-8"
                  data-testid="button-browse-collection"
                >
                  Browse Collection
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
