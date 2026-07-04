import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/return-policy")({
  head: () => ({
    meta: [
      { title: "Return Policy — Elite Wear" },
      { name: "description", content: "Learn about Elite Wear's hassle-free 30-day return policy and exchange process." },
    ],
  }),
  component: ReturnPolicyPage,
});

function ReturnPolicyPage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-gold text-sm font-medium tracking-[0.3em] uppercase mb-2">Policy</p>
          <h1 className="font-heading text-4xl md:text-5xl font-medium text-foreground">Return Policy</h1>
        </div>
        <div className="space-y-8 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="font-heading text-xl font-medium text-foreground mb-3">30-Day Returns</h2>
            <p>We want you to love your Elite Wear shoes. If you're not completely satisfied, you can return unworn items in their original packaging within 30 days of delivery for a full refund or exchange.</p>
          </section>
          <section>
            <h2 className="font-heading text-xl font-medium text-foreground mb-3">How to Return</h2>
            <ol className="list-decimal pl-5 mt-2 space-y-1">
              <li>Log into your Elite Wear account and initiate a return from your order history.</li>
              <li>Print the prepaid return label provided (free for all orders).</li>
              <li>Pack the item securely in its original packaging.</li>
              <li>Drop off the package at any authorized carrier location.</li>
              <li>Refunds are processed within 5–7 business days of receipt.</li>
            </ol>
          </section>
          <section>
            <h2 className="font-heading text-xl font-medium text-foreground mb-3">Eligibility</h2>
            <p>To be eligible for a return, items must be unworn, undamaged, and in their original packaging with all tags attached. Limited edition items can be exchanged but not refunded unless defective.</p>
          </section>
          <section>
            <h2 className="font-heading text-xl font-medium text-foreground mb-3">Exchanges</h2>
            <p>We offer free size exchanges on all standard collection items. Simply select the exchange option during the return process, and we'll ship your replacement as soon as we receive your return.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
