import { ArrowRight } from "lucide-react"

import office from "@/assets/webp/office.webp"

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
          Segurança jurídica para as
          <br />
          decisões do seu <em>negócio</em>
        </h2>
        <p>
          Cada negócio possui desafios próprios. Por isso, oferecemos orientação
          jurídica direcionada à realidade do microempreendedor, ajudando a
          esclarecer dúvidas, compreender obrigações e identificar soluções
          adequadas.
        </p>
        <div className="service-detail">
          <h3>Consultoria jurídica individual</h3>
          <p>
            Atendimento personalizado para analisar sua situação, esclarecer
            questões jurídicas e orientar seus próximos passos com
            responsabilidade e clareza.
          </p>
          <div>
            <span>Atendimento on-line</span>
            <span>Valor sob consulta</span>
          </div>
        </div>
        <button
          className="gold-button"
          onClick={() => onInfo("Consultoria jurídica")}
        >
          SOLICITAR CONSULTORIA <ArrowRight size={15} />
        </button>
      </div>
    </section>
  )
}
