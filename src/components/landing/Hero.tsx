import { ArrowDown, ArrowRight, ShieldCheck } from "lucide-react"

import banner from "@/assets/jpg/docusign.jpg"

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
      <div className="hero-content">
        <span className="eyebrow">ADVOGADO DO MEI</span>
        <h1>
          Conhecimento jurídico estratégico
          <br className="desktop-break" /> para tomar decisões
          <br className="desktop-break" /> <em>com segurança.</em>
        </h1>
        <p>
          Tenha acesso a materiais práticos, ferramentas profissionais e
          orientação
          <br className="desktop-break" /> especializada para simplificar sua
          rotina jurídica.
        </p>
        <a className="gold-button" href="#materiais">
          CONHECER MATERIAIS <ArrowRight size={15} />
        </a>
        <div className="hero-reassurance">
          <ShieldCheck size={14} />
          <span>Conhecimento prático. Orientação responsável.</span>
        </div>
        <a
          className="scroll-cue"
          href="#solucoes"
          aria-label="Conhecer as soluções"
        >
          <ArrowDown size={17} />
        </a>
      </div>
    </section>
  )
}
