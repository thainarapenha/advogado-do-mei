import {
  CheckCircle2,
  LockKeyhole,
  ShoppingBag,
  Smartphone,
  Trash2,
} from "lucide-react"
import { useNavigate } from "react-router-dom"

import { Wordmark } from "@/components/layout/Wordmark"
import { useCart } from "@/hooks/useCart"
import { currency } from "@/lib/shop"

type CheckoutPageProps = {
  cart: ReturnType<typeof useCart>
}

export const CheckoutPage = ({ cart }: CheckoutPageProps) => {
  const navigate = useNavigate()

  return (
    <main className="min-h-screen bg-white">
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="/" onClick={(event) => {
            event.preventDefault()
            navigate("/")
          }}>
            <Wordmark />
          </a>
        </div>
      </header>

      <div className="mx-auto w-full max-w-6xl px-5 py-7 md:px-8 md:py-9">
        {cart.items.length === 0 ? (
          <section className="flex min-h-80 flex-col items-center justify-center gap-4 rounded-xl border border-[#B8C8DA] bg-white p-8 text-center">
            <ShoppingBag size={42} className="text-[#24466F]" />

            <h2 className="text-xl font-semibold text-[#172D4B]">
              Seu carrinho está vazio
            </h2>

            <p className="text-sm text-[#526B89]">
              Adicione materiais antes de iniciar o checkout.
            </p>

            <button
              type="button"
              className="gold-button mt-3"
              onClick={() => navigate("/")}
            >
              CONHECER MATERIAIS
            </button>
          </section>
        ) : (
          <div className="grid items-stretch gap-6 lg:grid-cols-[1.55fr_0.85fr]">
            <section className="flex h-[calc(100dvh-145px)] min-h-[380px] flex-col overflow-hidden rounded-xl border border-[#B8C8DA] bg-white p-5 md:py-2">
              <div className="mb-5 shrink-0">
                <h2 className="text-md font-semibold text-[#172D4B]">
                  Finalizar compra
                </h2>

                <p className="mt-1 text-xs text-[#526B89]">
                  Confira os produtos selecionados.
                </p>
              </div>

              <div className="min-h-0 flex-1 divide-y divide-[#D5DFEA] overflow-y-auto pr-2">
                {cart.items.map((item) => {
                  const product = cart.productsById[item.productId]

                  if (!product) return null

                  return (
                    <div
                      key={item.productId}
                      className="flex items-center gap-4 border-b border-[#D5DFEA] py-4 last:border-b-0"
                    >
                      <div className="relative flex h-[76px] w-[62px] shrink-0 items-center justify-center overflow-hidden rounded-md border border-[#B8C8DA] bg-white">
                        <ShoppingBag
                          size={24}
                          className="absolute text-[#8BA1BC]"
                        />

                        {product.cover?.trim() && (
                          <img
                            src={product.cover}
                            alt={product.name}
                            className="relative z-10 h-full w-full object-contain"
                            loading="lazy"
                            onError={(event) => {
                              event.currentTarget.style.display = "none"
                            }}
                          />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <strong className="block text-sm font-semibold text-[#172D4B]">
                          {product.name}
                        </strong>

                        <span className="mt-1 block text-xs text-[#526B89]">
                          {product.format}
                        </span>
                      </div>

                      <div className="flex shrink-0 flex-row items-end gap-4">
                        <strong className="text-sm font-semibold text-[#172D4B]">
                          {currency(product.price)}
                        </strong>

                        <button
                          type="button"
                          aria-label={`Remover ${product.name} do carrinho`}
                          title="Remover produto"
                          onClick={() => cart.remove(item.productId)}
                          className="shrink-0 text-[#526B89] transition-colors hover:text-red-600"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>

            <aside className="flex h-[calc(100dvh-145px)] min-h-[380px] flex-col rounded-xl border border-[#B8C8DA] bg-white p-5 shadow-sm md:p-6">
              <div className="flex items-center gap-3 border-b border-[#D5DFEA] pb-5">
                <ShoppingBag size={20} className="text-[#24466F]" />

                <h2 className="font-semibold text-[#172D4B]">
                  Forma de pagamento
                </h2>
              </div>

              <div className="border-t border-[#D5DFEA] py-5">
                <div className="flex items-center gap-3 rounded-lg border border-[#24466F] bg-[#F2F6FA] p-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#DCE6F0] text-[#24466F]">
                    <Smartphone size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <strong className="text-sm text-[#172D4B]">
                      PIX
                    </strong>

                    <p className="mt-1 text-xs text-[#526B89]">
                      Pagamento instantâneo
                    </p>
                  </div>

                  <CheckCircle2 size={20} className="shrink-0 text-[#24466F]" />
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#D5DFEA] py-5">
                <span className="font-semibold text-[#172D4B]">
                  Total a pagar
                </span>

                <strong className="text-2xl font-semibold text-[#24466F]">
                  {currency(cart.total)}
                </strong>
              </div>

              <button
                type="button"
                className="dark-button mt-2 w-full cursor-not-allowed text-black"
              >
                FINALIZAR COMPRA
              </button>

              <button
                type="button"
                onClick={() => navigate("/")}
                className="white-button mt-2 w-full cursor-not-allowed text-black"
              >
                CONTINUAR NAVEGANDO
              </button>

              <div className="mt-5 flex items-center justify-center gap-2 border-t border-[#D5DFEA] pt-5 text-xs text-[#526B89]">
                <LockKeyhole size={15} className="shrink-0 text-[#24466F]" />
                <span>Pagamento protegido.</span>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  )
}