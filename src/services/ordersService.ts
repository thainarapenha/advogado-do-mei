import { api } from "./api"

export interface CreateOrderData {
  items: {
    product_id: number
  }[]
}

export interface OrderItem {
  id: number
  product_id: number | null
  product_title: string
  unit_price: string
  subtotal: string
}

export interface OrderPayment {
  status?: string | null
  payment_method?: string | null
  method?: string | null
}

export interface Order {
  id: number
  customer_id: number
  status: string
  total_amount: string
  created_at: string
  updated_at: string
  items: OrderItem[]
  payment_status?: string | null
  payment_method?: string | null
  payment?: OrderPayment | null
}

export const createOrder = (data: CreateOrderData) => {
  return api<Order>("/orders", {
    method: "POST",
    body: JSON.stringify(data),
  })
}

export const getOrders = () => {
  return api<Order[]>("/orders")
}

export const getOrderById = (id: number) => {
  return api<Order>(`/orders/${id}`)
}
