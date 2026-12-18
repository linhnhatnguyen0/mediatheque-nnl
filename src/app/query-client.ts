import { QueryClient } from "@tanstack/react-query";
import { HttpError } from "@/shared/api/http.ts";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 10_000,
      // Inutile de réessayer une 404 ou une 409 : le serveur répondra pareil.
      retry: (failureCount, error) =>
        !(error instanceof HttpError && error.status < 500) && failureCount < 3,
    },
  },
});
