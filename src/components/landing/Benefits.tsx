import { SectionHeading } from "@/components/landing/SectionHeading"

const benefits = [
  [
    "Conteúdo desenvolvido por especialista",
    "Uma abordagem profissional, com foco na qualidade e na clareza da informação.",
  ],
  [
    "Materiais objetivos e aplicáveis",
    "Menos complexidade. Mais recursos para apoiar os desafios da sua rotina.",
  ],
  [
    "Economia de tempo e organização",
    "Informações reunidas e ferramentas práticas para você se concentrar no que importa.",
  ],
  [
    "Orientação profissional e estratégica",
    "Um olhar atento ao seu contexto, para apoiar decisões conscientes.",
  ],
] as const

export const Benefits = () => {
  return (
    <section className="benefits section-wrap">
      <SectionHeading
        eyebrow="CONHECIMENTO COM PROPÓSITO"
        title={
          <>
            Mais clareza. Mais organização.
            <br />
            Mais confiança para seguir.
          </>
        }
      />
      <div className="benefits-grid">
        {benefits.map(([title, text], index) => (
          <article key={title}>
            <span className="benefit-number">0{index + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
