import { ArrowRight, Check, Layers3 } from "lucide-react"

import { products, type Product } from "@/lib/shop"

type OfferProps = { onAdd: (product: Product) => void }

export const Offer = ({ onAdd }: OfferProps) => {
  function addCombo() {
    const combo = products.find((product) => product.id === "combo")
    if (combo) onAdd(combo)
  }

  return (
    <section className="offer section-wrap">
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
        <p>Um investimento em conhecimento.</p>
        <del>De R$ 129,80 por</del>
        <strong>
          R$ 109<span>,90</span>
        </strong>
        <span className="offer-payment">Valor demonstrativo à vista</span>
        <div className="offer-divider" />
        <button className="gold-button" onClick={addCombo}>
          GARANTIR MEU ACESSO <ArrowRight size={14} />
        </button>
        <small>Condições de pagamento a definir.</small>
      </div>
    </section>
  )
}
