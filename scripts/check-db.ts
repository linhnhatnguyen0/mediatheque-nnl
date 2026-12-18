import { readFileSync } from "node:fs";
import { z } from "zod";
import { BookSchema } from "../src/features/books/api/schemas.ts";

const path = process.argv[2] ?? "db.json";
const db: unknown = JSON.parse(readFileSync(path, "utf8"));
const books = z.object({ books: z.array(z.unknown()) }).parse(db).books;

let valid = 0;
let refused = 0;
for (const [index, book] of books.entries()) {
  const result = BookSchema.safeParse(book);
  if (result.success) {
    valid++;
  } else {
    refused++;
    console.log(`Livre refusé (index ${index}, id ${(book as { id?: unknown }).id}) :`);
    console.log(z.prettifyError(result.error));
    console.log();
  }
}
console.log(`${valid} livres valides, ${refused} refusés (${path})`);
