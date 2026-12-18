import { Button } from "@/shared/ui/button.tsx";

type Props = {
  page: number;
  pages: number;
  onChange: (page: number) => void;
};

export function Pagination({ page, pages, onChange }: Props) {
  if (pages <= 1) return null;
  return (
    <nav aria-label="Pagination" className="flex items-center gap-4">
      <Button variant="outline" type="button" disabled={page <= 1} onClick={() => onChange(page - 1)}>
        Précédente
      </Button>
      <span>
        Page {page} sur {pages}
      </span>
      <Button variant="outline" type="button" disabled={page >= pages} onClick={() => onChange(page + 1)}>
        Suivante
      </Button>
    </nav>
  );
}
