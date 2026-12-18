import { screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { renderApp } from "@/test/render-app.tsx";

test("page privée -> connexion -> retour", async () => {
  const { user, router } = renderApp("/emprunts");
  await screen.findByRole("heading", { name: "Connexion" });
  expect(router.state.location.pathname).toBe("/login");
  await user.type(screen.getByLabelText("Email"), "lea@mediatheque.fr");
  await user.type(screen.getByLabelText("Mot de passe"), "lea");
  await user.click(screen.getByRole("button", { name: "Se connecter" }));
  expect(await screen.findByRole("heading", { name: "Mes emprunts" })).toBeInTheDocument();
  expect(router.state.location.pathname).toBe("/emprunts");
});

test("mauvais mot de passe : erreur et e-mail conservé", async () => {
  const { user } = renderApp("/login");
  await user.type(await screen.findByLabelText("Email"), "lea@mediatheque.fr");
  await user.type(screen.getByLabelText("Mot de passe"), "mauvais");
  await user.click(screen.getByRole("button", { name: "Se connecter" }));
  expect(await screen.findByRole("alert")).toHaveTextContent("Email ou mot de passe incorrect.");
  expect(screen.getByLabelText("Email")).toHaveValue("lea@mediatheque.fr");
});
