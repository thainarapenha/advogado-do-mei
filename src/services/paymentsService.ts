import { api } from "./api"

export interface PixPayment {
  id: number
  order_id: number
  status: string
  payment_method: string
  amount: string
  currency: string
  pix_code: string
  expires_at: string | null
  created_at: string
}

interface CreatePixPaymentResponse {
  message: string
  payment: PixPayment
}

export const createPixPayment = async (
  orderId: number,
): Promise<PixPayment> => {
  const response = await api<CreatePixPaymentResponse>(
    `/orders/${orderId}/payments/pix`,
    { method: "POST" },
  )

  return response.payment
}
