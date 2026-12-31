import { ChevronDown } from "lucide-react"

import { currency } from "@/lib/shop"
import {
  formatOrderDate,
  formatOrderStatus,
  getOrderPaymentMethod,
  getOrderPaymentStatus,
  getOrderStatusClass,
} from "@/lib/orderPresentation"
import type { Order } from "@/services/ordersService"
import { OrderItemsList } from "@/components/orders/OrderItemsList"

type OrderCardProps = {
  order: Order
  expanded: boolean
  onToggle: (orderId: number) => void
}

export const OrderCard = ({ order, expanded, onToggle }: OrderCardProps) => {
  const orderStatus = order.status || "pending"
  const orderItems = Array.isArray(order.items) ? order.items : []

  return (
    <article className="overflow-hidden rounded-xl border border-[#B8C8DA] bg-white shadow-sm">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-4 p-5 text-left md:p-6"
        onClick={() => onToggle(order.id)}
        aria-expanded={expanded}
      >
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#526B89]">
            Pedido #{order.id}
          </p>

          <p className="mt-1 text-xs text-[#8BA1BC]">
            Solicitado em {formatOrderDate(order.created_at)}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span
            className={`rounded-full border px-3 py-1 text-[10px] font-semibold ${getOrderStatusClass(orderStatus)}`}
          >
            {formatOrderStatus(orderStatus)}
          </span>

          <ChevronDown
            size={17}
            className={`text-[#526B89] transition-transform ${expanded ? "rotate-180" : ""}`}
          />
        </div>
      </button>

      <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-[#E5ECF2] px-5 py-4 text-xs md:px-6">
        <span>
          <strong className="mr-1 text-[#172D4B]">Total:</strong>
          {currency(Number(order.total_amount))}
        </span>

        <span>
          <strong className="mr-1 text-[#172D4B]">Pagamento:</strong>
          {getOrderPaymentStatus(order)}
        </span>

        <span>
          <strong className="mr-1 text-[#172D4B]">Método:</strong>
          {getOrderPaymentMethod(order)}
        </span>
      </div>

      {expanded && (
        <div className="border-t border-[#E5ECF2] bg-[#FBFCFD] px-5 py-5 md:px-6">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-[#526B89]">
            Produtos adquiridos
          </p>

          <OrderItemsList items={orderItems} />

          <p className="mt-4 border-t border-[#E5ECF2] pt-4 text-[11px] text-[#8A6A2C]">
            Pagamento simulado. Este histórico não confirma aprovação ou
            quitação quando o status real estiver pendente.
          </p>
        </div>
      )}
    </article>
  )
}
