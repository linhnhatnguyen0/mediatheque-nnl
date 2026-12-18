export { bookQueries } from "./api/queries.ts";
export { useReturnBook } from "./api/mutations.ts";
export type { Book } from "./api/schemas.ts";
export { GenreBadge } from "./components/GenreBadge.tsx";
export { bookLoader } from "./routes/book-loader.ts";
export { BookPage } from "./routes/BookPage.tsx";
export { CatalogPage } from "./routes/CatalogPage.tsx";

export const loadAdminPage = () => import("./routes/AdminPage.tsx");
