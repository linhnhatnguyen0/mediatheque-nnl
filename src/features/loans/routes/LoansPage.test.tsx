import { screen, within } from "@testing-library/react";
import { delay, http, HttpResponse } from "msw";
import { expect, test } from "vitest";
import { lea } from "@/test/handlers.ts";
import { renderApp } from "@/test/render-app.tsx";
import { server } from "@/test/server.ts";

test("retour optimiste : la ligne disparaît avant la réponse du serveur", async () => {
  server.use(http.patch("*/api/books/:id", async () => {
    await delay("infinite");
    return HttpResponse.json({});
  }));
  const { user } = renderApp("/emprunts", { user: lea });
  const row = (await screen.findByRole("link", { name: "Fondation" })).closest("li")!;
  await user.click(within(row).getByRole("button", { name: "Rendre" }));
  expect(screen.queryByRole("link", { name: "Fondation" })).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Madame Bovary" })).toBeInTheDocument();
});

test("échec du retour : le livre revient dans la liste", async () => {
  server.use(http.patch("*/api/books/:id", () => HttpResponse.json({ error: "boom" }, { status: 500 })));
  const { user } = renderApp("/emprunts", { user: lea });
  const row = (await screen.findByRole("link", { name: "Fondation" })).closest("li")!;
  await user.click(within(row).getByRole("button", { name: "Rendre" }));
  expect(await screen.findByRole("alert")).toHaveTextContent("Le retour a échoué");
  expect(await screen.findByRole("link", { name: "Fondation" })).toBeInTheDocument();
});
