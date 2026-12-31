export type { CartItem, Product } from "@/types/catalog"
import { BUNDLE_COMPONENTS, type CartItem, type Product } from "@/types/catalog"

export type AddItemResult = {
  items: CartItem[]
  error: string | null
  errorCode: "duplicate" | "kit-conflict" | "component-conflict" | null
}

export const addItem = (cart: CartItem[], product: Product): AddItemResult => {
  const alreadyAdded = cart.some((item) => item.productId === product.id)

  if (alreadyAdded) {
    return {
      items: cart,
      error: "Este produto já está no carrinho.",
      errorCode: "duplicate",
    }
  }

  const componentIds =
    product.bundleComponentIds.length > 0
      ? product.bundleComponentIds
      : (BUNDLE_COMPONENTS[product.id] ?? [])

  const productIsBundle = componentIds.length > 0

  const conflictsWithCart = cart.some((item) => {
    const cartProductIsComponent = componentIds.includes(item.productId)

    const cartProductIsBundle = (
      BUNDLE_COMPONENTS[item.productId] ?? []
    ).includes(product.id)

    return cartProductIsComponent || cartProductIsBundle
  })

  if (conflictsWithCart) {
    return {
      items: cart,
      error: productIsBundle
        ? "O kit não pode ser comprado junto com produtos que já fazem parte dele."
        : "Este produto já está incluído no kit presente no carrinho.",
      errorCode: productIsBundle ? "kit-conflict" : "component-conflict",
    }
  }

  return {
    items: [...cart, { productId: product.id }],
    error: null,
    errorCode: null,
  }
}

export const removeItem = (cart: CartItem[], productId: number): CartItem[] => {
  return cart.filter((item) => item.productId !== productId)
}

export const cartTotal = (
  cart: CartItem[],
  products: Record<number, Product>,
): number => {
  return cart.reduce(
    (total, item) => total + (products[item.productId]?.price ?? 0),
    0,
  )
}

export const currency = (value: number) =>
  value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })
