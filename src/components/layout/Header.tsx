import { useEffect, useState } from "react"
import { User, LogOut, Menu, Package, ShoppingBag, X } from "lucide-react"
import { useLocation, useNavigate } from "react-router-dom"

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

const links = [
  ["#inicio", "Início"],
  ["#materiais", "Materiais"],
  ["#consultoria", "Consultoria"],
  ["#premium", "Premium"],
  ["#sobre", "Sobre"],
] as const

export const Header = ({
  cartCount,
  onAuth,
  onCart,
  onOrders,
  customer,
  onLogout,
}: HeaderProps) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (!menuOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false)
    }

    document.addEventListener("keydown", closeOnEscape)
    return () => document.removeEventListener("keydown", closeOnEscape)
  }, [menuOpen])

  const scrollToSection = (hash: string) => {
    const section = document.getElementById(hash.slice(1))
    section?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) return

    const frame = requestAnimationFrame(() => scrollToSection(location.hash))
    return () => cancelAnimationFrame(frame)
  }, [location.hash, location.pathname])

  const navigateToSection = (hash: string) => {
    setMenuOpen(false)

    if (location.pathname !== "/") {
      navigate({ pathname: "/", hash })
      return
    }

    navigate({ hash })
    requestAnimationFrame(() => scrollToSection(hash))
  }

  const navigation = links.map(([href, label]) => (
    <a
      href={`/${href}`}
      onClick={(event) => {
        event.preventDefault()
        navigateToSection(href)
      }}
      key={href}
    >
      {label}
    </a>
  ))

  return (
    <header className="site-header">
      <div className="header-inner">
        <a
          className="wordmark"
          href="/#inicio"
          onClick={(event) => {
            event.preventDefault()
            navigateToSection("#inicio")
          }}
        >
          <Wordmark />
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {navigation}
        </nav>

        <div className="header-actions">
          {customer ? (
            <>
              <div className="header-action-link inline-flex items-center gap-2">
                <User size={17} />
                <span>Olá, {customer.name}!</span>
              </div>

              <button
                type="button"
                className="header-action-link inline-flex items-center gap-2"
                onClick={onOrders}
              >
                <Package size={17} />
                <span>Meus pedidos</span>
              </button>

              <button
                type="button"
                className="login-button header-logout inline-flex items-center gap-2"
                onClick={onLogout}
              >
                <LogOut size={17} />
                <span>Sair</span>
              </button>
            </>
          ) : (
            <>
              <button className="login-button" onClick={() => onAuth("login")}>
                Login
              </button>
              <button
                className="register-button"
                onClick={() => onAuth("register")}
              >
                Cadastro
              </button>
            </>
          )}

          <button
            className="cart-button"
            aria-label={`Carrinho (${cartCount} itens)`}
            onClick={onCart}
          >
            <ShoppingBag size={19} />
            <span>{cartCount}</span>
          </button>

          <button
            className="mobile-toggle"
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
            className="mobile-nav mobile-nav-drawer"
            aria-label="Navegação móvel"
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

            {navigation}

            {customer && (
              <div className="mobile-menu-greeting py-2">
                Olá, {customer.name}
              </div>
            )}

            <button
              type="button"
              className="mobile-menu-item"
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
              className="mobile-menu-item"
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
                className="mobile-menu-item mobile-menu-logout"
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
                  className="mobile-menu-item"
                  onClick={() => {
                    onAuth("login")
                    setMenuOpen(false)
                  }}
                >
                  Login
                </button>

                <button
                  type="button"
                  className="mobile-menu-item"
                  onClick={() => {
                    onAuth("register")
                    setMenuOpen(false)
                  }}
                >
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
