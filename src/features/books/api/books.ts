import { z } from "zod";
import { BookSchema, type Book, type BookInput } from "./schemas.ts";
import type { CatalogSearch } from "../search.ts";
import { addDays, toIsoDate } from "@/shared/lib/format.ts";
import { http } from "@/shared/api/http.ts";

export const BookPageSchema = z.object({
  data: z.array(BookSchema),
  items: z.number(),
  pages: z.number(),
});
export type BookPage = z.infer<typeof BookPageSchema>;

export function fetchBooks({ q, genre, sort, page }: CatalogSearch): Promise<BookPage> {
  const params = new URLSearchParams({
    _page: String(page),
    _per_page: import.meta.env.VITE_PAGE_SIZE,
    _sort: sort,
  });
  if (q !== "") params.set("title:contains", q);
  if (genre !== "tous") params.set("genre", genre);
  return http(`/books?${params}`, BookPageSchema);
}

export function fetchBook(id: string): Promise<Book> {
  return http(`/books/${id}`, BookSchema);
}

export function borrowBook(id: string, userId: string): Promise<Book> {
  return http(`/books/${id}`, BookSchema, {
    method: "PATCH",
    body: JSON.stringify({ borrowedBy: userId, dueDate: toIsoDate(addDays(new Date(), 21)) }),
  });
}

export function returnBook(id: string): Promise<Book> {
  return http(`/books/${id}`, BookSchema, {
    method: "PATCH",
    body: JSON.stringify({ borrowedBy: null, dueDate: null }),
  });
}

export function fetchBorrowedBy(userId: string): Promise<Book[]> {
  const params = new URLSearchParams({ borrowedBy: userId, _sort: "dueDate" });
  return http(`/books?${params}`, z.array(BookSchema));
}

export function createBook(input: BookInput): Promise<Book> {
  return http("/books", BookSchema, { method: "POST", body: JSON.stringify(input) });
}
