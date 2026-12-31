import { ArrowRight, ShieldCheck, ShoppingBag } from "lucide-react"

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
  checkout: boolean
  items: CartItemType[]
  productsById: Record<number, Product>
  count: number
  total: number
  onOpenChange: (open: boolean) => void
  onCheckout: (checkout: boolean) => void
  onRemove: (productId: number) => void
}

export const CartDrawer = ({
  open,
  checkout,
  items,
  productsById,
  count,
  total,
  onOpenChange,
  onCheckout,
  onRemove,
}: CartDrawerProps) => {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="cart-panel">
        <SheetTitle>
          {checkout ? "Resumo da compra" : "Seu carrinho"}
        </SheetTitle>

        <SheetDescription>
          {checkout
            ? "Confira seus materiais e os dados de identificação."
            : `${count} ${count === 1 ? "item selecionado" : "itens selecionados"}`}
        </SheetDescription>

        {items.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={46} />
            <h3>Seu carrinho está vazio</h3>
            <p>Explore os materiais e encontre seu próximo passo.</p>

            <button className="gold-button" onClick={() => onOpenChange(false)}>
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

            {checkout ? (
              <CheckoutFields onBack={() => onCheckout(false)} />
            ) : (
              <CartActions
                onCheckout={() => onCheckout(true)}
                onClose={() => onOpenChange(false)}
              />
            )}
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}

const CheckoutFields = ({ onBack }: { onBack: () => void }) => {
  return (
    <div className="checkout-fields">
      <label>
        Nome completo
        <input autoComplete="name" placeholder="Seu nome" />
      </label>

      <label>
        E-mail
        <input type="email" autoComplete="email" placeholder="seu@email.com" />
      </label>

      <div className="integration-notice">
        <ShieldCheck size={20} />
        <p>O pagamento será iniciado após a confirmação dos dados da compra.</p>
      </div>

      <button className="gold-button" disabled>
        CONTINUAR
      </button>

      <button className="details-button" onClick={onBack}>
        VOLTAR AO CARRINHO
      </button>
    </div>
  )
}

const CartActions = ({
  onCheckout,
  onClose,
}: {
  onCheckout: () => void
  onClose: () => void
}) => {
  return (
    <>
      <button className="gold-button" onClick={onCheckout}>
        CONTINUAR PARA O RESUMO <ArrowRight size={14} />
      </button>

      <button className="details-button" onClick={onClose}>
        CONTINUAR EXPLORANDO
      </button>

      <p className="cart-disclaimer">
        Os produtos selecionados permanecem no carrinho durante esta visita.
      </p>
    </>
  )
}
