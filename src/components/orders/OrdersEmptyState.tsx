import { ShoppingBag } from "lucide-react"

type OrdersEmptyStateProps = {
  onExplore: () => void
}

export const OrdersEmptyState = ({ onExplore }: OrdersEmptyStateProps) => (
  <section className="rounded-xl border border-[#B8C8DA] bg-white p-10 text-center shadow-sm">
    <ShoppingBag className="mx-auto mb-4 text-[#8BA1BC]" size={40} />

    <h2 className="text-xl font-semibold">Você ainda não fez nenhum pedido</h2>

    <p className="mx-auto mt-2 max-w-md text-sm text-[#526B89]">
      Explore os materiais disponíveis e encontre recursos para sua rotina
      jurídica.
    </p>

    <button
      type="button"
      className="mt-6 rounded-sm bg-[#B58B45] px-5 py-3 text-[10px] font-bold tracking-wide text-white"
      onClick={onExplore}
    >
      CONHECER MATERIAIS
    </button>
  </section>
)
