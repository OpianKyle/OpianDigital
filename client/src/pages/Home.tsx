import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { CategoriesSection } from "@/components/CategoriesSection";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { useState } from "react";
import ebookImage from "@assets/generated_images/Business_ebook_cover_mockup_b81fe207.png";
import courseImage from "@assets/generated_images/Design_course_preview_thumbnail_a8c25789.png";

//todo: remove mock functionality
const mockCartItems = [
  { id: "1", title: "Digital Success Mastery", price: 29.99, imageUrl: ebookImage },
  { id: "2", title: "UI/UX Design Masterclass", price: 79.99, imageUrl: courseImage },
];

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState(mockCartItems);

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        cartCount={cartItems.length}
        onCartClick={() => setCartOpen(true)}
      />
      <main className="flex-1">
        <HeroSection />
        <CategoriesSection />
        <FeaturedProducts />
      </main>
      <Footer />
      <CartDrawer
        open={cartOpen}
        onOpenChange={setCartOpen}
        items={cartItems}
        onRemoveItem={(id) => {
          setCartItems(cartItems.filter((item) => item.id !== id));
        }}
        onCheckout={() => {
          console.log('Proceeding to checkout');
          setCartOpen(false);
        }}
      />
    </div>
  );
}
