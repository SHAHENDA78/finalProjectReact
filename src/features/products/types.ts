export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: { rate: number; count: number };
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ProductsState {
  items: Product[];
  categories: string[];
  cart: CartItem[];
  status: "idle" | "loading" | "failed";
  activeCategory: string;
  isAuthenticated: boolean;
  userEmail: string;
}