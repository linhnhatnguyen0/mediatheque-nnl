import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./app/App.tsx";
import { queryClient } from "./app/query-client.ts";
import { createAppRouter } from "./app/router.tsx";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Élément racine introuvable : aucun élément avec l'id « root » dans index.html");
}

const router = createAppRouter(queryClient);

createRoot(rootElement).render(
  <StrictMode>
    <App queryClient={queryClient} router={router} />
  </StrictMode>,
);
