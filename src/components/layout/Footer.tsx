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
