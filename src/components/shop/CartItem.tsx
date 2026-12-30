import { Minus, Plus, Trash2 } from "lucide-react"

import { ProductCover } from "@/components/landing/ProductCover"
import {
  currency,
  type CartItem as CartItemType,
  type Product,
} from "@/lib/shop"

type CartItemProps = {
  item: CartItemType
  product: Product
  onQuantityChange: (id: string, quantity: number) => void
}

export const CartItem = ({ item, product, onQuantityChange }: CartItemProps) => {
  return (
    <article className="cart-item">
      <ProductCover product={product} small />
      <div>
        <h3>{product.name}</h3>
        <p>{currency(product.price)}</p>
        <div className="quantity-controls">
          <button
            aria-label={`Diminuir quantidade de ${product.name}`}
            onClick={() => onQuantityChange(product.id, item.quantity - 1)}
          >
            <Minus size={13} />
          </button>
          <span>{item.quantity}</span>
          <button
            aria-label={`Aumentar quantidade de ${product.name}`}
            onClick={() => onQuantityChange(product.id, item.quantity + 1)}
          >
            <Plus size={13} />
          </button>
          <button
            className="remove-item"
            aria-label={`Remover ${product.name}`}
            onClick={() => onQuantityChange(product.id, 0)}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
      <strong>{currency(product.price * item.quantity)}</strong>
    </article>
  )
}
