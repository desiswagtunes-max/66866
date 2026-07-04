import { createFileRoute } from "@tanstack/react-router";
import { ProductCard } from "../components/ProductCard";
import { products } from "../lib/data";

export const Route = createFileRoute("/men")({
  head: () => ({
    meta: [
      { title: "Men's Collection — Elite Wear" },
      { name: "description", content: "Premium men's footwear by Elite Wear. Formal, casual, and sports shoes crafted for the modern gentleman." },
    ],
  }),
  component: MenPage,
});

function MenPage() {
  const menProducts = products.filter((p) => p.category === "Men");

  return (
    <div className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-gold text-sm font-medium tracking-[0.3em] uppercase mb-2">Collection</p>
          <h1 className="font-heading text-4xl md:text-5xl font-medium text-foreground">Men</h1>
          <p className="text-muted-foreground mt-2 max-w-xl">
            Sophisticated designs crafted for the modern gentleman. From boardroom to ballroom, step with confidence.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {menProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </div>
  );
}
