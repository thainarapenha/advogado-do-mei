import { api } from "./api"
import {
  BUNDLE_COMPONENTS,
  type Product as CatalogProduct,
} from "@/types/catalog"

export interface Product {
  id: number
  title: string
  slug: string
  product_type: string
  short_description: string
  description: string
  image_url: string | null
  price: string
  is_active: boolean
  categories: {
    id: number
    name: string
    slug: string
  }[]
}

export const getProducts = () => {
  return api<Product[]>("/products")
}

export const getCatalogProducts = async (): Promise<CatalogProduct[]> => {
  const products = await getProducts()

  return products
    .filter((product) => product.is_active)
    .map((product) => ({
      id: product.id,
      name: product.title,
      slug: product.slug,
      category: product.product_type,
      description: product.description,
      price: Number(product.price),
      cover:
        product.id === 6 ? "combo" : product.id === 1 ? "book" : "spreadsheet",
      format: "Digital",
      bundleComponentIds: [...(BUNDLE_COMPONENTS[product.id] ?? [])],
    }))
}
