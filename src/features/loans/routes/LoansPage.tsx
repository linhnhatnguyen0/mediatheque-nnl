import { useSuspenseQuery } from "@tanstack/react-query";
import { bookQueries, useReturnBook } from "@/features/books";
import { useCurrentUser } from "@/features/auth";
import { LoanRow } from "../components/LoanRow.tsx";

export function LoansPage() {
  const user = useCurrentUser();
  const { data: books } = useSuspenseQuery(bookQueries.borrowedBy(user.id));
  const returnBook = useReturnBook(user.id);

  return (
    <section>
      <h1>Mes emprunts</h1>
      {returnBook.isError && (
        <p role="alert">Le retour a échoué : le livre est revenu dans la liste.</p>
      )}
      {books.length === 0 ? (
        <p>Aucun emprunt en cours.</p>
      ) : (
        <ul>
          {books.map((book) => (
            <LoanRow key={book.id} book={book} onReturn={() => returnBook.mutate(book.id)} />
          ))}
        </ul>
      )}
    </section>
  );
}
