import { useCallback, useEffect, useState } from "react"
import { ArrowLeft, ShoppingBag } from "lucide-react"
import { useNavigate } from "react-router-dom"

import { AuthDialog } from "@/components/dialogs/AuthDialog"
import { Header } from "@/components/layout/Header"
import { OrderCard } from "@/components/orders/OrderCard"
import { OrdersEmptyState } from "@/components/orders/OrdersEmptyState"
import { OrdersErrorState } from "@/components/orders/OrdersErrorState"
import { OrdersLoadingState } from "@/components/orders/OrdersLoadingState"
import { OrdersPageHeading } from "@/components/orders/OrdersPageHeading"
import { CartDrawer } from "@/components/shop/CartDrawer"
import { useCart } from "@/hooks/useCart"
import { getCurrentCustomer } from "@/services/customerService"
import { logout } from "@/services/authService"
import type { Customer } from "@/services/authService"
import { getToken, removeToken } from "@/services/authStorage"
import { getOrders, type Order } from "@/services/ordersService"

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

  const loadOrders = useCallback(() => {
    if (!customer) return Promise.resolve()

    setLoading(true)
    setError(null)

    return getOrders()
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
    if (customer) void loadOrders()
  }, [customer, loadOrders])

  const openOrders = () => {
    if (!customer) setAuth("login")
  }

  const totalItems = orders.reduce(
    (total, order) =>
      total + (Array.isArray(order.items) ? order.items.length : 0),
    0,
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

          <OrdersPageHeading
            orderCount={orders.length}
            itemCount={totalItems}
            showSummary={Boolean(customer && !loading && orders.length > 0)}
          />

          {!customer && !loading && (
            <section className="rounded-xl border border-[#B8C8DA] bg-white p-8 text-center shadow-sm">
              <ShoppingBag className="mx-auto mb-4 text-[#24466F]" size={40} />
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

          {customer && loading && <OrdersLoadingState />}

          {customer && !loading && error && (
            <OrdersErrorState
              message={error}
              onRetry={() => void loadOrders()}
            />
          )}

          {customer && !loading && !error && orders.length === 0 && (
            <OrdersEmptyState onExplore={() => navigate("/")} />
          )}

          {customer && !loading && !error && orders.length > 0 && (
            <div className="grid gap-4">
              {orders.map((order) => (
                <OrderCard
                  key={order.id}
                  order={order}
                  expanded={expandedOrder === order.id}
                  onToggle={(orderId) =>
                    setExpandedOrder((current) =>
                      current === orderId ? null : orderId,
                    )
                  }
                />
              ))}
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
