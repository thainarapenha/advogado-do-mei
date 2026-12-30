import { currency } from "@/lib/shop"

type CartSummaryProps = { total: number }

export const CartSummary = ({ total }: CartSummaryProps) => {
  return (
    <div className="cart-summary">
      <div>
        <span>Subtotal</span>
        <span>{currency(total)}</span>
      </div>
      <div>
        <span>Entrega digital</span>
        <span>Sem frete</span>
      </div>
      <div className="cart-total">
        <strong>Total</strong>
        <strong>{currency(total)}</strong>
      </div>
    </div>
  )
}
