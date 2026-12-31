import { useEffect, useMemo, useState } from "react"
import {
  ArrowLeft,
  ChevronDown,
  LoaderCircle,
  ShoppingBag,
} from "lucide-react"
import { useNavigate } from "react-router-dom"

import { AuthDialog } from "@/components/dialogs/AuthDialog"
import { Header } from "@/components/layout/Header"
import { CartDrawer } from "@/components/shop/CartDrawer"
import { useCart } from "@/hooks/useCart"
import { currency } from "@/lib/shop"
import { getCurrentCustomer } from "@/services/customerService"
import { logout } from "@/services/authService"
import { getToken, removeToken } from "@/services/authStorage"
import { getOrders, type Order } from "@/services/ordersService"
import type { Customer } from "@/services/authService"

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date))

const formatStatus = (status: string) => {
  const labels: Record<string, string> = {
    pending: "Pendente",
    paid: "Pago",
    approved: "Aprovado",
    cancelled: "Cancelado",
    canceled: "Cancelado",
    completed: "Concluído",
  }

  return labels[status.toLowerCase()] ?? status
}

const statusClass = (status: string) => {
  const normalized = status.toLowerCase()

  if (["paid", "approved", "completed"].includes(normalized)) {
    return "border-emerald-200 bg-emerald-50 text-emerald-700"
  }

  if (["cancelled", "canceled"].includes(normalized)) {
    return "border-red-200 bg-red-50 text-red-700"
  }

  return "border-[#E4C98A] bg-[#FFF9EC] text-[#8A6A2C]"
}

const paymentStatus = (order: Order) => {
  const status = order.payment_status ?? order.payment?.status

  return status ? formatStatus(status) : "Não informado pela API"
}

const paymentMethod = (order: Order) =>
  order.payment_method ??
  order.payment?.payment_method ??
  order.payment?.method ??
  "Não informado"

type OrdersPageProps = {
  cart: ReturnType<typeof useCart>
}

export const OrdersPage = ({ cart }: OrdersPageProps) => {
  const navigate = useNavigate()

  const [customer, setCustomer] = useState<Customer | null>(null)
  const [auth, setAuth] = useState<"login" | "register" | null>(null)
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [expandedOrder, setExpandedOrder] = useState<number | null>(null)
  const [cartOpen, setCartOpen] = useState(false)

  const openOrders = () => {
    if (customer) return
    setAuth("login")
  }

  useEffect(() => {
    if (!getToken()) {
      setLoading(false)
      setAuth("login")
      return
    }

    getCurrentCustomer()
      .then(setCustomer)
      .catch(() => {
        removeToken()
        setLoading(false)
        setAuth("login")
      })
  }, [])

  useEffect(() => {
    if (!customer) return

    setLoading(true)
    setError(null)

    getOrders()
      .then(setOrders)
      .catch((requestError) => {
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Não foi possível carregar seus pedidos.",
        )
      })
      .finally(() => setLoading(false))
  }, [customer])

  const totalItems = useMemo(
    () =>
      orders.reduce(
        (total, order) =>
          total + (Array.isArray(order.items) ? order.items.length : 0),
        0,
      ),
    [orders],
  )

  const handleLogout = () => {
    logout()
    setCustomer(null)
    setOrders([])
    setAuth(null)
  }

  return (
    <>
      <Header
        cartCount={cart.count}
        onAuth={setAuth}
        onCart={() => setCartOpen(true)}
        onOrders={openOrders}
        customer={customer}
        onLogout={handleLogout}
      />

      <main className="min-h-screen bg-[#F8FAFC] px-5 py-10 text-[#172D4B] md:px-8">
        <div className="mx-auto max-w-6xl">
          <button
            type="button"
            className="mb-7 inline-flex items-center gap-2 text-xs font-semibold text-[#526B89] transition-colors hover:text-[#24466F]"
            onClick={() => navigate("/")}
          >
            <ArrowLeft size={15} />
            Voltar à loja
          </button>

          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[2px] text-[#B58B45]">
                Área do cliente
              </p>

              <h1 className="font-editorial text-4xl text-[#172D4B] md:text-5xl">
                Meus pedidos
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-[#526B89]">
                Consulte seus pedidos, materiais adquiridos e o andamento do
                pagamento.
              </p>
            </div>

            {customer && !loading && orders.length > 0 && (
              <span className="text-xs text-[#526B89]">
                {orders.length} {orders.length === 1 ? "pedido" : "pedidos"} ·{" "}
                {totalItems} {totalItems === 1 ? "item" : "itens"}
              </span>
            )}
          </div>

          {!customer && !loading && (
            <section className="rounded-xl border border-[#B8C8DA] bg-white p-8 text-center shadow-sm">
              <ShoppingBag
                className="mx-auto mb-4 text-[#24466F]"
                size={40}
              />

              <h2 className="text-xl font-semibold">
                Entre para consultar seus pedidos
              </h2>

              <p className="mx-auto mt-2 max-w-md text-sm text-[#526B89]">
                O histórico é privado e só pode ser acessado pela conta que
                realizou os pedidos.
              </p>

              <button
                type="button"
                className="mt-6 rounded-sm bg-[#B58B45] px-5 py-3 text-[10px] font-bold tracking-wide text-white"
                onClick={() => setAuth("login")}
              >
                ENTRAR NA MINHA CONTA
              </button>
            </section>
          )}

          {customer && loading && (
            <div className="flex min-h-64 items-center justify-center gap-3 rounded-xl border border-[#B8C8DA] bg-white text-sm text-[#526B89]">
              <LoaderCircle
                className="animate-spin text-[#B58B45]"
                size={20}
              />
              Carregando seus pedidos...
            </div>
          )}

          {customer && !loading && error && (
            <section className="rounded-xl border border-red-200 bg-white p-8 text-center">
              <h2 className="font-semibold text-red-700">
                Não foi possível carregar seus pedidos
              </h2>

              <p className="mt-2 text-sm text-[#526B89]">{error}</p>

              <button
                type="button"
                className="mt-5 rounded-sm border border-[#24466F] px-4 py-2 text-xs font-semibold text-[#24466F]"
                onClick={() => window.location.reload()}
              >
                TENTAR NOVAMENTE
              </button>
            </section>
          )}

          {customer && !loading && !error && orders.length === 0 && (
            <section className="rounded-xl border border-[#B8C8DA] bg-white p-10 text-center shadow-sm">
              <ShoppingBag
                className="mx-auto mb-4 text-[#8BA1BC]"
                size={40}
              />

              <h2 className="text-xl font-semibold">
                Você ainda não fez nenhum pedido
              </h2>

              <p className="mx-auto mt-2 max-w-md text-sm text-[#526B89]">
                Explore os materiais disponíveis e encontre recursos para sua
                rotina jurídica.
              </p>

              <button
                type="button"
                className="mt-6 rounded-sm bg-[#B58B45] px-5 py-3 text-[10px] font-bold tracking-wide text-white"
                onClick={() => navigate("/")}
              >
                CONHECER MATERIAIS
              </button>
            </section>
          )}

          {customer && !loading && !error && orders.length > 0 && (
            <div className="grid gap-4">
              {orders.map((order) => {
                const orderStatus = order.status || "pending"
                const isExpanded = expandedOrder === order.id

                // A API pode retornar pedidos sem a propriedade items.
                const orderItems = Array.isArray(order.items)
                  ? order.items
                  : []

                return (
                  <article
                    key={order.id}
                    className="overflow-hidden rounded-xl border border-[#B8C8DA] bg-white shadow-sm"
                  >
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 p-5 text-left md:p-6"
                      onClick={() =>
                        setExpandedOrder(isExpanded ? null : order.id)
                      }
                      aria-expanded={isExpanded}
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#526B89]">
                          Pedido #{order.id}
                        </p>

                        <p className="mt-1 text-xs text-[#8BA1BC]">
                          Solicitado em {formatDate(order.created_at)}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span
                          className={`rounded-full border px-3 py-1 text-[10px] font-semibold ${statusClass(orderStatus)}`}
                        >
                          {formatStatus(orderStatus)}
                        </span>

                        <ChevronDown
                          size={17}
                          className={`text-[#526B89] transition-transform ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </div>
                    </button>

                    <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-[#E5ECF2] px-5 py-4 text-xs md:px-6">
                      <span>
                        <strong className="mr-1 text-[#172D4B]">
                          Total:
                        </strong>
                        {currency(Number(order.total_amount))}
                      </span>

                      <span>
                        <strong className="mr-1 text-[#172D4B]">
                          Pagamento:
                        </strong>
                        {paymentStatus(order)}
                      </span>

                      <span>
                        <strong className="mr-1 text-[#172D4B]">
                          Método:
                        </strong>
                        {paymentMethod(order)}
                      </span>
                    </div>

                    {isExpanded && (
                      <div className="border-t border-[#E5ECF2] bg-[#FBFCFD] px-5 py-5 md:px-6">
                        <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-[#526B89]">
                          Produtos adquiridos
                        </p>

                        {orderItems.length > 0 ? (
                          <div className="divide-y divide-[#E5ECF2]">
                            {orderItems.map((item) => (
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
                        ) : (
                          <p className="py-3 text-sm text-[#8BA1BC]">
                            Os produtos deste pedido não foram informados pela
                            API.
                          </p>
                        )}

                        <p className="mt-4 border-t border-[#E5ECF2] pt-4 text-[11px] text-[#8A6A2C]">
                          Pagamento simulado. Este histórico não confirma
                          aprovação ou quitação quando o status real estiver
                          pendente.
                        </p>
                      </div>
                    )}
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </main>

      <CartDrawer
        open={cartOpen}
        items={cart.items}
        productsById={cart.productsById}
        count={cart.count}
        total={cart.total}
        onOpenChange={setCartOpen}
        onRemove={cart.remove}
        onContinue={() => navigate("/")}
        onStartNewOrder={() => undefined}
        phase="idle"
        payment={null}
        orderId={null}
        error={null}
      />

      <AuthDialog
        mode={auth}
        onClose={() => setAuth(null)}
        onSwitch={setAuth}
        onAuthenticated={(authenticatedCustomer) => {
          setCustomer(authenticatedCustomer)
          setAuth(null)
        }}
      />
    </>
  )
}
