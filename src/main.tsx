import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { ToastContainer } from "react-toastify"

import { AppRoutes } from "@/routes"
import "@/styles.css"
import "react-toastify/dist/ReactToastify.css"

document.title = "Advogado do Mei | Conhecimento e consultoria jurídica"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppRoutes />
    <ToastContainer
      position="top-right"
      autoClose={5000}
      closeOnClick
      pauseOnHover
      draggable
      theme="light"
    />
  </StrictMode>,
)
