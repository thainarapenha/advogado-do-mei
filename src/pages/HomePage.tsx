import { useState } from "react"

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
import type { Product } from "@/lib/shop"

export function HomePage() {
  const cart = useCart()
  const [cartOpen, setCartOpen] = useState(false)
  const [checkout, setCheckout] = useState(false)
  const [auth, setAuth] = useState<"login" | "register" | null>(null)
  const [details, setDetails] = useState<Product | null>(null)
  const [info, setInfo] = useState<string | null>(null)

  function addToCart(product: Product) {
    cart.add(product)
    setDetails(null)
    setCheckout(false)
    setCartOpen(true)
  }

  function openCart() {
    setCheckout(false)
    setCartOpen(true)
  }

  return (
    <>
      <Header cartCount={cart.count} onAuth={setAuth} onCart={openCart} />
      <main>
        <Hero />
        <Solutions />
        <Materials onAdd={addToCart} onDetails={setDetails} />
        <Consulting onInfo={setInfo} />
        <Benefits />
        <Support onInfo={setInfo} />
        <Offer onAdd={addToCart} />
        <About />
        <Contact onInfo={setInfo} />
      </main>
      <Footer onInfo={setInfo} />
      <CartDrawer
        open={cartOpen}
        checkout={checkout}
        items={cart.items}
        count={cart.count}
        total={cart.total}
        onOpenChange={setCartOpen}
        onCheckout={setCheckout}
        onQuantityChange={cart.updateQuantity}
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
      />
      <InfoDialog topic={info} onClose={() => setInfo(null)} />
    </>
  )
}
