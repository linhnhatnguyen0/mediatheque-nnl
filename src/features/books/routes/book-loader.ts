import type { QueryClient } from "@tanstack/react-query";
import { data, type LoaderFunctionArgs } from "react-router";
import { HttpError } from "@/shared/api/http.ts";
import { bookQueries } from "../api/queries.ts";

export const bookLoader =
  (queryClient: QueryClient) =>
  async ({ params }: LoaderFunctionArgs) => {
    const id = params.bookId ?? "";
    try {
      await queryClient.ensureQueryData(bookQueries.detail(id));
    } catch (error) {
      if (error instanceof HttpError && error.status === 404) {
        throw data("Ce livre n'existe pas.", { status: 404 });
      }
      throw error;
    }
    return null;
  };
