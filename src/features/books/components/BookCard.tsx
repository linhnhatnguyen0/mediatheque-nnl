import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "react-router";
import type { Book } from "../api/schemas.ts";
import { bookQueries } from "../api/queries.ts";
import { Availability } from "./Availability.tsx";
import { GenreBadge } from "./GenreBadge.tsx";
import { Button } from "@/shared/ui/button.tsx";

export function BookCard({ book }: { book: Book }) {
  const queryClient = useQueryClient();
  const prefetch = () => void queryClient.prefetchQuery(bookQueries.detail(book.id));
  const [showDetails, setShowDetails] = useState(false);
  return (
    <article className="grid gap-2 rounded-xl border p-4">
      <h2>{book.title}</h2>
      <div>
        <GenreBadge genre={book.genre} />
      </div>
      <p>{book.author}</p>
      <Availability book={book} />
      <Link to={`/catalogue/${book.id}`} onMouseEnter={prefetch} onFocus={prefetch}>Voir la fiche</Link>
      <Button variant="outline" type="button" aria-expanded={showDetails} onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? "Moins d'infos" : "Plus d'infos"}
      </Button>
      {showDetails && (
        <dl>
          <dt>Année</dt>
          <dd>{book.year}</dd>
          <dt>ISBN</dt>
          <dd>{book.isbn}</dd>
        </dl>
      )}
    </article>
  );
}
