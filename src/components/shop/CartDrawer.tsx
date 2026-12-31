import { ArrowRight, ShoppingBag } from "lucide-react"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet"
import { CartItem } from "@/components/shop/CartItem"
import { CartSummary } from "@/components/shop/CartSummary"
import type { CartItem as CartItemType, Product } from "@/lib/shop"

type CartDrawerProps = {
  open: boolean
  items: CartItemType[]
  productsById: Record<number, Product>
  count: number
  total: number
  onOpenChange: (open: boolean) => void
  onContinue: () => void
  onRemove: (productId: number) => void
}

export const CartDrawer = ({
  open,
  items,
  productsById,
  count,
  total,
  onOpenChange,
  onContinue,
  onRemove,
}: CartDrawerProps) => {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="cart-panel">
        <SheetTitle>Seu carrinho</SheetTitle>

        <SheetDescription>
          {`${count} ${count === 1 ? "item selecionado" : "itens selecionados"}`}
        </SheetDescription>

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

            <button
              className="gold-button"
              onClick={onContinue}
            >
              CONTINUAR PARA O CHECKOUT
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
      </SheetContent>
    </Sheet>
  )
}