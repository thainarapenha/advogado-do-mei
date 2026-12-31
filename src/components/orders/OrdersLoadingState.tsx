import { LoaderCircle } from "lucide-react"

export const OrdersLoadingState = () => (
  <div className="flex min-h-64 items-center justify-center gap-3 rounded-xl border border-[#B8C8DA] bg-white text-sm text-[#526B89]">
    <LoaderCircle className="animate-spin text-[#B58B45]" size={20} />
    Carregando seus pedidos...
  </div>
)
