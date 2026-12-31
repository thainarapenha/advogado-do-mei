import { useCallback, useEffect, useRef, useState } from "react"

import {
  clearCheckoutSession,
  loadCheckoutSession,
  saveCheckoutSession,
  type CheckoutSession,
} from "@/lib/checkoutStorage"
import { createOrder } from "@/services/ordersService"
import { createPixPayment } from "@/services/paymentsService"
import type { PixPayment } from "@/services/paymentsService"
import type { CartItem } from "@/types/catalog"

export type CheckoutPhase = "idle" | "creating-order" | "creating-pix" | "error"

type UseCheckoutProps = {
  items: CartItem[]
}

type UseCheckoutResult = {
  payment: PixPayment | null
  orderId: number | null
  phase: CheckoutPhase
  error: string | null
  start: () => Promise<void>
  reset: () => void
}

export const useCheckout = ({ items }: UseCheckoutProps): UseCheckoutResult => {
  const [session, setSession] = useState<CheckoutSession | null>(
    loadCheckoutSession,
  )
  const [phase, setPhase] = useState<CheckoutPhase>("idle")
  const [error, setError] = useState<string | null>(null)
  const checkoutInProgress = useRef(false)

  useEffect(() => {
    if (session) {
      saveCheckoutSession(session)
    } else {
      clearCheckoutSession()
    }
  }, [session])

  const start = useCallback(async () => {
    if (checkoutInProgress.current) return

    const storedSession = loadCheckoutSession()
    let order = storedSession?.order ?? session?.order
    const existingPayment = storedSession?.payment ?? session?.payment

    if (existingPayment) return
    if (!order && items.length === 0) return

    checkoutInProgress.current = true
    setError(null)

    try {
      if (!order) {
        setPhase("creating-order")

        order = await createOrder({
          items: items.map((item) => ({
            product_id: item.productId,
          })),
        })

        const orderSession: CheckoutSession = {
          order,
          payment: null,
        }

        saveCheckoutSession(orderSession)
        setSession(orderSession)
      }

      setPhase("creating-pix")

      const payment = await createPixPayment(order.id)
      const completeSession: CheckoutSession = { order, payment }

      saveCheckoutSession(completeSession)
      setSession(completeSession)
      setPhase("idle")
    } catch (requestError) {
      const message =
        requestError instanceof TypeError
          ? "Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente. Seu pedido foi preservado."
          : requestError instanceof Error
            ? requestError.message
            : "Não foi possível gerar o pagamento. Tente novamente."

      setError(message)
      setPhase("error")
    } finally {
      checkoutInProgress.current = false
    }
  }, [items, session])

  const reset = useCallback(() => {
    clearCheckoutSession()
    setSession(null)
    setError(null)
    setPhase("idle")
  }, [])

  return {
    payment: session?.payment ?? null,
    orderId: session?.order.id ?? null,
    phase,
    error,
    start,
    reset,
  }
}
