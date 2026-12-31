import { currency } from "@/lib/shop"
import type { OrderItem } from "@/services/ordersService"

type OrderItemsListProps = {
  items: OrderItem[]
}

export const OrderItemsList = ({ items }: OrderItemsListProps) => {
  if (items.length === 0) {
    return <p className="py-3 text-sm text-[#8BA1BC]">Itens não informados.</p>
  }

  return (
    <div className="divide-y divide-[#E5ECF2]">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between gap-4 py-3 text-sm"
        >
          <span className="min-w-0 font-medium text-[#172D4B]">
            {item.product_title}
          </span>

          <span className="shrink-0 text-[#526B89]">
            {currency(Number(item.unit_price))}
          </span>
        </div>
      ))}
    </div>
  )
}
