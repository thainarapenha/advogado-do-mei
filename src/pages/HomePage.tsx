import { useEffect, useState } from "react"

import { About } from "@/components/landing/About"
import { Benefits } from "@/components/landing/Benefits"
import { Contact } from "@/components/landing/Contact"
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
import { useCart } from "@/hooks/useCart"
import { useProducts } from "@/hooks/useProducts"
import { notifyCartAdd, notifyCartRemoved } from "@/lib/cartNotifications"
import { getCurrentCustomer } from "@/services/customerService"
import { getToken, removeToken } from "@/services/authStorage"
import { logout } from "@/services/authService"
import type { Customer } from "@/services/authService"
import type { Product } from "@/lib/shop"

type HomePageProps = {
  cart: ReturnType<typeof useCart>
  onNavigateCheckout: () => void
}

export const HomePage = ({cart, onNavigateCheckout}: HomePageProps) => {
  const catalog = useProducts()

  const [cartOpen, setCartOpen] = useState(false)
  const [checkout, setCheckout] = useState(false)
  const [auth, setAuth] = useState<"login" | "register" | null>(null)
  const [details, setDetails] = useState<Product | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const [customer, setCustomer] = useState<Customer | null>(null)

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

    setCheckout(false)
    setCartOpen(true)
  }

  const removeFromCart = (productId: number) => {
    cart.remove(productId)
    notifyCartRemoved()
  }

  const openCart = () => {
    setCheckout(false)
    setCartOpen(true)
  }

  const handleLogout = () => {
    logout()
    setCustomer(null)
  }

  const handleContinueCheckout = () => {
    if (!customer) {
      setAuth("login")
      return
    }

    onNavigateCheckout()
  }

  return (
    <>
      <Header
        cartCount={cart.count}
        onAuth={setAuth}
        onCart={openCart}
        customer={customer}
        onLogout={handleLogout}
      />

      <main>
        <Hero />
        <Solutions />
        <Materials
          products={catalog.products}
          loading={catalog.loading}
          error={catalog.error}
          onAdd={addToCart}
          onDetails={setDetails}
        />
        <Consulting onInfo={setInfo} />
        <Benefits />
        <Support onInfo={setInfo} />
        <Offer products={catalog.products} onAdd={addToCart} />
        <About />
        <Contact onInfo={setInfo} />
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
      />

      <ProductDetailsDialog
        product={details}
        onClose={() => setDetails(null)}
        onAdd={addToCart}
      />

      <AuthDialog
        mode={auth}
        onClose={() => setAuth(null)}
        onSwitch={setAuth}
        onAuthenticated={setCustomer}
      />

      <InfoDialog topic={info} onClose={() => setInfo(null)} />
    </>
  )
}
