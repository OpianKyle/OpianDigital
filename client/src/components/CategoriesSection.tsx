import { Book, GraduationCap, Mic, FileText } from "lucide-react";
import { CategoryCard } from "./CategoryCard";

//todo: remove mock functionality
const categories = [
  { icon: Book, title: "Ebooks", count: 234, href: "/category/ebooks" },
  { icon: GraduationCap, title: "Courses", count: 127, href: "/category/courses" },
  { icon: Mic, title: "Podcasts", count: 89, href: "/category/podcasts" },
  { icon: FileText, title: "Templates", count: 156, href: "/category/templates" },
];

export function CategoriesSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4" data-testid="text-categories-title">
            Browse by Category
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-categories-subtitle">
            Explore our curated collection of digital products across different categories
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.title} {...category} />
          ))}
        </div>
      </div>
    </section>
  );
}
