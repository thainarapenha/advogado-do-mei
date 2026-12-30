export type { CartItem, Product } from "@/types/catalog";
import type { CartItem, Product } from "@/types/catalog";
export const products: Product[] = [
  {
    id: "guia",
    name: "Guia de prática jurídica",
    category: "E-books",
    description:
      "Clareza e direção para o dia a dia. Um guia de consulta com orientações práticas.",
    price: 79.9,
    originalPrice: 99.9,
    cover: "book",
    format: "E-book em PDF",
  },
  {
    id: "planilha",
    name: "Gestão de processos",
    category: "Planilhas",
    description:
      "Organize prazos, acompanhe processos e mantenha sua rotina sob controle.",
    price: 49.9,
    cover: "spreadsheet",
    format: "Planilha editável",
  },
  {
    id: "combo",
    name: "Combo essencial jurídico",
    category: "Combos",
    description:
      "Conhecimento e organização em um só lugar. E-book + planilhas complementares.",
    price: 109.9,
    originalPrice: 129.8,
    cover: "combo",
    format: "E-book + planilhas",
  },
];
export function addItem(cart: CartItem[], id: string): CartItem[] {
  if (!products.some((p) => p.id === id)) return cart;
  return cart.some((i) => i.id === id)
    ? cart.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i))
    : [...cart, { id, quantity: 1 }];
}
export function setQuantity(
  cart: CartItem[],
  id: string,
  quantity: number,
): CartItem[] {
  return quantity <= 0
    ? cart.filter((i) => i.id !== id)
    : cart.map((i) =>
        i.id === id ? { ...i, quantity: Math.floor(quantity) } : i,
      );
}
export function cartTotal(cart: CartItem[]): number {
  return cart.reduce(
    (total, i) =>
      total + (products.find((p) => p.id === i.id)?.price ?? 0) * i.quantity,
    0,
  );
}
export const currency = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
