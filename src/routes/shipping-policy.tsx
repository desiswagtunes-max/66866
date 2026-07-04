import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/shipping-policy")({
  head: () => ({
    meta: [
      { title: "Shipping Policy — Elite Wear" },
      { name: "description", content: "Learn about Elite Wear's shipping options, delivery times, and rates for worldwide delivery." },
    ],
  }),
  component: ShippingPolicyPage,
});

function ShippingPolicyPage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-gold text-sm font-medium tracking-[0.3em] uppercase mb-2">Policy</p>
          <h1 className="font-heading text-4xl md:text-5xl font-medium text-foreground">Shipping Policy</h1>
        </div>
        <div className="space-y-8 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="font-heading text-xl font-medium text-foreground mb-3">Delivery Options</h2>
            <p>We offer two shipping tiers for all orders:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Standard Shipping</strong> — 7–14 business days. Free on orders over $150.</li>
              <li><strong>Express Shipping</strong> — 2–5 business days. Flat rate of $25 worldwide.</li>
            </ul>
          </section>
          <section>
            <h2 className="font-heading text-xl font-medium text-foreground mb-3">Processing Time</h2>
            <p>All orders are processed within 1–2 business days. During peak seasons (holidays, launches), processing may take up to 3 business days. You will receive an email confirmation with tracking information once your order ships.</p>
          </section>
          <section>
            <h2 className="font-heading text-xl font-medium text-foreground mb-3">International Orders</h2>
            <p>We ship to over 180 countries worldwide. International customers are responsible for any customs duties, taxes, or import fees imposed by their country. These charges are not included in the order total and are collected by the carrier upon delivery.</p>
          </section>
          <section>
            <h2 className="font-heading text-xl font-medium text-foreground mb-3">Order Tracking</h2>
            <p>Once your order ships, you will receive a tracking number via email. You can also track your order in real-time through your Elite Wear account dashboard.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
