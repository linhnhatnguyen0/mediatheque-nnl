import { Button } from "./button.tsx";

export function ErrorView({ error, onRetry }: { error: unknown; onRetry?: () => void }) {
  const message = error instanceof Error ? error.message : "Une erreur est survenue.";
  return (
    <div role="alert" className="grid gap-2">
      <p>{message}</p>
      {onRetry && (
        <Button variant="outline" type="button" onClick={onRetry}>
          Réessayer
        </Button>
      )}
    </div>
  );
}
