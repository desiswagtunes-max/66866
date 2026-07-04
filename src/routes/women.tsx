import { createFileRoute } from "@tanstack/react-router";
import { ProductCard } from "../components/ProductCard";
import { products } from "../lib/data";

export const Route = createFileRoute("/women")({
  head: () => ({
    meta: [
      { title: "Women's Collection — Elite Wear" },
      { name: "description", content: "Elegant women's footwear by Elite Wear. Heels, sneakers, boots, and more for the modern woman." },
    ],
  }),
  component: WomenPage,
});

function WomenPage() {
  const womenProducts = products.filter((p) => p.category === "Women");

  return (
    <div className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-gold text-sm font-medium tracking-[0.3em] uppercase mb-2">Collection</p>
          <h1 className="font-heading text-4xl md:text-5xl font-medium text-foreground">Women</h1>
          <p className="text-muted-foreground mt-2 max-w-xl">
            Elegant styles that define contemporary femininity. Designed to empower every step you take.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {womenProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </div>
  );
}
