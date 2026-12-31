type OrdersPageHeadingProps = {
  orderCount: number
  itemCount: number
  showSummary: boolean
}

export const OrdersPageHeading = ({
  orderCount,
  itemCount,
  showSummary,
}: OrdersPageHeadingProps) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
    <div>
      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[2px] text-[#B58B45]">
        Área do cliente
      </p>

      <h1 className="font-editorial text-4xl text-[#172D4B] md:text-5xl">
        Meus pedidos
      </h1>

      <p className="mt-3 max-w-xl text-sm leading-6 text-[#526B89]">
        Consulte seus pedidos, materiais adquiridos e o andamento do pagamento.
      </p>
    </div>

    {showSummary && (
      <span className="text-xs text-[#526B89]">
        {orderCount} {orderCount === 1 ? "pedido" : "pedidos"} · {itemCount}{" "}
        {itemCount === 1 ? "item" : "itens"}
      </span>
    )}
  </div>
)
