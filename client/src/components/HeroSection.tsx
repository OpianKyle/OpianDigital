import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/Hero_workspace_digital_learning_50f8dec2.png";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-24 text-center">
        <h1 className="font-heading text-6xl md:text-7xl font-bold text-white mb-6" data-testid="text-hero-title">
          Your Digital Knowledge Hub
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto" data-testid="text-hero-subtitle">
          Discover premium ebooks, courses, templates, and podcasts.
          <br />
          Learn, create, and grow with instant digital access.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            variant="default"
            className="gap-2 text-lg px-8 backdrop-blur-sm bg-primary/90 hover:bg-primary"
            data-testid="button-explore-products"
          >
            Explore Products
            <ArrowRight className="h-5 w-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="gap-2 text-lg px-8 backdrop-blur-sm bg-white/10 text-white border-white/30 hover:bg-white/20"
            data-testid="button-learn-more"
          >
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
}
