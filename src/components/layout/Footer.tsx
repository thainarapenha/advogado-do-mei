import { Wordmark } from "@/components/layout/Wordmark"

type FooterProps = {
  onInfo: (topic: string) => void
}

const links = [
  ["#inicio", "Início"],
  ["#materiais", "Materiais"],
  ["#consultoria", "Consultoria"],
  ["#sobre", "Sobre"],
] as const

export const Footer = ({ onInfo }: FooterProps) => {
  return (
    <footer>
      <div className="footer-top section-wrap">
        <a className="wordmark" href="#inicio">
          <Wordmark size={22} />
        </a>
        <nav aria-label="Navegação do rodapé">
          {links.map(([href, label]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>
        <button onClick={() => onInfo("Instagram")}>Instagram ↗</button>
      </div>
      <div className="footer-bottom section-wrap">
        <p>
          © {new Date().getFullYear()} Advogado do MEI. Todos os direitos
          reservados.
        </p>
        <div>
          <button onClick={() => onInfo("Política de privacidade")}>
            Política de privacidade
          </button>
          <button onClick={() => onInfo("Termos de uso")}>Termos de uso</button>
        </div>
      </div>
      <p className="institutional-note">
        Página demonstrativa. Identificação profissional e contatos a confirmar.
        Conteúdo informativo, não substitui orientação jurídica individual.
      </p>
    </footer>
  )
}
