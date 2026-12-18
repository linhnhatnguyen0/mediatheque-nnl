import { GENRES, GENRE_LABELS } from "../api/schemas.ts";
import type { CatalogSearch } from "../search.ts";

type Changes = Partial<Record<keyof CatalogSearch, string>>;

type Props = {
  search: CatalogSearch;
  onChange: (changes: Changes, options?: { replace?: boolean }) => void;
};

export function CatalogFilters({ search, onChange }: Props) {
  return (
    <form className="flex flex-wrap gap-4" onSubmit={(e) => e.preventDefault()}>
      <label className="grid gap-1 text-sm">
        Titre
        <input
          className="rounded border px-2 py-1"
          value={search.q}
          onChange={(e) => onChange({ q: e.target.value, page: "1" }, { replace: true })}
        />
      </label>
      <label className="grid gap-1 text-sm">
        Genre
        <select
          className="rounded border px-2 py-1"
          value={search.genre}
          onChange={(e) => onChange({ genre: e.target.value, page: "1" })}
        >
          <option value="tous">Tous les genres</option>
          {GENRES.map((genre) => (
            <option key={genre} value={genre}>
              {GENRE_LABELS[genre]}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1 text-sm">
        Tri
        <select
          className="rounded border px-2 py-1"
          value={search.sort}
          onChange={(e) => onChange({ sort: e.target.value, page: "1" })}
        >
          <option value="title">Titre (A → Z)</option>
          <option value="-year">Plus récents</option>
        </select>
      </label>
    </form>
  );
}
