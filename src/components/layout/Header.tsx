import { useState } from "react"
import { User, LogOut, Menu, Package, ShoppingBag, X } from "lucide-react"

import { Wordmark } from "@/components/layout/Wordmark"
import type { Customer } from "@/services/authService"

type HeaderProps = {
  cartCount: number
  onAuth: (mode: "login" | "register") => void
  onCart: () => void
  onOrders: () => void
  customer: Customer | null
  onLogout: () => void
}

export const Header = ({
  cartCount,
  onAuth,
  onCart,
  onOrders,
  customer,
  onLogout,
}: HeaderProps) => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="wordmark" href="/#inicio">
          <Wordmark />
        </a>

        <div className="header-actions">
          {customer ? (
            <>
              <div className="header-action-link text-white inline-flex items-center gap-2">
                <User size={17} />
                <span>Olá, {customer.name}!</span>
              </div>

              <button
                type="button"
                className="header-action-link text-white inline-flex items-center gap-2"
                onClick={onOrders}
              >
                <Package size={17} />
                <span>Meus pedidos</span>
              </button>

              <button
                type="button"
                className="login-button header-logout text-white inline-flex items-center gap-2"
                onClick={onLogout}
              >
                <LogOut size={17} />
                <span>Sair</span>
              </button>
            </>
          ) : (
            <>
              <button
                className="login-button text-white"
                onClick={() => onAuth("login")}
              >
                Login
              </button>
              <button
                type="button"
                className="register-button text-white"
                onClick={() => onAuth("register")}
              >
                Cadastro
              </button>
            </>
          )}

          <button
            type="button"
            className="cart-button !text-white"
            aria-label={`Carrinho (${cartCount} itens)`}
            onClick={onCart}
          >
            <ShoppingBag size={19} />
            <span>{cartCount}</span>
          </button>

          <button
            type="button"
            className="mobile-toggle !text-white"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className="mobile-menu-backdrop"
          role="presentation"
          onClick={() => setMenuOpen(false)}
        >
          <nav
            className="mobile-nav mobile-nav-drawer w-[75vw] max-w-none gap-y-4"
            aria-label="Menu móvel"
            aria-modal="true"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mobile-nav-header">
              <span>Menu</span>
              <button
                type="button"
                aria-label="Fechar menu"
                onClick={() => setMenuOpen(false)}
              >
                <X size={19} />
              </button>
            </div>

            {customer && (
              <div className="mobile-menu-greeting text-white py-2">
                Olá, {customer.name}
              </div>
            )}

            <button
              type="button"
              className="flex w-full items-center gap-3 py-3 text-left text-white"
              onClick={() => {
                onOrders()
                setMenuOpen(false)
              }}
            >
              <Package size={18} />
              Meus pedidos
            </button>

            <button
              type="button"
              className="flex w-full items-center gap-3 py-3 text-left text-white"
              onClick={() => {
                onCart()
                setMenuOpen(false)
              }}
            >
              <ShoppingBag size={18} />
              Carrinho
            </button>

            {customer ? (
              <button
                type="button"
                className="flex w-full items-center gap-3 py-3 text-left text-white"
                onClick={() => {
                  onLogout()
                  setMenuOpen(false)
                }}
              >
                <LogOut size={18} />
                Sair
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="flex w-full items-center gap-3 py-3 text-left text-white"
                  onClick={() => {
                    onAuth("login")
                    setMenuOpen(false)
                  }}
                >
                  <User size={18} />
                  Login
                </button>

                <button
                  type="button"
                  className="flex w-full items-center gap-3 py-3 text-left text-white"
                  onClick={() => {
                    onAuth("register")
                    setMenuOpen(false)
                  }}
                >
                  <User size={18} />
                  Cadastro
                </button>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}