import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Package, MapPin, Calendar, Truck, Check } from "lucide-react";
import { CoffeeNav } from "../components/CoffeeNav";
import { CoffeeFooter } from "../components/CoffeeFooter";

export const Route = createFileRoute("/orders")({
  head: () => ({
    meta: [
      { title: "My Orders — Refresh Coffee" },
      { name: "description", content: "Track your Refresh Coffee orders" },
    ],
  }),
  component: OrdersPage,
});

interface Order {
  id: string;
  number: string;
  date: string;
  status: "processing" | "shipped" | "delivered";
  total: number;
  items: string[];
  estimatedDelivery: string;
}

function OrdersPage() {
  const navigate = useNavigate();

  const orders: Order[] = [
    {
      id: "1",
      number: "RC-69732",
      date: "July 24, 2026",
      status: "shipped",
      total: 1500,
      items: ["Classic Espresso", "Silk Cappuccino"],
      estimatedDelivery: "July 26, 2026",
    },
    {
      id: "2",
      number: "RC-68501",
      date: "July 20, 2026",
      status: "delivered",
      total: 2850,
      items: ["Ethiopia Single Origin (500g)", "House Blend (250g)", "Cold Brew"],
      estimatedDelivery: "July 22, 2026",
    },
    {
      id: "3",
      number: "RC-67203",
      date: "July 15, 2026",
      status: "delivered",
      total: 1200,
      items: ["Kenya AA (1kg)"],
      estimatedDelivery: "July 17, 2026",
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "processing":
        return <Package className="h-5 w-5" />;
      case "shipped":
        return <Truck className="h-5 w-5" />;
      case "delivered":
        return <Check className="h-5 w-5" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "processing":
        return "bg-caramel/20 text-caramel";
      case "shipped":
        return "bg-latte/20 text-caramel";
      case "delivered":
        return "bg-foam text-espresso";
      default:
        return "bg-foam text-mocha";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "processing":
        return "Processing";
      case "shipped":
        return "Shipped";
      case "delivered":
        return "Delivered";
      default:
        return "Unknown";
    }
  };

  return (
    <div className="bg-background">
      <CoffeeNav />

      {/* Header */}
      <section className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Package className="h-8 w-8 text-espresso" />
            <h1 className="font-heading text-4xl font-semibold text-espresso">My Orders</h1>
          </div>
          <p className="mt-2 text-mocha/70">Track your fresh-roasted coffee orders</p>
        </div>
      </section>

      {/* Orders List */}
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {orders.length === 0 ? (
          <div className="rounded-2xl border border-border bg-foam p-12 text-center">
            <Package className="mx-auto h-16 w-16 text-mocha/20 mb-4" />
            <h2 className="font-heading text-2xl font-semibold text-espresso">No orders yet</h2>
            <p className="mt-2 text-mocha/70">Start your coffee journey with us!</p>
            <button
              onClick={() => navigate({ to: "/menu" })}
              className="mt-6 inline-flex rounded-full bg-espresso px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-mocha"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl border border-border bg-foam p-6 hover:shadow-lg transition-shadow"
              >
                <div className="grid gap-6 md:grid-cols-2">
                  {/* Order Info */}
                  <div>
                    <div className="mb-4">
                      <p className="text-sm text-mocha/70">Order Number</p>
                      <p className="font-heading text-2xl font-semibold text-espresso">
                        {order.number}
                      </p>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-mocha/70">
                        <Calendar className="h-4 w-4" />
                        <span className="text-sm">Ordered: {order.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-mocha/70">
                        <MapPin className="h-4 w-4" />
                        <span className="text-sm">Estimated: {order.estimatedDelivery}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-mocha/70 mb-2">Items</p>
                      <ul className="space-y-1">
                        {order.items.map((item, idx) => (
                          <li key={idx} className="text-sm font-medium text-espresso">
                            • {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Status & Total */}
                  <div className="flex flex-col justify-between">
                    <div>
                      <p className="text-sm text-mocha/70 mb-2">Status</p>
                      <div className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-semibold ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        {getStatusText(order.status)}
                      </div>
                    </div>

                    <div className="rounded-lg bg-cream p-4">
                      <p className="text-sm text-mocha/70 mb-1">Total</p>
                      <p className="font-heading text-2xl font-semibold text-espresso">
                        ₹{order.total.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-mocha/70">TRACKING</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-mocha/10 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-caramel rounded-full transition-all ${
                          order.status === "processing"
                            ? "w-1/3"
                            : order.status === "shipped"
                              ? "w-2/3"
                              : "w-full"
                        }`}
                      />
                    </div>
                    <span className="text-xs font-semibold text-mocha/70">
                      {order.status === "processing"
                        ? "33%"
                        : order.status === "shipped"
                          ? "66%"
                          : "100%"}
                    </span>
                  </div>
                  <div className="mt-3 flex justify-between text-xs font-semibold text-mocha/70">
                    <span>Processing</span>
                    <span>Shipped</span>
                    <span>Delivered</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-cream">
        <div className="mx-auto max-w-4xl px-4 py-12 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-semibold text-espresso mb-3">
            Need more coffee?
          </h2>
          <p className="text-mocha/70 mb-6">Fresh roasts added weekly</p>
          <button
            onClick={() => navigate({ to: "/menu" })}
            className="inline-flex rounded-full bg-espresso px-8 py-4 text-lg font-semibold text-cream transition-all hover:bg-mocha"
          >
            Order Now
          </button>
        </div>
      </section>

      <CoffeeFooter />
    </div>
  );
}
