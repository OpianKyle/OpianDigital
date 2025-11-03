import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SearchBar } from "@/components/SearchBar";
import { ProductCard } from "@/components/ProductCard";
import { CartDrawer } from "@/components/CartDrawer";
import { useState } from "react";
import ebookImage from "@assets/generated_images/Business_ebook_cover_mockup_b81fe207.png";
import courseImage from "@assets/generated_images/Design_course_preview_thumbnail_a8c25789.png";
import podcastImage from "@assets/generated_images/Podcast_cover_art_design_4b833696.png";
import templateImage from "@assets/generated_images/Resume_template_preview_mockup_c1299c3e.png";
import marketingImage from "@assets/generated_images/Marketing_ebook_cover_design_04de7cec.png";
import photoImage from "@assets/generated_images/Photography_course_thumbnail_visual_2f65d931.png";

//todo: remove mock functionality
const allProducts = [
  { id: "1", title: "Digital Success Mastery", description: "Transform your digital presence with proven strategies", price: 29.99, category: "Ebook", imageUrl: ebookImage },
  { id: "2", title: "UI/UX Design Masterclass", description: "Complete course on modern interface design", price: 79.99, category: "Course", imageUrl: courseImage },
  { id: "3", title: "Tech Insights Podcast", description: "Weekly episodes with tech leaders", price: 19.99, category: "Podcast", imageUrl: podcastImage },
  { id: "4", title: "Professional Resume Templates", description: "Stand out with modern templates", price: 24.99, category: "Template", imageUrl: templateImage },
  { id: "5", title: "Marketing Mastery Guide", description: "Complete digital marketing playbook", price: 34.99, category: "Ebook", imageUrl: marketingImage },
  { id: "6", title: "Photography Fundamentals", description: "Master camera settings and composition", price: 89.99, category: "Course", imageUrl: photoImage },
];

export default function Products() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<typeof allProducts>([]);

  const handleAddToCart = (id: string) => {
    const product = allProducts.find((p) => p.id === id);
    if (product && !cartItems.find((item) => item.id === id)) {
      setCartItems([...cartItems, product]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        cartCount={cartItems.length}
        onCartClick={() => setCartOpen(true)}
      />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-2" data-testid="text-products-title">
            All Products
          </h1>
          <p className="text-lg text-muted-foreground mb-8" data-testid="text-products-subtitle">
            Browse our complete collection of digital products
          </p>

          <div className="mb-8">
            <SearchBar />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {allProducts.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <CartDrawer
        open={cartOpen}
        onOpenChange={setCartOpen}
        items={cartItems}
        onRemoveItem={(id) => setCartItems(cartItems.filter((item) => item.id !== id))}
        onCheckout={() => {
          console.log('Proceeding to checkout');
          setCartOpen(false);
        }}
      />
    </div>
  );
}
