type OrdersErrorStateProps = {
  message: string
  onRetry: () => void
}

export const OrdersErrorState = ({
  message,
  onRetry,
}: OrdersErrorStateProps) => (
  <section className="rounded-xl border border-red-200 bg-white p-8 text-center">
    <h2 className="font-semibold text-red-700">
      Não foi possível carregar seus pedidos
    </h2>

    <p className="mt-2 text-sm text-[#526B89]">{message}</p>

    <button
      type="button"
      className="mt-5 rounded-sm border border-[#24466F] px-4 py-2 text-xs font-semibold text-[#24466F]"
      onClick={onRetry}
    >
      TENTAR NOVAMENTE
    </button>
  </section>
)
