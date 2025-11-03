import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface SearchBarProps {
  onSearch?: (query: string) => void;
  onCategoryChange?: (category: string) => void;
  onPriceRangeChange?: (range: string) => void;
}

export function SearchBar({ onSearch, onCategoryChange, onPriceRangeChange }: SearchBarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("all");

  const handleSearch = () => {
    console.log('Searching for:', searchQuery);
    onSearch?.(searchQuery);
  };

  return (
    <div className="flex flex-col md:flex-row gap-4">
      <div className="flex-1 flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="pl-9"
            data-testid="input-search"
          />
        </div>
        <Button onClick={handleSearch} data-testid="button-search-submit">
          Search
        </Button>
      </div>

      <div className="flex gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="gap-2" data-testid="button-filter">
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Category</DropdownMenuLabel>
            <DropdownMenuRadioGroup
              value={category}
              onValueChange={(value) => {
                setCategory(value);
                console.log('Category changed to:', value);
                onCategoryChange?.(value);
              }}
            >
              <DropdownMenuRadioItem value="all">All Categories</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="ebooks">Ebooks</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="courses">Courses</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="podcasts">Podcasts</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="templates">Templates</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>

            <DropdownMenuSeparator />

            <DropdownMenuLabel>Price Range</DropdownMenuLabel>
            <DropdownMenuRadioGroup
              value={priceRange}
              onValueChange={(value) => {
                setPriceRange(value);
                console.log('Price range changed to:', value);
                onPriceRangeChange?.(value);
              }}
            >
              <DropdownMenuRadioItem value="all">All Prices</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="0-25">Under $25</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="25-50">$25 - $50</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="50-100">$50 - $100</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="100+">$100+</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
