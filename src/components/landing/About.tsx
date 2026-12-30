import advogado from "@/assets/jpg/advogado.jpg"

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
          Conheça o profissional
          <br />
          por trás dos conteúdos.
        </h2>
        <p>
          Acreditamos que o conhecimento jurídico deve ser claro, acessível e
          conectado à realidade de quem precisa dele.
        </p>
        <p>
          Este espaço reúne materiais e orientação para aproximar a informação
          da prática, com atenção às necessidades de cada pessoa e compromisso
          com uma atuação responsável.
        </p>
        <span className="about-note">
          Apresentação demonstrativa. Nome, trajetória e identificação
          profissional serão informados em breve.
        </span>
        <div className="signature">Advogado do MEI</div>
      </div>
    </section>
  )
}
