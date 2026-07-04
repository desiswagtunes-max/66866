import { createFileRoute } from "@tanstack/react-router";
import { ProductCard } from "../components/ProductCard";
import { products } from "../lib/data";

export const Route = createFileRoute("/sports")({
  head: () => ({
    meta: [
      { title: "Sports Collection — Elite Wear" },
      { name: "description", content: "Performance sports footwear by Elite Wear. Engineered for champions who demand the best." },
    ],
  }),
  component: SportsPage,
});

function SportsPage() {
  const sportsProducts = products.filter((p) => p.category === "Sports");

  return (
    <div className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-gold text-sm font-medium tracking-[0.3em] uppercase mb-2">Collection</p>
          <h1 className="font-heading text-4xl md:text-5xl font-medium text-foreground">Sports</h1>
          <p className="text-muted-foreground mt-2 max-w-xl">
            Performance footwear engineered for champions. Push your limits in style and comfort.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sportsProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </div>
  );
}
