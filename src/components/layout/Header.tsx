import { useState } from "react"
import { Menu, ShoppingBag, X } from "lucide-react"

import { Wordmark } from "@/components/layout/Wordmark"
import type { Customer } from "@/services/authService"

type HeaderProps = {
  cartCount: number
  onAuth: (mode: "login" | "register") => void
  onCart: () => void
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
  customer,
  onLogout,
}: HeaderProps) => {
  const [menuOpen, setMenuOpen] = useState(false)

  const navigation = links.map(([href, label]) => (
    <a href={href} onClick={() => setMenuOpen(false)} key={href}>
      {label}
    </a>
  ))

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="wordmark" href="#inicio">
          <Wordmark />
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {navigation}
        </nav>

        <div className="header-actions">
          {customer ? (
            <>
              <span>{customer.name}</span>
              <button className="login-button" onClick={onLogout}>
                Sair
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
        <nav className="mobile-nav" aria-label="Navegação móvel">
          {navigation}
        </nav>
      )}
    </header>
  )
}
