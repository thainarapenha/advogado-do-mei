import { ChevronRight, Plus } from "lucide-react"

import { ProductCover } from "@/components/landing/ProductCover"
import { currency, type Product } from "@/lib/shop"

type ProductCardProps = {
  product: Product
  onAdd: (product: Product) => void
  onDetails: (product: Product) => void
}

export const ProductCard = ({
  product,
  onAdd,
  onDetails,
}: ProductCardProps) => {
  return (
    <article className="product-card product-card-animated">
      <ProductCover product={product} />
      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="price-row">
          <strong>{currency(product.price)}</strong>
          {product.originalPrice && (
            <del>{currency(product.originalPrice)}</del>
          )}
        </div>
        <span className="demo-price">Valor demonstrativo</span>
        <button className="dark-button" onClick={() => onAdd(product)}>
          ADICIONAR AO CARRINHO <Plus size={14} />
        </button>
        <button className="details-button" onClick={() => onDetails(product)}>
          VER DETALHES <ChevronRight size={13} />
        </button>
      </div>
    </article>
  )
}
