import { SearchBar } from '../SearchBar'
import { ThemeProvider } from '../ThemeProvider'

export default function SearchBarExample() {
  return (
    <ThemeProvider>
      <div className="p-8">
        <SearchBar
          onSearch={(query) => console.log('Search:', query)}
          onCategoryChange={(cat) => console.log('Category:', cat)}
          onPriceRangeChange={(range) => console.log('Price range:', range)}
        />
      </div>
    </ThemeProvider>
  )
}
