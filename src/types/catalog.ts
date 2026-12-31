export const BUNDLE_COMPONENTS: Readonly<Record<number, readonly number[]>> = {
  6: [1, 4, 5],
}

export type Product = {
  id: number
  name: string
  slug: string
  category: string
  description: string
  price: number
  originalPrice?: number
  cover: string
  format: string
  bundleComponentIds: number[]
}

export type CartItem = {
  productId: number
}
