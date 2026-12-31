import { useRef, useState } from "react"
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
import { useCheckout } from "@/hooks/useCheckout"
import { useProducts } from "@/hooks/useProducts"
import { notifyCartAdd, notifyCartRemoved } from "@/lib/cartNotifications"
import { logout } from "@/services/authService"
import type { Customer } from "@/services/authService"
import type { Product } from "@/lib/shop"

type HomePageProps = {
  cart: ReturnType<typeof useCart>
  customer: Customer | null
  onCustomerChange: (customer: Customer | null) => void
}

export const HomePage = ({
  cart,
  customer,
  onCustomerChange,
}: HomePageProps) => {
  const catalog = useProducts()
  const navigate = useNavigate()
  const checkout = useCheckout({ items: cart.items })

  const [cartOpen, setCartOpen] = useState(false)
  const [auth, setAuth] = useState<"login" | "register" | null>(null)
  const [details, setDetails] = useState<Product | null>(null)
  const [info, setInfo] = useState<string | null>(null)

  const pendingCheckout = useRef(false)
  const pendingOrders = useRef(false)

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

  const handleContinueCheckout = () => {
    if (!customer) {
      pendingCheckout.current = true
      setAuth("login")
      return
    }

    void checkout.start()
  }

  const handleAuthenticated = (authenticatedCustomer: Customer) => {
    onCustomerChange(authenticatedCustomer)
    setAuth(null)

    if (pendingCheckout.current) {
      pendingCheckout.current = false
      void checkout.start()
    }

    if (pendingOrders.current) {
      pendingOrders.current = false
      navigate("/pedidos")
    }
  }

  const handleStartNewOrder = () => {
    checkout.reset()
  }

  const handleLogout = () => {
    logout()
    onCustomerChange(null)
    cart.clear()

    pendingCheckout.current = false
    pendingOrders.current = false

    handleStartNewOrder()
    navigate("/")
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
        phase={checkout.phase}
        payment={checkout.payment}
        orderId={checkout.orderId}
        error={checkout.error}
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
