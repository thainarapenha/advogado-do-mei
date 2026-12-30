import { ArrowRight, Mail, MessageCircle } from "lucide-react"

type ContactProps = { onInfo: (topic: string) => void }

export const Contact = ({ onInfo }: ContactProps) => {
  return (
    <section className="contact section-wrap">
      <div>
        <h2>Alguma dúvida?</h2>
        <p>Estamos aqui para ajudar você a dar o próximo passo.</p>
      </div>
      <button onClick={() => onInfo("Atendimento pelo WhatsApp")}>
        <MessageCircle />
        <span>
          Atendimento via WhatsApp<small>00000000000 · Número provisório</small>
        </span>
        <ArrowRight size={16} />
      </button>
      <button onClick={() => onInfo("Atendimento por e-mail")}>
        <Mail />
        <span>
          Atendimento por e-mail
          <small>Tire suas dúvidas com tranquilidade</small>
        </span>
        <ArrowRight size={16} />
      </button>
    </section>
  )
}
