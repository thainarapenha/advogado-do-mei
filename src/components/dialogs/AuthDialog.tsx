import { useState } from "react"
import { ArrowRight } from "lucide-react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"

type AuthDialogProps = {
  mode: "login" | "register" | null
  onClose: () => void
  onSwitch: (mode: "login" | "register") => void
}

export const AuthDialog = ({ mode, onClose, onSwitch }: AuthDialogProps) => {
  const [notice, setNotice] = useState(false)
  function switchMode(nextMode: "login" | "register") {
    setNotice(false)
    onSwitch(nextMode)
  }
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
        <form
          className="auth-form"
          onSubmit={(event) => {
            event.preventDefault()
            setNotice(true)
          }}
        >
          {mode === "register" && (
            <label>
              Nome completo
              <input required autoComplete="name" placeholder="Seu nome" />
            </label>
          )}
          <label>
            E-mail
            <input
              required
              type="email"
              autoComplete="email"
              placeholder="seu@email.com"
            />
          </label>
          <label>
            Senha
            <input
              required
              type="password"
              minLength={8}
              autoComplete={
                mode === "register" ? "new-password" : "current-password"
              }
              placeholder="Mínimo de 8 caracteres"
            />
          </label>
          <button className="gold-button" type="submit">
            {mode === "register" ? "CRIAR CONTA" : "ENTRAR"}{" "}
            <ArrowRight size={15} />
          </button>
        </form>
        {notice && (
          <p role="status" className="integration-notice">
            A autenticação ainda não está conectada. Nenhuma conta foi criada e
            nenhum dado foi enviado.
          </p>
        )}
        <p className="auth-switch">
          {mode === "register"
            ? "Já tem uma conta?"
            : "Ainda não tem uma conta?"}{" "}
          <button
            onClick={() =>
              switchMode(mode === "register" ? "login" : "register")
            }
          >
            {mode === "register" ? "Faça login" : "Cadastre-se"}
          </button>
        </p>
        <small className="demo-price">
          Tela demonstrativa. Acesso disponível após a integração.
        </small>
      </DialogContent>
    </Dialog>
  )
}
