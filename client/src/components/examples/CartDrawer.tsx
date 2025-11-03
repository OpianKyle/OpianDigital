import { CartDrawer } from '../CartDrawer'
import { ThemeProvider } from '../ThemeProvider'
import { useState } from 'react'
import ebookImage from '@assets/generated_images/Business_ebook_cover_mockup_b81fe207.png'
import courseImage from '@assets/generated_images/Design_course_preview_thumbnail_a8c25789.png'

export default function CartDrawerExample() {
  const [open, setOpen] = useState(true)
  const [items, setItems] = useState([
    { id: '1', title: 'Digital Success Mastery', price: 29.99, imageUrl: ebookImage },
    { id: '2', title: 'UI/UX Design Masterclass', price: 79.99, imageUrl: courseImage },
  ])

  return (
    <ThemeProvider>
      <div className="p-4">
        <button onClick={() => setOpen(true)}>Open Cart</button>
        <CartDrawer
          open={open}
          onOpenChange={setOpen}
          items={items}
          onRemoveItem={(id) => setItems(items.filter(item => item.id !== id))}
          onCheckout={() => console.log('Checkout clicked')}
        />
      </div>
    </ThemeProvider>
  )
}
