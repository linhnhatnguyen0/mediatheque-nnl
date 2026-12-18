import { describe, expect, test } from "vitest";
import { DEFAULT_PARAMS, parseCatalogSearch } from "./search.ts";

describe("parseCatalogSearch", () => {
  test("URL vide : valeurs par défaut", () => {
    expect(parseCatalogSearch(new URLSearchParams())).toEqual({ q: "", genre: "tous", sort: "title", page: 1 });
  });

  test("valeurs invalides remplacées par les défauts", () => {
    const search = parseCatalogSearch(new URLSearchParams("genre=poesie&page=-3&sort=prix"));
    expect(search).toEqual({ q: "", genre: "tous", sort: "title", page: 1 });
  });

  test("page convertie en nombre", () => {
    expect(parseCatalogSearch(new URLSearchParams("page=3")).page).toBe(3);
    expect(parseCatalogSearch(new URLSearchParams("page=abc")).page).toBe(1);
  });

  test("valeurs valides conservées, q nettoyée", () => {
    const search = parseCatalogSearch(new URLSearchParams("genre=sf&sort=-year&q=%20dune%20"));
    expect(search).toMatchObject({ genre: "sf", sort: "-year", q: "dune" });
  });

  test("DEFAULT_PARAMS en chaînes", () => {
    expect(DEFAULT_PARAMS).toEqual({ q: "", genre: "tous", sort: "title", page: "1" });
  });
});
