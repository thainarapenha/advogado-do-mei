import advogado from "@/assets/webp/advogado.webp"

export const About = () => {
  return (
    <section id="sobre" className="about section-wrap">
      <div className="about-photo">
        <img
          src={advogado}
          alt="Retrato profissional ilustrativo"
          loading="lazy"
        />
        <span>CONHECIMENTO. ÉTICA. COMPROMISSO.</span>
      </div>
      <div className="editorial-copy">
        <span className="eyebrow">SOBRE O PROFISSIONAL</span>
        <h2>
          Conhecimento jurídico
          <br />
          para quem empreende.
        </h2>
        <p>
          Empreender exige decisões, responsabilidade e conhecimento. Entender
          os aspectos jurídicos do próprio negócio é parte fundamental dessa
          jornada.
        </p>
        <p>
          O Advogado do MEI nasceu para aproximar o conhecimento jurídico da
          realidade dos microempreendedores individuais, oferecendo conteúdos,
          materiais e orientações que ajudam a compreender direitos, deveres e
          obrigações.
        </p>
        <p>
          Nosso propósito é tornar a informação jurídica mais clara e acessível,
          contribuindo para que o MEI tome decisões com mais segurança e conduza
          seu negócio com consciência e responsabilidade.
        </p>
      </div>
    </section>
  )
}
