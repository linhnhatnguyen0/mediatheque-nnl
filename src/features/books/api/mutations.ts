import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Book } from "./schemas.ts";
import { borrowBook, createBook, returnBook } from "./books.ts";
import { bookQueries } from "./queries.ts";

export function useBorrowBook() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, userId }: { id: string; userId: string }) => borrowBook(id, userId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: bookQueries.all() }),
  });
}

export function useReturnBook(userId: string) {
  const queryClient = useQueryClient();
  const key = bookQueries.borrowedBy(userId).queryKey;
  return useMutation({
    mutationFn: (id: string) => returnBook(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: key });
      const previous = queryClient.getQueryData(key);
      queryClient.setQueryData<Book[]>(key, (books) => books?.filter((b) => b.id !== id));
      return { previous };
    },
    onError: (_error, _id, context) => {
      queryClient.setQueryData(key, context?.previous);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: bookQueries.all() }),
  });
}

export function useCreateBook() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createBook,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: bookQueries.all() }),
  });
}
