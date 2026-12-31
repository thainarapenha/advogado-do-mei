import { useEffect, useMemo, useState } from "react"

import {
  addItem,
  cartTotal,
  removeItem,
  type CartItem,
  type Product,
} from "@/lib/shop"

const CART_STORAGE_KEY = "advogado-do-mei-cart"

type StoredCart = {
  items: CartItem[]
  productsById: Record<number, Product>
}

const loadCart = (): StoredCart => {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY)

    if (!stored) {
      return { items: [], productsById: {} }
    }

    const parsed = JSON.parse(stored) as StoredCart

    if (
      !Array.isArray(parsed.items) ||
      typeof parsed.productsById !== "object" ||
      parsed.productsById === null
    ) {
      return { items: [], productsById: {} }
    }

    return parsed
  } catch {
    return { items: [], productsById: {} }
  }
}

export const useCart = () => {
  const [initialCart] = useState<StoredCart>(loadCart)

  const [items, setItems] = useState<CartItem[]>(initialCart.items)
  const [productsById, setProductsById] = useState<Record<number, Product>>(
    initialCart.productsById,
  )

  const count = items.length

  const total = useMemo(
    () => cartTotal(items, productsById),
    [items, productsById],
  )

  useEffect(() => {
    const storedCart: StoredCart = {
      items,
      productsById,
    }

    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(storedCart))
  }, [items, productsById])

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
