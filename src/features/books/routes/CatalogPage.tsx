import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { bookQueries } from "../api/queries.ts";
import { BookGrid } from "../components/BookGrid.tsx";
import { CatalogFilters } from "../components/CatalogFilters.tsx";
import { ErrorView } from "@/shared/ui/ErrorView.tsx";
import { Pagination } from "../components/Pagination.tsx";
import { Panel } from "@/shared/ui/Panel.tsx";
import { Spinner } from "@/shared/ui/Spinner.tsx";
import { DEFAULT_PARAMS, parseCatalogSearch } from "../search.ts";

export function CatalogPage() {
  const [params, setParams] = useSearchParams();
  const search = parseCatalogSearch(params);
  const { data, error, isPending, isPlaceholderData, refetch } = useQuery(bookQueries.list(search));

  function changeSearch(changes: Record<string, string | undefined>, options?: { replace?: boolean }) {
    setParams(
      (prev) => {
        for (const [key, value] of Object.entries(changes)) {
          if (value === undefined || value === "" || value === DEFAULT_PARAMS[key]) prev.delete(key);
          else prev.set(key, value);
        }
        return prev;
      },
      { replace: options?.replace },
    );
  }

  return (
    <Panel title="Catalogue">
      <CatalogFilters search={search} onChange={changeSearch} />
      {isPending && <Spinner />}
      {error && <ErrorView error={error} onRetry={() => void refetch()} />}
      {data && (
        <div className={isPlaceholderData ? "opacity-50" : undefined}>
          <p>
            {data.items} {data.items > 1 ? "livres" : "livre"}
          </p>
          <BookGrid books={data.data} />
          <Pagination
            page={search.page}
            pages={data.pages}
            onChange={(page) => changeSearch({ page: String(page) })}
          />
        </div>
      )}
    </Panel>
  );
}
