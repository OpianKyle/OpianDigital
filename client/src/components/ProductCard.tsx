import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart } from "lucide-react";

interface ProductCardProps {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  onAddToCart?: (id: string) => void;
  onViewDetails?: (id: string) => void;
}

export function ProductCard({
  id,
  title,
  description,
  price,
  category,
  imageUrl,
  onAddToCart,
  onViewDetails,
}: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate transition-all group cursor-pointer h-full flex flex-col">
      <div
        className="aspect-square bg-muted overflow-hidden"
        onClick={() => onViewDetails?.(id)}
        data-testid={`card-product-${id}`}
      >
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <CardContent className="p-6 flex-1">
        <Badge className="mb-3" data-testid={`badge-category-${id}`}>
          {category}
        </Badge>
        <h3
          className="font-semibold text-xl mb-2 line-clamp-2"
          onClick={() => onViewDetails?.(id)}
          data-testid={`text-product-title-${id}`}
        >
          {title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4" data-testid={`text-product-description-${id}`}>
          {description}
        </p>
        <p className="text-2xl font-bold" data-testid={`text-product-price-${id}`}>
          ${price.toFixed(2)}
        </p>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button
          className="w-full gap-2"
          onClick={() => {
            console.log(`Added product ${id} to cart`);
            onAddToCart?.(id);
          }}
          data-testid={`button-add-to-cart-${id}`}
        >
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
