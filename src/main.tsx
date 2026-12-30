import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { AppRoutes } from "@/routes";
import "@/styles.css";

document.title = "Advogado do Mei | Conhecimento e consultoria jurídica";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppRoutes />
  </StrictMode>,
);
