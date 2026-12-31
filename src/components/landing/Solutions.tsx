import { BookOpen, FileSpreadsheet, MessageCircle } from "lucide-react"

import { SectionHeading } from "@/components/landing/SectionHeading"

const solutions = [
  [
    BookOpen,
    "Materiais jurídicos",
    "Documentos e conteúdos práticos para ajudar o microempreendedor a compreender e cumprir suas obrigações legais.",
  ],
  [
    FileSpreadsheet,
    "Conhecimento e orientação",
    "Informações claras sobre direitos, deveres e questões jurídicas presentes na rotina de quem empreende.",
  ],
  [
    MessageCircle,
    "Segurança para empreender",
    "Orientações e recursos para apoiar decisões mais conscientes e uma gestão alinhada às exigências legais.",
  ],
] as const

export const Solutions = () => {
  return (
    <section id="solucoes" className="solutions section-wrap">
      <SectionHeading
        eyebrow="SIMPLES, PRÁTICO E JURÍDICO"
        title="Soluções para o dia a dia do MEI."
      />
      <div className="solutions-grid">
        {solutions.map(([Icon, title, text], index) => (
          <article className="solution-card" key={title}>
            <span className="icon-tile">
              <Icon size={18} />
            </span>
            <span className="card-index">0{index + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
