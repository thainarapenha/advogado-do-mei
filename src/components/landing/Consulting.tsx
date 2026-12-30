import { ArrowRight } from "lucide-react"

import office from "@/assets/jpg/office.jpg"

type ConsultingProps = { onInfo: (topic: string) => void }

export const Consulting = ({ onInfo }: ConsultingProps) => {
  return (
    <section id="consultoria" className="consulting section-wrap">
      <div className="editorial-photo">
        <img
          src={office}
          alt="Detalhe de materiais jurídicos em um escritório"
          loading="lazy"
        />
        <span className="photo-caption">
          ESTRATÉGIA COMEÇA COM UMA BOA ORIENTAÇÃO.
        </span>
      </div>
      <div className="editorial-copy">
        <span className="eyebrow">CONSULTORIA JURÍDICA</span>
        <h2>
          Orientação especializada
          <br />
          para decisões <em>mais seguras.</em>
        </h2>
        <p>
          Conte com atendimento profissional e direcionado para compreender suas
          necessidades, esclarecer dúvidas e encontrar caminhos jurídicos
          adequados ao seu contexto.
        </p>
        <div className="service-detail">
          <h3>Consultoria jurídica individual</h3>
          <p>
            Uma conversa focada nas suas necessidades, com análise do contexto e
            direcionamento profissional.
          </p>
          <div>
            <span>Atendimento on-line</span>
            <span>Valor sob orçamento</span>
          </div>
        </div>
        <button
          className="gold-button"
          onClick={() => onInfo("Consultoria jurídica")}
        >
          CONTRATAR CONSULTORIA <ArrowRight size={15} />
        </button>
      </div>
    </section>
  )
}
