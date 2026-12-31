import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import { AppRoutes } from "@/routes"
import { Toaster } from "sonner"
import "@/styles.css"

document.title = "Advogado do Mei | Conhecimento e consultoria jurídica"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppRoutes />
    <Toaster position="top-right" />
  </StrictMode>,
)
