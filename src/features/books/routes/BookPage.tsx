import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, useLocation, useParams } from "react-router";
import { useAuthStore } from "@/features/auth";
import { HttpError } from "@/shared/api/http.ts";
import { formatDueIn } from "@/shared/lib/format.ts";
import { useBorrowBook } from "../api/mutations.ts";
import { bookQueries } from "../api/queries.ts";
import { Availability } from "../components/Availability.tsx";
import { GenreBadge } from "../components/GenreBadge.tsx";
import { Button } from "@/shared/ui/button.tsx";

function borrowErrorMessage(error: unknown): string {
  if (error instanceof HttpError && error.code === "already_borrowed") {
    return "Quelqu'un vient d'emprunter ce livre.";
  }
  if (error instanceof HttpError && error.code === "loan_limit") {
    return "Vous avez déjà 3 emprunts : rendez un livre d'abord.";
  }
  return "L'emprunt a échoué, réessayez.";
}

export function BookPage() {
  const { bookId } = useParams();
  const { data: book } = useSuspenseQuery(bookQueries.detail(bookId ?? ""));
  const user = useAuthStore((state) => state.user);
  const location = useLocation();
  const borrow = useBorrowBook();
  const available = book.borrowedBy === null;

  return (
    <article className="grid gap-2">
      <Link to="/catalogue">&lt;- Retour au catalogue</Link>
      <h1>{book.title}</h1>
      <div>
        <GenreBadge genre={book.genre} />
      </div>
      <p>
        {book.author}, {book.year}
      </p>
      <Availability book={book} />
      {available && user && (
        <Button
          type="button"
          disabled={borrow.isPending}
          onClick={() => borrow.mutate({ id: book.id, userId: user.id })}
        >
          {borrow.isPending ? "Emprunt…" : "Emprunter"}
        </Button>
      )}
      {available && !user && (
        <Link to={`/login?redirect=${encodeURIComponent(location.pathname)}`}>
          Se connecter pour emprunter
        </Link>
      )}
      {user && book.borrowedBy === user.id && book.dueDate && (
        <p>Vous avez emprunté ce livre : à rendre {formatDueIn(book.dueDate)}.</p>
      )}
      {borrow.isError && <p role="alert">{borrowErrorMessage(borrow.error)}</p>}
    </article>
  );
}
