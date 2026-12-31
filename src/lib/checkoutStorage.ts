import type { Order } from "@/services/ordersService"
import type { PixPayment } from "@/services/paymentsService"

export const CHECKOUT_STORAGE_KEY = "advogado-do-mei-checkout"

export type CheckoutSession = {
  order: Order
  payment: PixPayment | null
}

export const loadCheckoutSession = (): CheckoutSession | null => {
  try {
    const stored = sessionStorage.getItem(CHECKOUT_STORAGE_KEY)

    if (!stored) return null

    const parsed = JSON.parse(stored) as CheckoutSession

    if (!parsed.order?.id) return null

    return parsed
  } catch {
    return null
  }
}

export const saveCheckoutSession = (session: CheckoutSession) => {
  try {
    sessionStorage.setItem(CHECKOUT_STORAGE_KEY, JSON.stringify(session))
  } catch {
    // A session-storage failure should not interrupt checkout state handling.
  }
}

export const clearCheckoutSession = () => {
  try {
    sessionStorage.removeItem(CHECKOUT_STORAGE_KEY)
  } catch {
    // Storage may be unavailable in restricted browsing contexts.
  }
}
