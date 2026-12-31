import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { toast } from "react-toastify"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"

import { login, register } from "@/services/authService"
import type { Customer } from "@/services/authService"

type AuthDialogProps = {
  mode: "login" | "register" | null
  onClose: () => void
  onSwitch: (mode: "login" | "register") => void
  onAuthenticated: (customer: Customer) => void
}

export const AuthDialog = ({
  mode,
  onClose,
  onSwitch,
  onAuthenticated,
}: AuthDialogProps) => {
  const [loading, setLoading] = useState(false)
  const [credentialsInvalid, setCredentialsInvalid] = useState(false)

  const switchMode = (nextMode: "login" | "register") => {
    setCredentialsInvalid(false)
    onSwitch(nextMode)
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setCredentialsInvalid(false)
    setLoading(true)

    const formData = new FormData(event.currentTarget)

    const email = String(formData.get("email") || "")
    const password = String(formData.get("password") || "")

    try {
      const customer =
        mode === "register"
          ? await register({
              name: String(formData.get("name") || ""),
              email,
              password,
            })
          : await login({ email, password })

      onAuthenticated(customer)
      onClose()
    } catch {
      if (mode === "login") {
        setCredentialsInvalid(true)
        toast.error("E-mail ou senha incorreto.")
      } else {
        toast.error("Não foi possível realizar o cadastro.")
      }
    } finally {
      setLoading(false)
    }
  }

  const invalidFieldClass = credentialsInvalid
    ? "!border-red-500 focus:!border-red-500 focus:!ring-red-500"
    : ""

  return (
    <Dialog open={mode !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="shop-dialog">
        <span className="eyebrow">ADVOGADO DO MEI</span>

        <DialogTitle>
          {mode === "register" ? "Crie sua conta" : "Bem-vindo de volta"}
        </DialogTitle>

        <DialogDescription>
          {mode === "register"
            ? "Seus materiais e conhecimento em um só lugar."
            : "Acesse sua conta para acompanhar seus materiais."}
        </DialogDescription>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === "register" && (
            <label>
              Nome completo
              <input
                name="name"
                required
                autoComplete="name"
                placeholder="Seu nome"
              />
            </label>
          )}

          <label>
            E-mail
            <input
              name="email"
              required
              type="email"
              autoComplete="email"
              placeholder="seu@email.com"
              aria-invalid={credentialsInvalid}
              onChange={() => setCredentialsInvalid(false)}
              className={invalidFieldClass}
            />
          </label>

          <label>
            Senha
            <input
              name="password"
              required
              type="password"
              minLength={8}
              autoComplete={
                mode === "register" ? "new-password" : "current-password"
              }
              placeholder="Mínimo de 8 caracteres"
              aria-invalid={credentialsInvalid}
              onChange={() => setCredentialsInvalid(false)}
              className={invalidFieldClass}
            />
          </label>

          <button className="gold-button" type="submit" disabled={loading}>
            {loading
              ? "AGUARDE..."
              : mode === "register"
                ? "CRIAR CONTA"
                : "ENTRAR"}
            {!loading && <ArrowRight size={15} />}
          </button>
        </form>

        <p className="auth-switch">
          {mode === "register"
            ? "Já tem uma conta?"
            : "Ainda não tem uma conta?"}{" "}
          <button
            type="button"
            onClick={() =>
              switchMode(mode === "register" ? "login" : "register")
            }
          >
            {mode === "register" ? "Faça login" : "Cadastre-se"}
          </button>
        </p>
      </DialogContent>
    </Dialog>
  )
}
