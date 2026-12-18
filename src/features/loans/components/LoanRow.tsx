import { cn } from "cn";
import { Link } from "react-router";
import { GenreBadge, type Book } from "@/features/books";
import { daysUntil, formatDate, formatDueIn } from "@/shared/lib/format.ts";
import { Button } from "@/shared/ui/button.tsx";

type Props = {
  book: Book;
  onReturn: () => void;
};

export function LoanRow({ book, onReturn }: Props) {
  const dueDate = book.dueDate;
  const late = dueDate !== null && daysUntil(dueDate) < 0;
  return (
    <li className="flex flex-wrap items-center gap-4 border-b py-2">
      <Link to={`/catalogue/${book.id}`}>{book.title}</Link>
      <GenreBadge genre={book.genre} />
      {dueDate && (
        <span className={cn(late && "text-red-600")}>
          {late ? "En retard : " : "À rendre "}
          {formatDueIn(dueDate)} ({formatDate(dueDate)})
        </span>
      )}
      <Button variant="outline" type="button" onClick={onReturn}>
        Rendre
      </Button>
    </li>
  );
}
