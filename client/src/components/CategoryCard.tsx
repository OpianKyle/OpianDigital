import { Card } from "@/components/ui/card";
import { ArrowRight, LucideIcon } from "lucide-react";
import { Link } from "wouter";

interface CategoryCardProps {
  icon: LucideIcon;
  title: string;
  count: number;
  href: string;
}

export function CategoryCard({ icon: Icon, title, count, href }: CategoryCardProps) {
  return (
    <Link href={href}>
      <a data-testid={`link-category-${title.toLowerCase()}`}>
        <Card className="p-6 hover-elevate active-elevate-2 transition-all cursor-pointer group">
          <div className="flex flex-col items-center text-center gap-4">
            <div className="h-16 w-16 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Icon className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-1" data-testid={`text-category-title-${title.toLowerCase()}`}>
                {title}
              </h3>
              <p className="text-sm text-muted-foreground" data-testid={`text-category-count-${title.toLowerCase()}`}>
                {count} products
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
        </Card>
      </a>
    </Link>
  );
}
