import { useState } from "react"
import {
  ArrowRight,
  CheckCircle2,
  LoaderCircle,
  ShoppingBag,
} from "lucide-react"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet"
import { CartItem } from "@/components/shop/CartItem"
import { CartSummary } from "@/components/shop/CartSummary"
import type { CartItem as CartItemType, Product } from "@/lib/shop"
import type { PixPayment } from "@/services/paymentsService"

type CheckoutPhase = "idle" | "creating-order" | "creating-pix" | "error"

type CartDrawerProps = {
  open: boolean
  items: CartItemType[]
  productsById: Record<number, Product>
  count: number
  total: number
  phase: CheckoutPhase
  payment: PixPayment | null
  orderId: number | null
  error: string | null
  onOpenChange: (open: boolean) => void
  onContinue: () => void
  onStartNewOrder: () => void
  onRemove: (productId: number) => void
}

export const CartDrawer = ({
  open,
  items,
  productsById,
  count,
  total,
  phase,
  payment,
  orderId,
  error,
  onOpenChange,
  onContinue,
  onStartNewOrder,
  onRemove,
}: CartDrawerProps) => {
  const [copied, setCopied] = useState(false)

  const handleCopyPix = async () => {
    if (!payment?.pix_code) return

    try {
      await navigator.clipboard.writeText(payment.pix_code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const isLoading =
    phase === "creating-order" || phase === "creating-pix"

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="cart-panel">
        <SheetTitle>
          {payment ? "Pagamento PIX" : "Seu carrinho"}
        </SheetTitle>

        <SheetDescription>
          {payment
            ? `Pedido #${payment.order_id}`
            : `${count} ${count === 1 ? "item selecionado" : "itens selecionados"}`}
        </SheetDescription>

        {payment ? (
          <div className="flex flex-col gap-4 py-5">
            <div className="flex items-center gap-2 rounded-md border border-[#B8C8DA] bg-[#F2F6FA] p-3">
              <CheckCircle2 className="shrink-0 text-[#172D4B]" size={20} />

              <p className="text-sm font-semibold text-[#172D4B]">
                Solicitação PIX registrada.
              </p>
            </div>

            <div className="border-t border-[#B8C8DA] py-6">
              <p className="text-xs text-white">
                Status do pagamento
              </p>

              <p className="mt-1 text-sm font-semibold text-white">
                {payment.status === "pending"
                  ? "Pendente"
                  : payment.status}
              </p>

              <p className="mt-4 text-xs font-semibold text-white">
                Código PIX:
              </p>

              <p className="mt-2 break-all rounded bg-white p-3 text-xs leading-relaxed text-[#526B89]">
                {payment.pix_code}
              </p>

              <p className="mt-3 mb-6 text-xs leading-relaxed text-amber-700">
                Este código é simulado e não permite realizar um pagamento real.
              </p>
            </div>
            
            <button
              type="button"
              onClick={handleCopyPix}
              className="white-button mt-2 w-full text-black"
            >
              {copied ? "CÓDIGO COPIADO" : "COPIAR CÓDIGO"}
            </button>

            <button
              type="button"
              className="none-button w-full text-white"
              onClick={onStartNewOrder}
            >
              VOLTAR AO CARRINHO
            </button>
          </div>
        ) : isLoading ? (
          <div className="flex min-h-[280px] flex-col items-center justify-center gap-4">
            <LoaderCircle
              size={38}
              className="animate-spin text-[#B58B45]"
            />

            <p className="text-sm font-semibold text-[#172D4B]">
              {phase === "creating-order"
                ? "Criando pedido..."
                : "Gerando código PIX..."}
            </p>

            <p className="text-xs text-[#526B89]">
              Aguarde enquanto processamos sua solicitação.
            </p>
          </div>
        ) : (
          <>
            {items.length === 0 ? (
              <div className="empty-cart">
                <ShoppingBag size={46} />

                <h3>Seu carrinho está vazio</h3>

                <p>Explore os materiais e encontre seu próximo passo.</p>

                <button
                  className="gold-button"
                  onClick={() => onOpenChange(false)}
                >
                  CONHECER MATERIAIS
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {items.map((item) => {
                    const product = productsById[item.productId]

                    return product ? (
                      <CartItem
                        key={item.productId}
                        product={product}
                        onRemove={onRemove}
                      />
                    ) : null
                  })}
                </div>

                <CartSummary total={total} />

                {error && (
                  <div className="mb-3 rounded-lg border border-red-200 bg-red-50 p-3">
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                )}

                {orderId && (
                  <p className="mb-3 text-xs text-[#526B89]">
                    Pedido #{orderId} criado. Você pode tentar gerar o PIX novamente.
                  </p>
                )}

                <button
                  className="gold-button"
                  onClick={onContinue}
                  disabled={false}
                >
                  {error
                    ? "TENTAR NOVAMENTE"
                    : orderId
                      ? "GERAR PIX"
                      : "FINALIZAR PEDIDO"}

                  <ArrowRight size={14} />
                </button>

                <button
                  className="details-button"
                  onClick={() => onOpenChange(false)}
                >
                  CONTINUAR EXPLORANDO
                </button>

                <p className="cart-disclaimer">
                  Os produtos selecionados permanecem no carrinho durante esta visita.
                </p>
              </>
            )}
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
