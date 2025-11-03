import { ProductCard } from '../ProductCard'
import { ThemeProvider } from '../ThemeProvider'
import productImage from '@assets/generated_images/Business_ebook_cover_mockup_b81fe207.png'

export default function ProductCardExample() {
  return (
    <ThemeProvider>
      <div className="w-80">
        <ProductCard
          id="1"
          title="Digital Success Mastery"
          description="Learn the secrets of digital success with this comprehensive guide"
          price={29.99}
          category="Ebook"
          imageUrl={productImage}
          onAddToCart={(id) => console.log('Add to cart:', id)}
          onViewDetails={(id) => console.log('View details:', id)}
        />
      </div>
    </ThemeProvider>
  )
}
