import { useMemo, useState } from "react"

import {
  addItem,
  cartTotal,
  setQuantity,
  type CartItem,
  type Product,
} from "@/lib/shop"

export const useCart = () => {
  const [items, setItems] = useState<CartItem[]>([])

  const count = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items],
  )

  function add(product: Product) {
    setItems((current) => addItem(current, product.id))
  }

  function updateQuantity(id: string, quantity: number) {
    setItems((current) => setQuantity(current, id, quantity))
  }

  return {
    items,
    count,
    total: cartTotal(items),
    add,
    updateQuantity,
  }
}
