import { createFileRoute } from "@tanstack/react-router";
import { ProductCard } from "../components/ProductCard";
import { products } from "../lib/data";

export const Route = createFileRoute("/new-arrivals")({
  head: () => ({
    meta: [
      { title: "New Arrivals — Elite Wear" },
      { name: "description", content: "Discover the latest arrivals from Elite Wear. Fresh designs, premium quality, limited availability." },
    ],
  }),
  component: NewArrivalsPage,
});

function NewArrivalsPage() {
  const newProducts = products.filter((p) => p.isNew);

  return (
    <div className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-gold text-sm font-medium tracking-[0.3em] uppercase mb-2">Latest</p>
          <h1 className="font-heading text-4xl md:text-5xl font-medium text-foreground">New Arrivals</h1>
          <p className="text-muted-foreground mt-2 max-w-xl">
            Fresh from the atelier. Be the first to wear our newest creations.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </div>
  );
}
