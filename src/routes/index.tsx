import { useEffect, useState } from "react"
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"

import { HomePage } from "@/pages/HomePage"
import { OrdersPage } from "@/pages/OrdersPage"
import { useCart } from "@/hooks/useCart"
import { getCurrentCustomer } from "@/services/customerService"
import { getToken, removeToken } from "@/services/authStorage"
import type { Customer } from "@/services/authService"

const AppContent = () => {
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [authLoading, setAuthLoading] = useState(true)

  const cart = useCart(customer?.id ?? null)

  useEffect(() => {
    if (!getToken()) {
      setAuthLoading(false)
      return
    }

    getCurrentCustomer()
      .then(setCustomer)
      .catch(() => {
        removeToken()
        setCustomer(null)
      })
      .finally(() => setAuthLoading(false))
  }, [])

  if (authLoading) return null

  return (
    <Routes>
      <Route
        path="/"
        element={
          <HomePage
            cart={cart}
            customer={customer}
            onCustomerChange={setCustomer}
          />
        }
      />
      <Route
        path="/pedidos"
        element={
          customer ? (
            <OrdersPage
              cart={cart}
              customer={customer}
              onCustomerChange={setCustomer}
            />
          ) : (
            <Navigate to="/" replace />
          )
        }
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
} as const
