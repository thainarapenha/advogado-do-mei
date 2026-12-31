import { ArrowRight, ShieldCheck } from "lucide-react"

import banner from "@/assets/webp/docusign.webp"

export const Hero = () => {
  return (
    <section id="inicio" className="hero">
      <div className="hero-photo">
        <img
          src={banner}
          alt="Profissional em um escritório, fotografia ilustrativa"
          fetchPriority="high"
        />
      </div>
      <div className="hero-content hero-content-animated">
        <span className="eyebrow hero-item-animated">ADVOGADO DO MEI</span>
        <h1 className="hero-item-animated hero-item-delay-1">
          Conhecimento jurídico estratégico
          <br className="desktop-break" /> <em>para quem empreende.</em>
        </h1>
        <p className="hero-item-animated hero-item-delay-2">
          Tenha acesso a materiais práticos, ferramentas profissionais e
          orientação
          <br className="desktop-break" /> especializada para simplificar sua
          rotina jurídica.
        </p>
        <a
          className="gold-button hero-item-animated hero-item-delay-3"
          href="#materiais"
        >
          CONHECER MATERIAIS <ArrowRight size={15} />
        </a>
        <div className="hero-reassurance hero-item-animated hero-item-delay-4">
          <ShieldCheck size={14} />
          <span>Conhecimento prático. Orientação responsável.</span>
        </div>
      </div>
    </section>
  )
}
