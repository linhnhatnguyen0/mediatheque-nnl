import { z } from "zod";
import { describe, expect, test } from "vitest";
import { BookInputSchema, isValidIsbn13 } from "./schemas.ts";

describe("isValidIsbn13", () => {
  test("accepte une clé correcte", () => {
    expect(isValidIsbn13("9782253063339")).toBe(true);
  });
  test("refuse une clé fausse ou une longueur incorrecte", () => {
    expect(isValidIsbn13("9782253063338")).toBe(false);
    expect(isValidIsbn13("978225306333")).toBe(false);
    expect(isValidIsbn13("97822530633AB")).toBe(false);
  });
});

describe("BookInputSchema", () => {
  test("messages en français pour un formulaire vide", () => {
    const result = BookInputSchema.safeParse({ isbn: "", title: "", author: "", genre: "roman" });
    expect(result.success).toBe(false);
    if (result.success) return;
    expect(z.flattenError(result.error).fieldErrors).toEqual({
      isbn: ["L'ISBN compte 13 chiffres", "Clé de contrôle invalide"],
      title: ["Titre obligatoire"],
      author: ["Auteur obligatoire"],
      year: ["Année obligatoire"],
    });
  });

  test("clé de contrôle invalide", () => {
    const result = BookInputSchema.safeParse({
      isbn: "9782253063338", title: "T", author: "A", genre: "roman", year: 1991,
    });
    expect(result.success).toBe(false);
    if (result.success) return;
    expect(z.flattenError(result.error).fieldErrors.isbn).toEqual(["Clé de contrôle invalide"]);
  });

  test("genre inconnu", () => {
    const result = BookInputSchema.safeParse({
      isbn: "9782253063339", title: "T", author: "A", genre: "poesie", year: 1991,
    });
    expect(result.success).toBe(false);
    if (result.success) return;
    expect(z.flattenError(result.error).fieldErrors.genre).toEqual(["Genre inconnu"]);
  });
});
