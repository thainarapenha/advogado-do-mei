import { Trash2 } from "lucide-react"

import { ProductCover } from "@/components/landing/ProductCover"
import { currency, type Product } from "@/lib/shop"

type CartItemProps = {
  product: Product
  onRemove: (productId: number) => void
}

export const CartItem = ({ product, onRemove }: CartItemProps) => {
  return (
    <article className="cart-item">
      <ProductCover product={product} small />

      <div>
        <h3>{product.name}</h3>
        <p>{currency(product.price)}</p>

        <button
          className="remove-item"
          aria-label={`Remover ${product.name} do carrinho`}
          onClick={() => onRemove(product.id)}
        >
          <Trash2 size={14} />
          Remover
        </button>
      </div>

      <strong>{currency(product.price)}</strong>
    </article>
  )
}
