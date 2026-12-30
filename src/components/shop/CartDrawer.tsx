import { ArrowRight, ShieldCheck, ShoppingBag } from "lucide-react"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet"
import { CartItem } from "@/components/shop/CartItem"
import { CartSummary } from "@/components/shop/CartSummary"
import { products, type CartItem as CartItemType } from "@/lib/shop"

type CartDrawerProps = {
  open: boolean
  checkout: boolean
  items: CartItemType[]
  count: number
  total: number
  onOpenChange: (open: boolean) => void
  onCheckout: (checkout: boolean) => void
  onQuantityChange: (id: string, quantity: number) => void
}

export const CartDrawer = ({
  open,
  checkout,
  items,
  count,
  total,
  onOpenChange,
  onCheckout,
  onQuantityChange,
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
                const product = products.find(
                  (candidate) => candidate.id === item.id,
                )
                return product ? (
                  <CartItem
                    key={item.id}
                    item={item}
                    product={product}
                    onQuantityChange={onQuantityChange}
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

function CheckoutFields({ onBack }: { onBack: () => void }) {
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
        <p>
          O pagamento ainda não está disponível. Nenhuma compra será realizada e
          seus dados não serão enviados.
        </p>
      </div>
      <button className="gold-button" disabled>
        PAGAMENTO EM BREVE
      </button>
      <button className="details-button" onClick={onBack}>
        VOLTAR AO CARRINHO
      </button>
    </div>
  )
}

function CartActions({
  onCheckout,
  onClose,
}: {
  onCheckout: () => void
  onClose: () => void
}) {
  return (
    <>
      <button className="gold-button" onClick={onCheckout}>
        CONTINUAR PARA O RESUMO <ArrowRight size={14} />
      </button>
      <button className="details-button" onClick={onClose}>
        CONTINUAR EXPLORANDO
      </button>
      <p className="cart-disclaimer">
        Valores demonstrativos. Carrinho mantido apenas durante esta visita.
      </p>
    </>
  )
}
