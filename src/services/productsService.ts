import { api } from './api'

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
  return api<Product[]>('/products')
}