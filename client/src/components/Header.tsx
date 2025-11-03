import { ShoppingCart, Search, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";

interface HeaderProps {
  cartCount?: number;
  onCartClick?: () => void;
}

export function Header({ cartCount = 0, onCartClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/">
          <a className="flex items-center gap-2 font-heading text-2xl font-bold" data-testid="link-logo">
            <div className="h-8 w-8 rounded-md bg-primary" />
            DigitalVault
          </a>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/products">
            <a className="text-sm font-medium hover-elevate rounded-md px-3 py-2" data-testid="link-products">
              Products
            </a>
          </Link>
          <Link href="/categories">
            <a className="text-sm font-medium hover-elevate rounded-md px-3 py-2" data-testid="link-categories">
              Categories
            </a>
          </Link>
          <Link href="/about">
            <a className="text-sm font-medium hover-elevate rounded-md px-3 py-2" data-testid="link-about">
              About
            </a>
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" data-testid="button-search">
            <Search className="h-5 w-5" />
            <span className="sr-only">Search</span>
          </Button>
          
          <ThemeToggle />
          
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={onCartClick}
            data-testid="button-cart"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <Badge
                variant="destructive"
                className="absolute -right-1 -top-1 h-5 min-w-5 rounded-full px-1 text-xs"
                data-testid="badge-cart-count"
              >
                {cartCount}
              </Badge>
            )}
            <span className="sr-only">Shopping cart</span>
          </Button>

          <Button variant="ghost" size="icon" data-testid="button-user">
            <User className="h-5 w-5" />
            <span className="sr-only">User menu</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
