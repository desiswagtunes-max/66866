export interface CoffeeItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: "Espresso" | "Brewed" | "Cold" | "Beans" | "Pastry";
  tag?: "Popular" | "New" | "Seasonal" | "Limited";
}

// Warm, on-brand imagery via Unsplash (same pattern used elsewhere in the project)
export const menu: CoffeeItem[] = [
  {
    id: "c1",
    name: "Classic Espresso",
    description: "A rich, full-bodied double shot with a velvety crema. The heart of everything we make.",
    price: 290,
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600&h=600&fit=crop",
    category: "Espresso",
    tag: "Popular",
  },
  {
    id: "c2",
    name: "Silk Cappuccino",
    description: "Equal parts espresso, steamed milk, and airy foam. Dusted with cocoa.",
    price: 375,
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&h=600&fit=crop",
    category: "Espresso",
    tag: "Popular",
  },
  {
    id: "c3",
    name: "Caramel Latte",
    description: "Smooth espresso, steamed milk, and house-made salted caramel.",
    price: 415,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=600&fit=crop",
    category: "Espresso",
  },
  {
    id: "c4",
    name: "Flat White",
    description: "Ristretto shots under a thin layer of micro-foamed milk. Bold and balanced.",
    price: 395,
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&h=600&fit=crop",
    category: "Espresso",
  },
  {
    id: "c5",
    name: "Pour Over — Ethiopia",
    description: "Single-origin, hand-poured. Bright florals with notes of blueberry and citrus.",
    price: 456,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=600&fit=crop",
    category: "Brewed",
    tag: "New",
  },
  {
    id: "c6",
    name: "House Drip",
    description: "Our signature medium roast, brewed fresh all day. Chocolate, caramel, toasted nut.",
    price: 270,
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&h=600&fit=crop",
    category: "Brewed",
  },
  {
    id: "c7",
    name: "Cold Brew",
    description: "Steeped 18 hours for a smooth, low-acid cup. Served over ice.",
    price: 375,
    image: "https://images.unsplash.com/photo-1461988091159-192b6df7054f?w=600&h=600&fit=crop",
    category: "Cold",
    tag: "Popular",
  },
  {
    id: "c8",
    name: "Iced Vanilla Latte",
    description: "Chilled espresso, milk, and Madagascar vanilla over ice.",
    price: 436,
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&h=600&fit=crop",
    category: "Cold",
  },
  {
    id: "c9",
    name: "Nitro Cold Brew",
    description: "Nitrogen-infused for a creamy, cascading pour with a stout-like head.",
    price: 456,
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&h=600&fit=crop",
    category: "Cold",
    tag: "Seasonal",
  },
  {
    id: "c10",
    name: "Refresh House Blend — 12oz",
    description: "Our everyday roast, whole bean. Balanced, sweet, endlessly drinkable.",
    price: 1328,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&h=600&fit=crop",
    category: "Beans",
    tag: "Popular",
  },
  {
    id: "c11",
    name: "Single-Origin — Colombia",
    description: "Whole bean, medium roast. Red apple, caramel, and a clean cocoa finish.",
    price: 1577,
    image: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?w=600&h=600&fit=crop",
    category: "Beans",
    tag: "Limited",
  },
  {
    id: "c12",
    name: "Butter Croissant",
    description: "Baked fresh each morning. Flaky, golden, and the perfect pairing.",
    price: 311,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&h=600&fit=crop",
    category: "Pastry",
  },
];

export const menuCategories = ["All", "Espresso", "Brewed", "Cold", "Beans", "Pastry"] as const;

export const features = [
  {
    icon: "🌱",
    title: "Ethically Sourced",
    description: "We partner directly with farmers and pay above fair-trade prices for every bean we roast.",
  },
  {
    icon: "🔥",
    title: "Roasted In-House",
    description: "Small-batch roasted weekly in our own roastery, so every cup is at its peak of freshness.",
  },
  {
    icon: "☕",
    title: "Crafted by Hand",
    description: "Our baristas train for months to pull the perfect shot and pour art worth photographing.",
  },
  {
    icon: "🚚",
    title: "Delivered Fresh",
    description: "Order beans online and we ship within 48 hours of roasting, right to your door.",
  },
];

export const testimonials = [
  {
    name: "Ava Thompson",
    role: "Regular since 2019",
    text: "The Ethiopia pour over ruined every other coffee for me — in the best way. This is my daily ritual.",
    rating: 5,
  },
  {
    name: "Marcus Reed",
    role: "Remote worker",
    text: "I practically live here. Great wifi, unbeatable cold brew, and the friendliest baristas in town.",
    rating: 5,
  },
  {
    name: "Sofia Nguyen",
    role: "Home brewer",
    text: "Their House Blend beans arrive so fresh the bag is still puffed. You can taste the difference.",
    rating: 5,
  },
];

export const stats = [
  { value: "12", label: "Years Roasting" },
  { value: "48h", label: "Bean to Cup" },
  { value: "25+", label: "Origin Partners" },
  { value: "100%", label: "Ethically Sourced" },
];

export interface ShopProduct {
  id: string;
  name: string;
  origin: string;
  roast: "Light" | "Medium" | "Medium-Dark" | "Dark";
  notes: string;
  price: number;
  weight: string;
  image: string;
  tag?: "Bestseller" | "New" | "Limited" | "Decaf";
}

export const shopProducts: ShopProduct[] = [
  {
    id: "b1",
    name: "Refresh House Blend",
    origin: "Blend · Central & South America",
    roast: "Medium",
    notes: "Milk chocolate, caramel, toasted almond",
    price: 1328,
    weight: "12 oz",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&h=600&fit=crop",
    tag: "Bestseller",
  },
  {
    id: "b2",
    name: "Ethiopia Yirgacheffe",
    origin: "Single Origin · Ethiopia",
    roast: "Light",
    notes: "Blueberry, jasmine, bright citrus",
    price: 1743,
    weight: "12 oz",
    image: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?w=600&h=600&fit=crop",
    tag: "New",
  },
  {
    id: "b3",
    name: "Colombia Huila",
    origin: "Single Origin · Colombia",
    roast: "Medium",
    notes: "Red apple, caramel, cocoa finish",
    price: 1577,
    weight: "12 oz",
    image: "https://images.unsplash.com/photo-1524350876685-274059332603?w=600&h=600&fit=crop",
  },
  {
    id: "b4",
    name: "Sumatra Mandheling",
    origin: "Single Origin · Indonesia",
    roast: "Dark",
    notes: "Dark chocolate, cedar, brown sugar",
    price: 1660,
    weight: "12 oz",
    image: "https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=600&h=600&fit=crop",
  },
  {
    id: "b5",
    name: "Midnight Espresso",
    origin: "Blend · Brazil & Ethiopia",
    roast: "Medium-Dark",
    notes: "Dark cocoa, molasses, ripe cherry",
    price: 1494,
    weight: "12 oz",
    image: "https://images.unsplash.com/photo-1516315720917-231ef9acce48?w=600&h=600&fit=crop",
    tag: "Bestseller",
  },
  {
    id: "b6",
    name: "Guatemala Antigua",
    origin: "Single Origin · Guatemala",
    roast: "Medium",
    notes: "Baking spice, orange, dark chocolate",
    price: 1660,
    weight: "12 oz",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&h=600&fit=crop",
    tag: "Limited",
  },
  {
    id: "b7",
    name: "Decaf Swiss Water",
    origin: "Blend · Colombia",
    roast: "Medium",
    notes: "Caramel, hazelnut, smooth cocoa",
    price: 1411,
    weight: "12 oz",
    image: "https://images.unsplash.com/photo-1442550528053-c431ecb55509?w=600&h=600&fit=crop",
    tag: "Decaf",
  },
  {
    id: "b8",
    name: "Cold Brew Blend",
    origin: "Blend · Brazil & Guatemala",
    roast: "Medium-Dark",
    notes: "Smooth, chocolatey, low acidity",
    price: 1494,
    weight: "12 oz",
    image: "https://images.unsplash.com/photo-1461988091159-192b6df7054f?w=600&h=600&fit=crop",
  },
];

export interface Location {
  id: string;
  name: string;
  address: string;
  city: string;
  hours: string;
  phone: string;
  image: string;
  flagship?: boolean;
}

export const locations: Location[] = [
  {
    id: "l1",
    name: "Maple Street Flagship",
    address: "84 Maple Street",
    city: "Portland, OR 97205",
    hours: "Mon–Fri 6:30a–8p · Sat–Sun 7:30a–9p",
    phone: "+1 (503) 555-BREW",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=700&h=500&fit=crop",
    flagship: true,
  },
  {
    id: "l2",
    name: "Riverside Roastery & Café",
    address: "12 Waterfront Ave",
    city: "Portland, OR 97209",
    hours: "Mon–Sun 7:00a–7:00p",
    phone: "+1 (503) 555-2277",
    image: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=700&h=500&fit=crop",
  },
  {
    id: "l3",
    name: "Pearl District Espresso Bar",
    address: "530 NW 11th Ave",
    city: "Portland, OR 97209",
    hours: "Mon–Fri 6:00a–6:00p · Sat–Sun 8:00a–5:00p",
    phone: "+1 (503) 555-8841",
    image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=700&h=500&fit=crop",
  },
  {
    id: "l4",
    name: "Hawthorne Corner",
    address: "3421 SE Hawthorne Blvd",
    city: "Portland, OR 97214",
    hours: "Mon–Sun 6:30a–7:30p",
    phone: "+1 (503) 555-3390",
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=700&h=500&fit=crop",
  },
];

export interface JournalPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
}

export const journalPosts: JournalPost[] = [
  {
    id: "j1",
    title: "The perfect pour over, step by step",
    excerpt: "Our head barista walks through the exact recipe we use to brew a clean, bright pour over at home.",
    category: "Brewing",
    date: "Jul 22, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700&h=480&fit=crop",
  },
  {
    id: "j2",
    title: "Meet the farmers behind our Ethiopia Yirgacheffe",
    excerpt: "We flew to the Gedeo Zone to visit the cooperative that grows one of our most-loved single origins.",
    category: "Origin",
    date: "Jul 19, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1599639957043-f3aa5c986398?w=700&h=480&fit=crop",
  },
  {
    id: "j3",
    title: "Light, medium, or dark: finding your roast",
    excerpt: "Roast level changes everything. Here's how to figure out which style actually suits your taste.",
    category: "Guides",
    date: "Jul 15, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1442550528053-c431ecb55509?w=700&h=480&fit=crop",
  },
  {
    id: "j4",
    title: "How to make cold brew that isn't watery",
    excerpt: "The ratio, the grind, and the steep time that make our cold brew smooth, bold, and never diluted.",
    category: "Brewing",
    date: "Jul 10, 2026",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1461988091159-192b6df7054f?w=700&h=480&fit=crop",
  },
  {
    id: "j5",
    title: "Why we roast in small batches",
    excerpt: "Freshness isn't a marketing word for us. Here's what small-batch roasting actually does to your cup.",
    category: "Roasting",
    date: "Jul 5, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=700&h=480&fit=crop",
  },
  {
    id: "j6",
    title: "A guide to tasting coffee like a pro",
    excerpt: "Cupping demystified: how to slurp, score, and describe what you're actually tasting in the cup.",
    category: "Guides",
    date: "Jun 28, 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=700&h=480&fit=crop",
  },
  {
    id: "j7",
    title: "The science behind espresso extraction",
    excerpt: "Understanding water temperature, pressure, and timing to achieve the perfect espresso shot every time.",
    category: "Brewing",
    date: "Jun 21, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=700&h=480&fit=crop",
  },
  {
    id: "j8",
    title: "Sustainable sourcing: our commitment to farmers",
    excerpt: "How we work directly with coffee farmers to ensure fair prices and environmental responsibility in every bag.",
    category: "Origin",
    date: "Jun 14, 2026",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=700&h=480&fit=crop",
  },
  {
    id: "j9",
    title: "Brewing coffee at altitude: a guide for travelers",
    excerpt: "Tips and tricks for getting the perfect cup no matter where your coffee adventures take you.",
    category: "Brewing",
    date: "Jun 7, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=700&h=480&fit=crop",
  },
];

export const faqs = [
  {
    q: "How fresh is your coffee?",
    a: "We roast in small batches every week and ship beans within 48 hours of roasting. Every bag is stamped with its roast date so you always know exactly how fresh it is.",
  },
  {
    q: "When should I use my beans by?",
    a: "For peak flavor, we recommend using your beans within 3–4 weeks of the roast date. Store them in a cool, dark place in an airtight container — and grind just before brewing.",
  },
  {
    q: "Do you offer subscriptions?",
    a: "Yes! You can set up a recurring delivery of any bean — weekly, biweekly, or monthly — and save 10% on every order. You can pause, skip, or cancel anytime.",
  },
  {
    q: "What's your shipping policy?",
    a: "We ship carbon-neutral across the continental US. Orders over $35 ship free, and most arrive within 2–4 business days of roasting.",
  },
  {
    q: "Can I return coffee I don't love?",
    a: "Absolutely. If you're not happy with your beans, reach out within 30 days and we'll make it right — a replacement, a different roast, or a full refund.",
  },
  {
    q: "Do you offer wholesale or café accounts?",
    a: "We do. From cafés and restaurants to offices, we offer wholesale pricing, barista training, and equipment support. Head to our Wholesale page to get started.",
  },
  {
    q: "Are your cups and packaging sustainable?",
    a: "Our cups are compostable, our bags are recyclable, and our shipping is carbon-neutral. Sustainability is built into every part of what we do.",
  },
  {
    q: "Do you have decaf?",
    a: "Yes — our Decaf Swiss Water blend is chemical-free and every bit as flavorful as our regular coffee. You'll find it in the shop.",
  },
];
