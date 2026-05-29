export type Category = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  status: "active" | "hidden";
};

export type Product = {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  nuktaCoinPrice?: number;
  stock: number;
  images: string[];
  categoryId: string;
  category: string;
  status: "active" | "draft";
  rating: number;
  sold: number;
  tags: string[];
};

export type CartItem = Product & {
  quantity: number;
};

export type MockUser = {
  id: string;
  fullName: string;
  username: string;
  email: string;
  phone: string;
  gender: string;
  dateOfBirth?: string;
  city: string;
  walletBalance: number;
  status: "active" | "banned";
  createdAt: string;
};

export type Order = {
  id: string;
  userId: string;
  totalAmount: number;
  paymentMethod: "nukta_wallet" | "easypaisa" | "jazzcash";
  paymentStatus: "pending" | "verified" | "failed";
  orderStatus: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  deliveryStatus: "pending" | "dispatched" | "in_transit" | "delivered";
  createdAt: string;
  city: string;
  items: Array<{ productId: string; title: string; quantity: number; price: number }>;
};

export type Transaction = {
  id: string;
  userId: string;
  type: "deposit" | "withdrawal" | "purchase" | "refund";
  amount: number;
  method?: "easypaisa" | "jazzcash" | "usdt" | "nukta_wallet";
  transactionRef?: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
};
