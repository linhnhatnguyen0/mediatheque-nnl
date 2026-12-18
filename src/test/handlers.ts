import { http, HttpResponse } from "msw";
import type { Book } from "@/features/books/api/schemas.ts";

export const lea = { id: "u2", email: "lea@mediatheque.fr", name: "Léa Martin", role: "member" } as const;
export const admin = { id: "u1", email: "admin@mediatheque.fr", name: "Camille Admin", role: "admin" } as const;
const PASSWORDS: Record<string, string> = { [lea.email]: "lea", [admin.email]: "admin" };

const INITIAL_BOOKS: Book[] = [
  { id: "1", isbn: "9782070368228", title: "Dune", author: "Frank Herbert", genre: "sf", year: 1965, borrowedBy: null, dueDate: null },
  { id: "2", isbn: "9782070612758", title: "Le Petit Prince", author: "Antoine de Saint-Exupéry", genre: "jeunesse", year: 1943, borrowedBy: null, dueDate: null },
  { id: "3", isbn: "9782895559795", title: "Fondation", author: "Isaac Asimov", genre: "sf", year: 1951, borrowedBy: "u2", dueDate: "2026-12-20" },
  { id: "4", isbn: "9782908301663", title: "Madame Bovary", author: "Gustave Flaubert", genre: "roman", year: 1857, borrowedBy: "u2", dueDate: "2026-11-20" },
];

let books: Book[] = structuredClone(INITIAL_BOOKS);

export function resetBooks() {
  books = structuredClone(INITIAL_BOOKS);
}

export const handlers = [
  http.get("*/api/books", ({ request }) => {
    const params = new URL(request.url).searchParams;
    let result = [...books];
    const genre = params.get("genre");
    const q = params.get("title:contains");
    const borrowedBy = params.get("borrowedBy");
    if (genre) result = result.filter((b) => b.genre === genre);
    if (q) result = result.filter((b) => b.title.toLowerCase().includes(q.toLowerCase()));
    if (borrowedBy) result = result.filter((b) => b.borrowedBy === borrowedBy);

    const sort = params.get("_sort");
    if (sort) {
      const key = sort.replace(/^-/, "") as keyof Book;
      const direction = sort.startsWith("-") ? -1 : 1;
      result.sort((a, b) => String(a[key] ?? "").localeCompare(String(b[key] ?? ""), "fr", { numeric: true }) * direction);
    }

    const page = params.get("_page");
    if (page === null) return HttpResponse.json(result);
    const perPage = Number(params.get("_per_page") ?? 10);
    const start = (Number(page) - 1) * perPage;
    return HttpResponse.json({
      data: result.slice(start, start + perPage),
      items: result.length,
      pages: Math.max(1, Math.ceil(result.length / perPage)),
    });
  }),

  http.get("*/api/books/:id", ({ params }) => {
    const book = books.find((b) => b.id === params.id);
    return book ? HttpResponse.json(book) : HttpResponse.json({ error: "not_found" }, { status: 404 });
  }),

  http.post("*/api/books", async ({ request }) => {
    const body = (await request.json()) as Omit<Book, "id" | "borrowedBy" | "dueDate">;
    if (books.some((b) => b.isbn === body.isbn)) {
      return HttpResponse.json({ error: "isbn_taken" }, { status: 409 });
    }
    const book: Book = { ...body, id: String(books.length + 1), borrowedBy: null, dueDate: null };
    books.push(book);
    return HttpResponse.json(book, { status: 201 });
  }),

  http.patch("*/api/books/:id", async ({ params, request }) => {
    const book = books.find((b) => b.id === params.id);
    if (!book) return HttpResponse.json({ error: "not_found" }, { status: 404 });
    const body = (await request.json()) as Partial<Book>;
    if (body.borrowedBy && book.borrowedBy) {
      return HttpResponse.json({ error: "already_borrowed" }, { status: 409 });
    }
    Object.assign(book, body);
    return HttpResponse.json(book);
  }),

  http.post("*/api/login", async ({ request }) => {
    const { email, password } = (await request.json()) as { email: string; password: string };
    const user = [lea, admin].find((u) => u.email === email);
    if (!user || PASSWORDS[email] !== password) {
      return HttpResponse.json({ error: "invalid_credentials" }, { status: 401 });
    }
    return HttpResponse.json(user);
  }),
];
