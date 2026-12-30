export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  originalPrice?: number;
  cover: string;
  format: string;
};

export type CartItem = { id: string; quantity: number };
