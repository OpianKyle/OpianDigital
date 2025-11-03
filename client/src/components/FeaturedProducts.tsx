import { ProductCard } from "./ProductCard";
import { useState } from "react";
import ebookImage from "@assets/generated_images/Business_ebook_cover_mockup_b81fe207.png";
import courseImage from "@assets/generated_images/Design_course_preview_thumbnail_a8c25789.png";
import podcastImage from "@assets/generated_images/Podcast_cover_art_design_4b833696.png";
import templateImage from "@assets/generated_images/Resume_template_preview_mockup_c1299c3e.png";
import marketingImage from "@assets/generated_images/Marketing_ebook_cover_design_04de7cec.png";
import photoImage from "@assets/generated_images/Photography_course_thumbnail_visual_2f65d931.png";

//todo: remove mock functionality
const featuredProducts = [
  {
    id: "1",
    title: "Digital Success Mastery",
    description: "Transform your digital presence with proven strategies and actionable insights from industry experts.",
    price: 29.99,
    category: "Ebook",
    imageUrl: ebookImage,
  },
  {
    id: "2",
    title: "UI/UX Design Masterclass",
    description: "Complete course on modern interface design, from wireframes to pixel-perfect implementations.",
    price: 79.99,
    category: "Course",
    imageUrl: courseImage,
  },
  {
    id: "3",
    title: "Tech Insights Podcast Collection",
    description: "Weekly episodes featuring conversations with tech leaders, innovators, and industry pioneers.",
    price: 19.99,
    category: "Podcast",
    imageUrl: podcastImage,
  },
  {
    id: "4",
    title: "Professional Resume Templates",
    description: "Stand out with modern, ATS-friendly resume templates designed by hiring experts.",
    price: 24.99,
    category: "Template",
    imageUrl: templateImage,
  },
  {
    id: "5",
    title: "Marketing Mastery Guide",
    description: "Complete digital marketing playbook covering SEO, content strategy, and growth hacking.",
    price: 34.99,
    category: "Ebook",
    imageUrl: marketingImage,
  },
  {
    id: "6",
    title: "Photography Fundamentals",
    description: "Master camera settings, composition, and post-processing with hands-on video tutorials.",
    price: 89.99,
    category: "Course",
    imageUrl: photoImage,
  },
];

export function FeaturedProducts() {
  const [cartItems, setCartItems] = useState<string[]>([]);

  const handleAddToCart = (id: string) => {
    setCartItems((prev) => [...prev, id]);
    console.log(`Added product ${id} to cart`);
  };

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4" data-testid="text-featured-title">
            Featured Products
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-featured-subtitle">
            Hand-picked premium digital products to accelerate your growth
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onAddToCart={handleAddToCart}
              onViewDetails={(id) => console.log(`View product ${id}`)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
