import { BookOpen, FileSpreadsheet, MessageCircle } from "lucide-react"

import { SectionHeading } from "@/components/landing/SectionHeading"

const solutions = [
  [
    BookOpen,
    "Materiais jurídicos práticos",
    "Conteúdos claros e aplicáveis para transformar conhecimento em ação.",
  ],
  [
    FileSpreadsheet,
    "Organização e produtividade",
    "Ferramentas para simplificar processos e ganhar tempo no dia a dia.",
  ],
  [
    MessageCircle,
    "Consultoria especializada",
    "Orientação profissional para encontrar caminhos com mais segurança.",
  ],
] as const

export const Solutions = () => {
  return (
    <section id="solucoes" className="solutions section-wrap">
      <SectionHeading
        eyebrow="SIMPLES, PRÁTICO E ESTRATÉGICO"
        title="Soluções para a sua rotina."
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
