import { useMemo, useState } from "react"

import {
  addItem,
  cartTotal,
  removeItem,
  type CartItem,
  type Product,
} from "@/lib/shop"

export const useCart = () => {
  const [items, setItems] = useState<CartItem[]>([])
  const [productsById, setProductsById] = useState<Record<number, Product>>({})

  const count = items.length

  const total = useMemo(
    () => cartTotal(items, productsById),
    [items, productsById],
  )

  const add = (product: Product) => {
    const result = addItem(items, product)

    if (result.error) {
      return result
    }

    setItems(result.items)
    setProductsById((current) => ({
      ...current,
      [product.id]: product,
    }))

    return result
  }

  const remove = (productId: number) => {
    setItems((current) => removeItem(current, productId))

    setProductsById((current) => {
      const updated = { ...current }
      delete updated[productId]
      return updated
    })
  }

  const clear = () => {
    setItems([])
    setProductsById({})
  }

  return {
    items,
    productsById,
    count,
    total,
    add,
    remove,
    clear,
  }
}
