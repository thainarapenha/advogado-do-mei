import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"

import { About } from "@/components/landing/About"
import { Consulting } from "@/components/landing/Consulting"
import { Hero } from "@/components/landing/Hero"
import { Materials } from "@/components/landing/Materials"
import { Offer } from "@/components/landing/Offer"
import { Solutions } from "@/components/landing/Solutions"
import { Support } from "@/components/landing/Support"
import { AuthDialog } from "@/components/dialogs/AuthDialog"
import { InfoDialog } from "@/components/dialogs/InfoDialog"
import { Footer } from "@/components/layout/Footer"
import { Header } from "@/components/layout/Header"
import { CartDrawer } from "@/components/shop/CartDrawer"
import { ProductDetailsDialog } from "@/components/dialogs/ProductDetailsDialog"
import { Reveal } from "@/components/ui/Reveal"
import { useCart } from "@/hooks/useCart"
import { useProducts } from "@/hooks/useProducts"
import { notifyCartAdd, notifyCartRemoved } from "@/lib/cartNotifications"
import { getCurrentCustomer } from "@/services/customerService"
import { getToken, removeToken } from "@/services/authStorage"
import { logout } from "@/services/authService"
import type { Customer } from "@/services/authService"
import { createOrder, type Order } from "@/services/ordersService"
import { createPixPayment, type PixPayment } from "@/services/paymentsService"
import type { Product } from "@/lib/shop"

type HomePageProps = {
  cart: ReturnType<typeof useCart>
}

type CheckoutSession = {
  order: Order
  payment: PixPayment | null
}

type CheckoutPhase = "idle" | "creating-order" | "creating-pix" | "error"

const CHECKOUT_STORAGE_KEY = "advogado-do-mei-checkout"

const loadCheckoutSession = (): CheckoutSession | null => {
  try {
    const stored = sessionStorage.getItem(CHECKOUT_STORAGE_KEY)

    if (!stored) return null

    const parsed = JSON.parse(stored) as CheckoutSession

    if (!parsed.order?.id) return null

    return parsed
  } catch {
    return null
  }
}

export const HomePage = ({ cart }: HomePageProps) => {
  const catalog = useProducts()
  const navigate = useNavigate()

  const [cartOpen, setCartOpen] = useState(false)
  const [auth, setAuth] = useState<"login" | "register" | null>(null)
  const [details, setDetails] = useState<Product | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const [customer, setCustomer] = useState<Customer | null>(null)

  const [checkoutSession, setCheckoutSession] =
    useState<CheckoutSession | null>(loadCheckoutSession)

  const [checkoutPhase, setCheckoutPhase] = useState<CheckoutPhase>("idle")
  const [checkoutError, setCheckoutError] = useState<string | null>(null)

  const checkoutInProgress = useRef(false)
  const pendingCheckout = useRef(false)
  const pendingOrders = useRef(false)

  useEffect(() => {
    if (checkoutSession) {
      sessionStorage.setItem(
        CHECKOUT_STORAGE_KEY,
        JSON.stringify(checkoutSession),
      )
    } else {
      sessionStorage.removeItem(CHECKOUT_STORAGE_KEY)
    }
  }, [checkoutSession])

  useEffect(() => {
    if (!getToken()) return

    getCurrentCustomer()
      .then(setCustomer)
      .catch(() => {
        removeToken()
        setCustomer(null)
      })
  }, [])

  const addToCart = (product: Product) => {
    const result = cart.add(product)
    notifyCartAdd(result)

    if (!result.error) {
      setDetails(null)
    }
  }

  const removeFromCart = (productId: number) => {
    cart.remove(productId)
    notifyCartRemoved()
  }

  const openCart = () => {
    setCartOpen(true)
  }

  const startCheckout = async () => {
    if (checkoutInProgress.current) return

    const storedSession = loadCheckoutSession()
    let order = storedSession?.order ?? checkoutSession?.order
    const existingPayment = storedSession?.payment ?? checkoutSession?.payment

    if (existingPayment) return
    if (!order && cart.items.length === 0) return

    checkoutInProgress.current = true
    setCheckoutError(null)

    try {
      if (!order) {
        setCheckoutPhase("creating-order")

        order = await createOrder({
          items: cart.items.map((item) => ({
            product_id: item.productId,
          })),
        })

        const newSession: CheckoutSession = {
          order,
          payment: null,
        }

        sessionStorage.setItem(CHECKOUT_STORAGE_KEY, JSON.stringify(newSession))

        setCheckoutSession(newSession)
      }

      setCheckoutPhase("creating-pix")

      const payment = await createPixPayment(order.id)

      const newSession: CheckoutSession = {
        order,
        payment,
      }

      sessionStorage.setItem(CHECKOUT_STORAGE_KEY, JSON.stringify(newSession))

      setCheckoutSession(newSession)
      setCheckoutPhase("idle")
    } catch (error) {
      const message =
        error instanceof TypeError
          ? "Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente. Seu pedido foi preservado."
          : error instanceof Error
            ? error.message
            : "Não foi possível gerar o pagamento. Tente novamente."

      setCheckoutError(message)
      setCheckoutPhase("error")
    } finally {
      checkoutInProgress.current = false
    }
  }

  const handleContinueCheckout = () => {
    if (!customer) {
      pendingCheckout.current = true
      setAuth("login")
      return
    }

    void startCheckout()
  }

  const handleAuthenticated = (authenticatedCustomer: Customer) => {
    setCustomer(authenticatedCustomer)
    setAuth(null)

    if (pendingCheckout.current) {
      pendingCheckout.current = false
      void startCheckout()
    }

    if (pendingOrders.current) {
      pendingOrders.current = false
      navigate("/pedidos")
    }
  }

  const handleStartNewOrder = () => {
    sessionStorage.removeItem(CHECKOUT_STORAGE_KEY)
    setCheckoutSession(null)
    setCheckoutError(null)
    setCheckoutPhase("idle")
  }

  const handleLogout = () => {
    logout()
    setCustomer(null)
    pendingCheckout.current = false
    pendingOrders.current = false
    handleStartNewOrder()
  }

  return (
    <>
      <Header
        cartCount={cart.count}
        onAuth={setAuth}
        onCart={openCart}
        onOrders={() => {
          if (customer) {
            navigate("/pedidos")
            return
          }
          pendingOrders.current = true
          setAuth("login")
        }}
        customer={customer}
        onLogout={handleLogout}
      />

      <main>
        <Hero />
        <Reveal>
          <Solutions />
        </Reveal>
        <Reveal delay="short">
          <Materials
            products={catalog.products}
            loading={catalog.loading}
            error={catalog.error}
            onAdd={addToCart}
            onDetails={setDetails}
          />
        </Reveal>
        <Reveal delay="medium">
          <Consulting onInfo={setInfo} />
        </Reveal>
        <Reveal>
          <Support onInfo={setInfo} />
        </Reveal>
        <Reveal delay="short">
          <Offer products={catalog.products} onAdd={addToCart} />
        </Reveal>
        <Reveal delay="medium">
          <About />
        </Reveal>
      </main>

      <Footer onInfo={setInfo} />

      <CartDrawer
        open={cartOpen}
        items={cart.items}
        productsById={cart.productsById}
        count={cart.count}
        total={cart.total}
        onOpenChange={setCartOpen}
        onRemove={removeFromCart}
        onContinue={handleContinueCheckout}
        onStartNewOrder={handleStartNewOrder}
        phase={checkoutPhase}
        payment={checkoutSession?.payment ?? null}
        orderId={checkoutSession?.order.id ?? null}
        error={checkoutError}
      />

      <ProductDetailsDialog
        product={details}
        onClose={() => setDetails(null)}
        onAdd={addToCart}
      />

      <AuthDialog
        mode={auth}
        onClose={() => {
          setAuth(null)
          pendingCheckout.current = false
          pendingOrders.current = false
        }}
        onSwitch={setAuth}
        onAuthenticated={handleAuthenticated}
      />

      <InfoDialog topic={info} onClose={() => setInfo(null)} />
    </>
  )
}
