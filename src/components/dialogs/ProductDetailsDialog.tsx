import { Plus } from "lucide-react"

import { ProductCover } from "@/components/landing/ProductCover"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { currency, type Product } from "@/lib/shop"

type ProductDetailsDialogProps = {
  product: Product | null
  onClose: () => void
  onAdd: (product: Product) => void
}

export const ProductDetailsDialog = ({
  product,
  onClose,
  onAdd,
}: ProductDetailsDialogProps) => {
  return (
    <Dialog open={product !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="shop-dialog">
        {product && (
          <>
            <DialogTitle>{product.name}</DialogTitle>
            <DialogDescription>
              {product.category} · {product.format}
            </DialogDescription>
            <ProductCover product={product} />
            <p>{product.description}</p>
            <p className="detail-note">
              Material demonstrativo. Conteúdo final e condições de acesso serão
              confirmados antes da disponibilização para compra.
            </p>
            <strong className="detail-price">{currency(product.price)}</strong>
            <small>Valor demonstrativo</small>
            <button className="gold-button" onClick={() => onAdd(product)}>
              ADICIONAR AO CARRINHO <Plus size={15} />
            </button>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
