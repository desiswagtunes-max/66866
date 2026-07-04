import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { products } from "../lib/data";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop — Elite Wear" },
      { name: "description", content: "Browse the complete Elite Wear collection. Premium footwear for every occasion." },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [priceRange, setPriceRange] = useState<string>("All");
  const [showFilters, setShowFilters] = useState(false);

  const categories = ["All", "Men", "Women", "Kids", "Sports"];
  const priceRanges = ["All", "Under $100", "$100–$200", "$200–$300", "$300+"];

  const filtered = products.filter((p) => {
    if (activeCategory !== "All" && p.category !== activeCategory) return false;
    if (priceRange === "Under $100" && p.price >= 100) return false;
    if (priceRange === "$100–$200" && (p.price < 100 || p.price > 200)) return false;
    if (priceRange === "$200–$300" && (p.price < 200 || p.price > 300)) return false;
    if (priceRange === "$300+" && p.price < 300) return false;
    return true;
  });

  return (
    <div className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-gold text-sm font-medium tracking-[0.3em] uppercase mb-2">Complete Collection</p>
          <h1 className="font-heading text-4xl md:text-5xl font-medium text-foreground">Shop All</h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters */}
          <div className="lg:w-64 shrink-0">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 text-sm font-medium text-foreground mb-4"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>

            <div className={`space-y-8 ${showFilters ? "block" : "hidden lg:block"}`}>
              {/* Category filter */}
              <div>
                <h3 className="font-heading text-sm font-medium text-foreground uppercase tracking-wider mb-4">Category</h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`block text-sm w-full text-left py-1 transition-colors ${
                        activeCategory === cat ? "text-gold font-medium" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price filter */}
              <div>
                <h3 className="font-heading text-sm font-medium text-foreground uppercase tracking-wider mb-4">Price</h3>
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <button
                      key={range}
                      onClick={() => setPriceRange(range)}
                      className={`block text-sm w-full text-left py-1 transition-colors ${
                        priceRange === range ? "text-gold font-medium" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>

              {(activeCategory !== "All" || priceRange !== "All") && (
                <button
                  onClick={() => {
                    setActiveCategory("All");
                    setPriceRange("All");
                  }}
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="h-3 w-3" /> Clear filters
                </button>
              )}
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <p className="text-sm text-muted-foreground mb-6">{filtered.length} products</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
            {filtered.length === 0 && (
              <div className="text-center py-20">
                <p className="text-muted-foreground">No products match your filters.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
