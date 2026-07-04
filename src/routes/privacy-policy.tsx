import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Elite Wear" },
      { name: "description", content: "Read Elite Wear's privacy policy to understand how we collect, use, and protect your personal information." },
    ],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-gold text-sm font-medium tracking-[0.3em] uppercase mb-2">Legal</p>
          <h1 className="font-heading text-4xl md:text-5xl font-medium text-foreground">Privacy Policy</h1>
        </div>
        <div className="space-y-8 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="font-heading text-xl font-medium text-foreground mb-3">Information We Collect</h2>
            <p>We collect information that you provide directly to us, including your name, email address, shipping address, payment information, and order history. We also collect browsing data through cookies and analytics tools to improve your shopping experience.</p>
          </section>
          <section>
            <h2 className="font-heading text-xl font-medium text-foreground mb-3">How We Use Your Information</h2>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>To process and fulfill your orders.</li>
              <li>To communicate with you about your orders, products, and promotions.</li>
              <li>To improve our website, products, and services.</li>
              <li>To detect and prevent fraud and unauthorized transactions.</li>
              <li>To comply with legal obligations.</li>
            </ul>
          </section>
          <section>
            <h2 className="font-heading text-xl font-medium text-foreground mb-3">Data Security</h2>
            <p>We implement industry-standard security measures to protect your personal information. All payment data is encrypted and processed through PCI-DSS compliant providers. We never store your full credit card details on our servers.</p>
          </section>
          <section>
            <h2 className="font-heading text-xl font-medium text-foreground mb-3">Your Rights</h2>
            <p>You have the right to access, correct, or delete your personal information at any time. You can update your preferences through your account settings or contact our support team for assistance.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
