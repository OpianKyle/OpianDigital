import { CategoryCard } from '../CategoryCard'
import { ThemeProvider } from '../ThemeProvider'
import { Book } from 'lucide-react'

export default function CategoryCardExample() {
  return (
    <ThemeProvider>
      <div className="w-64">
        <CategoryCard
          icon={Book}
          title="Ebooks"
          count={234}
          href="/category/ebooks"
        />
      </div>
    </ThemeProvider>
  )
}
