import { screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { admin, lea } from "@/test/handlers.ts";
import { renderApp } from "@/test/render-app.tsx";

async function openForm(user: ReturnType<typeof renderApp>["user"]) {
  await user.click(await screen.findByRole("button", { name: "Nouveau livre" }));
  return screen.findByRole("dialog");
}

async function fill(user: ReturnType<typeof renderApp>["user"], isbn: string) {
  await user.type(screen.getByLabelText("Titre"), "Les Fourmis");
  await user.type(screen.getByLabelText("Auteur"), "Bernard Werber");
  await user.type(screen.getByLabelText("ISBN"), isbn);
  await user.type(screen.getByLabelText("Année"), "1991");
  await user.click(screen.getByRole("button", { name: "Ajouter" }));
}

test("un lecteur est redirigé vers le catalogue", async () => {
  const { router } = renderApp("/admin", { user: lea });
  await screen.findByRole("heading", { name: "Dune" });
  expect(router.state.location.pathname).toBe("/catalogue");
});

test("champs invalides", async () => {
  const { user } = renderApp("/admin", { user: admin });
  await openForm(user);
  await user.click(screen.getByRole("button", { name: "Ajouter" }));
  expect(await screen.findByText("Titre obligatoire")).toBeInTheDocument();
  expect(screen.getByText("Auteur obligatoire")).toBeInTheDocument();
  expect(screen.getByText("L'ISBN compte 13 chiffres")).toBeInTheDocument();
  expect(screen.getByText("Année obligatoire")).toBeInTheDocument();
});

test("ISBN déjà présent (erreur du serveur)", async () => {
  const { user } = renderApp("/admin", { user: admin });
  await openForm(user);
  await fill(user, "9782070368228");
  expect(await screen.findByText("Cet ISBN est déjà au catalogue")).toBeInTheDocument();
});

test("création réussie : ouvre la fiche", async () => {
  const { user, router } = renderApp("/admin", { user: admin });
  await openForm(user);
  await fill(user, "9782253063339");
  expect(await screen.findByRole("heading", { name: "Les Fourmis" })).toBeInTheDocument();
  expect(router.state.location.pathname).toMatch(/^\/catalogue\//);
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});
