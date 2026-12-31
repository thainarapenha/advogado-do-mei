import { toast } from "react-toastify"

import type { AddItemResult } from "@/lib/shop"

export const CART_TOAST_MESSAGES = {
  added: "Produto adicionado ao carrinho.",
  removed: "Produto removido do carrinho.",
  duplicate: "Este produto já está no carrinho.",
  kitConflict:
    "Não foi possível adicionar o kit. Um ou mais materiais que fazem parte dele já estão no carrinho. Remova esses materiais para continuar.",
  componentConflict:
    "Este material já faz parte do Kit de Documentos para MEI. Remova o kit antes de adicioná-lo individualmente.",
} as const

export const notifyCartAdd = (result: AddItemResult) => {
  if (!result.errorCode) {
    toast.success(CART_TOAST_MESSAGES.added)
    return
  }

  if (result.errorCode === "duplicate") {
    toast.warning(CART_TOAST_MESSAGES.duplicate)
    return
  }

  toast.error(
    result.errorCode === "kit-conflict"
      ? CART_TOAST_MESSAGES.kitConflict
      : CART_TOAST_MESSAGES.componentConflict,
  )
}

export const notifyCartRemoved = () => {
  toast.success(CART_TOAST_MESSAGES.removed)
}
