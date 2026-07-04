export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  collection: string;
  rating: number;
  isNew?: boolean;
  isLimited?: boolean;
  isBestseller?: boolean;
}

export const products: Product[] = [
  // Men's
  { id: "m1", name: "Elite Oxford Black", price: 249, image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600&h=800&fit=crop", category: "Men", collection: "Formal", rating: 4.8, isBestseller: true },
  { id: "m2", name: "Elite Runner Pro", price: 189, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=800&fit=crop", category: "Men", collection: "Sports", rating: 4.9, isNew: true },
  { id: "m3", name: "Elite Chelsea Boot", price: 329, image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&h=800&fit=crop", category: "Men", collection: "Casual", rating: 4.7, isBestseller: true },
  { id: "m4", name: "Elite Suede Loafer", price: 199, image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600&h=800&fit=crop", category: "Men", collection: "Casual", rating: 4.6 },
  { id: "m5", name: "Elite Gold Edition Sneaker", price: 399, image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&h=800&fit=crop", category: "Men", collection: "Sports", rating: 5.0, isLimited: true },
  { id: "m6", name: "Elite Brogue Brown", price: 279, image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=800&fit=crop", category: "Men", collection: "Formal", rating: 4.7 },

  // Women's
  { id: "w1", name: "Elite Stiletto Gold", price: 349, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&h=800&fit=crop", category: "Women", collection: "Formal", rating: 4.9, isBestseller: true },
  { id: "w2", name: "Elite Comfort Runner", price: 169, image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&h=800&fit=crop", category: "Women", collection: "Sports", rating: 4.8, isNew: true },
  { id: "w3", name: "Elite Ankle Bootie", price: 289, image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&h=800&fit=crop", category: "Women", collection: "Casual", rating: 4.7 },
  { id: "w4", name: "Elite Pearl Sandal", price: 229, image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=600&h=800&fit=crop", category: "Women", collection: "Casual", rating: 4.6 },
  { id: "w5", name: "Elite Rose Gold Trainer", price: 219, image: "https://images.unsplash.com/photo-1596703263926-eb0762ee17e4?w=600&h=800&fit=crop", category: "Women", collection: "Sports", rating: 4.8, isLimited: true },
  { id: "w6", name: "Elite Patent Pump", price: 379, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&h=800&fit=crop", category: "Women", collection: "Formal", rating: 4.9 },

  // Kids
  { id: "k1", name: "Elite Mini Runner", price: 89, image: "/elite-mini-runner.png", category: "Kids", collection: "Sports", rating: 4.7, isNew: true },
  { id: "k2", name: "Elite School Classic", price: 69, image: "/elite-school-classic.png", category: "Kids", collection: "Casual", rating: 4.5 },
  { id: "k3", name: "Elite Party Shine", price: 79, image: "/elite-party-shine.png", category: "Kids", collection: "Formal", rating: 4.6 },

  // Sports
  { id: "s1", name: "Elite Court Master", price: 199, image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=800&fit=crop", category: "Sports", collection: "Sports", rating: 4.9, isBestseller: true },
  { id: "s2", name: "Elite Trail Blazer", price: 219, image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=600&h=800&fit=crop", category: "Sports", collection: "Sports", rating: 4.8 },
  { id: "s3", name: "Elite Lift Trainer", price: 179, image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&h=800&fit=crop", category: "Sports", collection: "Sports", rating: 4.7 },
];

export const collections = [
  {
    title: "Men's Collection",
    description: "Sophisticated designs crafted for the modern gentleman.",
    image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=800&h=600&fit=crop",
    link: "/men",
    count: 24,
  },
  {
    title: "Women's Collection",
    description: "Elegant styles that define contemporary femininity.",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&h=600&fit=crop",
    link: "/women",
    count: 32,
  },
  {
    title: "Kids Collection",
    description: "Durable comfort designed for growing adventurers.",
    image: "/kids-collection.png",
    link: "/kids",
    count: 18,
  },
  {
    title: "Sports Collection",
    description: "Performance footwear engineered for champions.",
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=600&fit=crop",
    link: "/sports",
    count: 20,
  },
  {
    title: "Casual Collection",
    description: "Effortless everyday style with premium comfort.",
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800&h=600&fit=crop",
    link: "/shop",
    count: 28,
  },
  {
    title: "Formal Collection",
    description: "Timeless elegance for life's most important moments.",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=600&fit=crop",
    link: "/shop",
    count: 16,
  },
];

export const reviews = [
  { id: "r1", name: "James Whitfield", location: "London, UK", text: "The craftsmanship is extraordinary. These are the finest shoes I've ever owned. Worth every penny.", rating: 5 },
  { id: "r2", name: "Sophia Laurent", location: "Paris, France", text: "Elegant, comfortable, and absolutely stunning. Elite Wear delivers on every promise of luxury.", rating: 5 },
  { id: "r3", name: "Marcus Chen", location: "Singapore", text: "Worldwide shipping was seamless. The packaging alone speaks to the brand's commitment to excellence.", rating: 5 },
  { id: "r4", name: "Isabella Rossi", location: "Milan, Italy", text: "As someone who appreciates Italian craftsmanship, I can say Elite Wear rivals the best in the world.", rating: 5 },
];
