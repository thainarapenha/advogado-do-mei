import { ArrowRight, MessageCircle } from "lucide-react"

import suport from "@/assets/webp/atendimento.webp"

type SupportProps = { onInfo: (topic: string) => void }

export const Support = ({ onInfo }: SupportProps) => {
  return (
    <section className="support section-wrap">
      <div className="support-banner">
        <div>
          <span className="eyebrow">SUPORTE DE VERDADE</span>
          <h2>
            Seu conhecimento não precisa
            <br />
            caminhar sozinho.
          </h2>
          <p>
            Conte com suporte para esclarecer dúvidas sobre
            <br className="desktop-break" /> os materiais e sua experiência de
            compra.
          </p>
          <button
            className="support-link"
            onClick={() => onInfo("Atendimento pelo WhatsApp")}
          >
            <MessageCircle size={17} /> FALE COM O SUPORTE{" "}
            <ArrowRight size={15} />
          </button>
        </div>
        <img
          src={suport}
          alt="Profissional disponível para atendimento, imagem ilustrativa"
          loading="lazy"
        />
      </div>
    </section>
  )
}
