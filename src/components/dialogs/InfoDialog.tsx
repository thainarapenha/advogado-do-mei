import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"

type InfoDialogProps = {
  topic: string | null
  onClose: () => void
}

export const InfoDialog = ({ topic, onClose }: InfoDialogProps) => {
  const documentInfo =
    topic === "Política de privacidade" || topic === "Termos de uso"
  const contactInfo =
    topic === "Atendimento pelo WhatsApp" || topic === "Consultoria jurídica"
  return (
    <Dialog open={topic !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="shop-dialog">
        <DialogTitle>{topic}</DialogTitle>
        <DialogDescription>
          {documentInfo ? "Documento em preparação." : "Canal em preparação."}
        </DialogDescription>
        {contactInfo && (
          <p>
            WhatsApp: <strong>00000000000</strong>
            <br />
            Número provisório, ainda não disponível para atendimento.
          </p>
        )}
        <p>
          {documentInfo
            ? "O documento definitivo será disponibilizado pelo responsável antes da abertura da loja. Esta demonstração não realiza pagamentos, autenticação ou envio de dados de formulários."
            : "Os contatos oficiais e as condições de atendimento serão disponibilizados pelo profissional. Nenhuma solicitação foi enviada."}
        </p>
        <button className="gold-button" onClick={onClose}>
          ENTENDI
        </button>
      </DialogContent>
    </Dialog>
  )
}
