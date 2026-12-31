import { ArrowRight, Check, Layers3 } from "lucide-react"

import { currency, type Product } from "@/lib/shop"

type OfferProps = {
  products: Product[]
  onAdd: (product: Product) => void
}

export const Offer = ({ products, onAdd }: OfferProps) => {
  const bundle = products.find((product) => product.id === 6)

  function addBundle() {
    if (bundle) onAdd(bundle)
  }

  const originalPrice = bundle?.originalPrice

  return (
    <section id="premium" className="offer section-wrap">
      <div className="offer-copy">
        <span className="eyebrow">SEU PRÓXIMO PASSO</span>
        <h2>
          Tudo o que você precisa.
          <br />
          <em>Em um só combo.</em>
        </h2>
        <p>
          Conhecimento e ferramentas que se complementam para uma rotina mais
          organizada e estratégica.
        </p>
        <ul>
          <li>
            <Check /> Guia de prática jurídica em PDF
          </li>
          <li>
            <Check /> Planilhas de organização e gestão
          </li>
          <li>
            <Check /> Materiais complementares
          </li>
          <li>
            <Check /> Suporte sobre os materiais
          </li>
        </ul>
      </div>
      <div className="offer-card">
        <span className="offer-tag">COMBO ESSENCIAL</span>
        <Layers3 size={30} />
        {bundle ? (
          <>
            <p>{bundle.name}</p>
            {originalPrice && <del>De {currency(originalPrice)} por</del>}
            <strong>{currency(bundle.price)}</strong>
          </>
        ) : (
          <p>Combo indisponível no momento.</p>
        )}
        <span className="offer-payment">Valor demonstrativo à vista</span>
        <div className="offer-divider" />
        <button className="gold-button" onClick={addBundle} disabled={!bundle}>
          GARANTIR MEU ACESSO <ArrowRight size={14} />
        </button>
        <small>Condições de pagamento a definir.</small>
      </div>
    </section>
  )
}
