import { BrowserRouter, Route, Routes } from "react-router-dom"

import { HomePage } from "@/pages/HomePage"
import { OrdersPage } from "@/pages/OrdersPage"
import { useCart } from "@/hooks/useCart"

const AppContent = () => {
  const cart = useCart()

  return (
    <Routes>
      <Route path="/" element={<HomePage cart={cart} />} />
      <Route path="/pedidos" element={<OrdersPage cart={cart} />} />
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
} as const
