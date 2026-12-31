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

const emptyCart = (): StoredCart => ({
  items: [],
  productsById: {},
})

const getCartStorageKey = (customerId: number | null) =>
  customerId === null
    ? `${CART_STORAGE_KEY}-guest`
    : `${CART_STORAGE_KEY}-${customerId}`

const loadCart = (customerId: number | null): StoredCart => {
  try {
    const stored = localStorage.getItem(getCartStorageKey(customerId))

    if (!stored) return emptyCart()

    const parsed = JSON.parse(stored) as StoredCart

    if (
      !Array.isArray(parsed.items) ||
      typeof parsed.productsById !== "object" ||
      parsed.productsById === null
    ) {
      return emptyCart()
    }

    return parsed
  } catch {
    return emptyCart()
  }
}

export const useCart = (customerId: number | null = null) => {
  const [cart, setCart] = useState<StoredCart>(() =>
    loadCart(customerId),
  )

  useEffect(() => {
    setCart(loadCart(customerId))
  }, [customerId])

  useEffect(() => {
    localStorage.setItem(
      getCartStorageKey(customerId),
      JSON.stringify(cart),
    )
  }, [cart, customerId])

  const count = cart.items.length

  const total = useMemo(
    () => cartTotal(cart.items, cart.productsById),
    [cart.items, cart.productsById],
  )

  const add = (product: Product) => {
    const result = addItem(cart.items, product)

    if (result.error) return result

    setCart((current) => ({
      items: result.items,
      productsById: {
        ...current.productsById,
        [product.id]: product,
      },
    }))

    return result
  }

  const remove = (productId: number) => {
    setCart((current) => {
      const productsById = { ...current.productsById }
      delete productsById[productId]

      return {
        items: removeItem(current.items, productId),
        productsById,
      }
    })
  }

  const clear = () => {
    setCart(emptyCart())
  }

  return {
    items: cart.items,
    productsById: cart.productsById,
    count,
    total,
    add,
    remove,
    clear,
  }
}