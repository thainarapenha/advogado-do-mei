import { FileSpreadsheet, Scale } from "lucide-react";

import type { Product } from "@/types/catalog";

type ProductCoverProps = {
  product: Product;
  small?: boolean;
};

export function ProductCover({ product, small = false }: ProductCoverProps) {
  return (
    <div
      className={`product-art ${product.cover} ${small ? "small" : ""}`}
      aria-label={`Capa de ${product.name}`}
    >
      <div className="book-cover">
        <span className="cover-brand">ADVOGADO DO MEI</span>
        <Scale size={29} />
        <strong>
          {product.id === "guia" ? (
            <>
              Guia de
              <br />
              prática jurídica
            </>
          ) : product.id === "planilha" ? (
            <>
              Gestão de
              <br />
              processos
            </>
          ) : (
            <>
              Essencial
              <br />
              jurídico
            </>
          )}
        </strong>
        <div className="cover-line" />
        <span className="cover-bottom">CONHECIMENTO QUE TRANSFORMA</span>
      </div>
      {product.cover !== "book" && (
        <div className="sheet-cover">
          <span>ORGANIZAÇÃO & ESTRATÉGIA</span>
          <FileSpreadsheet size={30} />
          <div className="fake-grid" />
        </div>
      )}
    </div>
  );
}
