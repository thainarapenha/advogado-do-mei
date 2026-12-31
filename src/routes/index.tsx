import { BrowserRouter, Route, Routes, useNavigate } from "react-router-dom"

import { HomePage } from "@/pages/HomePage"
import { CheckoutPage } from "@/pages/CheckoutPage"
import { useCart } from "@/hooks/useCart"

const AppContent = () => {
  const cart = useCart()
  const navigate = useNavigate()

  return (
    <Routes>
      <Route
        path="/"
        element={
          <HomePage
            cart={cart}
            onNavigateCheckout={() => navigate("/checkout")}
          />
        }
      />

      <Route
        path="/checkout"
        element={<CheckoutPage cart={cart} />}
      />
    </Routes>
  )
}

export const AppRoutes = () => (
  <BrowserRouter>
    <AppContent />
  </BrowserRouter>
)

export const routes = {
  home: "/",
  checkout: "/checkout",
} as const