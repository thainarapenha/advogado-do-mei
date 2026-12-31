import type { Order } from "@/services/ordersService"

export const formatOrderDate = (date: string) =>
  new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date))

export const formatOrderStatus = (status: string) => {
  const labels: Record<string, string> = {
    pending: "Pendente",
    paid: "Pago",
    approved: "Aprovado",
    cancelled: "Cancelado",
    canceled: "Cancelado",
    completed: "Concluído",
  }

  return labels[status.toLowerCase()] ?? status
}

export const getOrderStatusClass = (status: string) => {
  const normalized = status.toLowerCase()

  if (["paid", "approved", "completed"].includes(normalized)) {
    return "border-emerald-700 bg-emerald-700 text-white"
  }

  if (["cancelled", "canceled"].includes(normalized)) {
    return "border-red-700 bg-red-700 text-white"
  }

  return "border-[#8A6A2C] bg-[#8A6A2C] text-white"
}

export const getOrderPaymentStatus = (order: Order) => {
  const status = order.payment_status ?? order.payment?.status
  return status ? formatOrderStatus(status) : "Não informado pela API"
}

export const getOrderPaymentMethod = (order: Order) =>
  order.payment_method ??
  order.payment?.payment_method ??
  order.payment?.method ??
  "Não informado"
