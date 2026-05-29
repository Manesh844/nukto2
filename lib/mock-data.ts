import type { Category, MockUser, Order, Product, Transaction } from "@/lib/types";

export const categories: Category[] = [
  { id: "cat-tech", name: "Tech & Gadgets", slug: "tech-gadgets", description: "Smart essentials for daily Pakistani life.", imageUrl: "https://placehold.co/600x600/0f172a/10b981?text=Tech", status: "active" },
  { id: "cat-fashion", name: "Fashion", slug: "fashion", description: "Everyday eastern and western style.", imageUrl: "https://placehold.co/600x600/111827/f59e0b?text=Fashion", status: "active" },
  { id: "cat-beauty", name: "Beauty", slug: "beauty", description: "Skincare, grooming, and self-care picks.", imageUrl: "https://placehold.co/600x600/1a0a2e/f8fafc?text=Beauty", status: "active" },
  { id: "cat-home", name: "Home & Living", slug: "home-living", description: "Useful upgrades for every room.", imageUrl: "https://placehold.co/600x600/0a0a1a/10b981?text=Home", status: "active" },
  { id: "cat-mobile", name: "Mobile Accessories", slug: "mobile-accessories", description: "Chargers, earbuds, cases, and more.", imageUrl: "https://placehold.co/600x600/111827/38bdf8?text=Mobile", status: "active" }
];

export const products: Product[] = [
  {
    id: "p1",
    title: "Nukta AirPods Pro Style Earbuds",
    description: "Wireless earbuds with low-latency audio, clear calls, and compact charging case.",
    price: 2499,
    originalPrice: 3499,
    stock: 14,
    images: ["https://placehold.co/900x900/0f172a/10b981?text=Earbuds"],
    categoryId: "cat-tech",
    category: "Tech & Gadgets",
    status: "active",
    rating: 4.8,
    sold: 210,
    tags: ["male", "tech", "popular"]
  },
  {
    id: "p2",
    title: "Premium Hijab Collection",
    description: "Soft breathable fabric hijab set with elegant everyday colors.",
    price: 1699,
    originalPrice: 2299,
    stock: 8,
    images: ["https://placehold.co/900x900/1a0a2e/f59e0b?text=Hijab+Set"],
    categoryId: "cat-fashion",
    category: "Fashion",
    status: "active",
    rating: 4.7,
    sold: 156,
    tags: ["female", "fashion"]
  },
  {
    id: "p3",
    title: "Fast Charging 30W Adapter",
    description: "Compact charger with safe output for Android and iPhone devices.",
    price: 1199,
    stock: 4,
    images: ["https://placehold.co/900x900/111827/f8fafc?text=Charger"],
    categoryId: "cat-mobile",
    category: "Mobile Accessories",
    status: "active",
    rating: 4.6,
    sold: 320,
    tags: ["mobile", "tech"]
  },
  {
    id: "p4",
    title: "Rose Glow Skincare Kit",
    description: "Daily cleanser, serum, and moisturizer combo for a fresh routine.",
    price: 3299,
    originalPrice: 3999,
    stock: 22,
    images: ["https://placehold.co/900x900/2f172f/f9a8d4?text=Skincare"],
    categoryId: "cat-beauty",
    category: "Beauty",
    status: "active",
    rating: 4.9,
    sold: 88,
    tags: ["female", "beauty"]
  },
  {
    id: "p5",
    title: "Smart LED Desk Lamp",
    description: "Adjustable brightness lamp with phone stand and USB power.",
    price: 2199,
    stock: 0,
    images: ["https://placehold.co/900x900/0a0a1a/f59e0b?text=Lamp"],
    categoryId: "cat-home",
    category: "Home & Living",
    status: "active",
    rating: 4.5,
    sold: 64,
    tags: ["home", "student"]
  },
  {
    id: "p6",
    title: "Leather Wallet for Men",
    description: "Slim wallet with stitched edges, multiple compartments, and gift box.",
    price: 1499,
    originalPrice: 1999,
    stock: 18,
    images: ["https://placehold.co/900x900/111827/d97706?text=Wallet"],
    categoryId: "cat-fashion",
    category: "Fashion",
    status: "active",
    rating: 4.4,
    sold: 140,
    tags: ["male", "fashion"]
  },
  {
    id: "p7",
    title: "MagSafe Style Power Bank",
    description: "Portable magnetic power bank with LED battery indicator.",
    price: 4499,
    originalPrice: 5499,
    stock: 11,
    images: ["https://placehold.co/900x900/0f172a/38bdf8?text=Power+Bank"],
    categoryId: "cat-mobile",
    category: "Mobile Accessories",
    status: "active",
    rating: 4.8,
    sold: 72,
    tags: ["tech", "popular"]
  },
  {
    id: "p8",
    title: "Kitchen Organizer Rack",
    description: "Space-saving metal rack for spices, cups, and countertop storage.",
    price: 1899,
    stock: 30,
    images: ["https://placehold.co/900x900/10251f/10b981?text=Organizer"],
    categoryId: "cat-home",
    category: "Home & Living",
    status: "active",
    rating: 4.3,
    sold: 51,
    tags: ["home"]
  }
];

export const users: MockUser[] = [
  { id: "u1", fullName: "Ayesha Khan", username: "ayesha", email: "ayesha@example.com", phone: "0342-0286170", gender: "Female", dateOfBirth: "1998-05-12", city: "Karachi", walletBalance: 1250, status: "active", createdAt: "2026-05-14" },
  { id: "u2", fullName: "Bilal Ahmed", username: "bilal", email: "bilal@example.com", phone: "0301-1234567", gender: "Male", dateOfBirth: "1994-02-02", city: "Lahore", walletBalance: 860, status: "active", createdAt: "2026-05-19" }
];

export const orders: Order[] = [
  { id: "NS-1001", userId: "u1", totalAmount: 4198, paymentMethod: "easypaisa", paymentStatus: "pending", orderStatus: "processing", deliveryStatus: "dispatched", createdAt: "2026-05-28", city: "Karachi", items: [{ productId: "p2", title: "Premium Hijab Collection", quantity: 1, price: 1699 }, { productId: "p1", title: "Nukta AirPods Pro Style Earbuds", quantity: 1, price: 2499 }] },
  { id: "NS-1002", userId: "u2", totalAmount: 4499, paymentMethod: "nukta_wallet", paymentStatus: "verified", orderStatus: "delivered", deliveryStatus: "delivered", createdAt: "2026-05-25", city: "Lahore", items: [{ productId: "p7", title: "MagSafe Style Power Bank", quantity: 1, price: 4499 }] }
];

export const transactions: Transaction[] = [
  { id: "t1", userId: "u1", type: "deposit", amount: 1250, method: "easypaisa", transactionRef: "EP-88412", status: "pending", createdAt: "2026-05-28" },
  { id: "t2", userId: "u2", type: "purchase", amount: 4499, method: "nukta_wallet", transactionRef: "NS-1002", status: "approved", createdAt: "2026-05-25" },
  { id: "t3", userId: "u2", type: "withdrawal", amount: 500, method: "jazzcash", transactionRef: "JC-44102", status: "pending", createdAt: "2026-05-29" }
];

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function searchProducts(query: string) {
  const needle = query.toLowerCase();
  return products.filter((product) =>
    [product.title, product.description, product.category, ...product.tags].some((value) => value.toLowerCase().includes(needle))
  );
}
