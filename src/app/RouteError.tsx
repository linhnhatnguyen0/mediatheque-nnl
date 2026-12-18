import { isRouteErrorResponse, Link, useRouteError } from "react-router";
import { ErrorView } from "@/shared/ui/ErrorView.tsx";

export function RouteError() {
  const error = useRouteError();
  if (isRouteErrorResponse(error) && error.status === 404) {
    return (
      <div>
        <h1>Page introuvable</h1>
        <p>{String(error.data)}</p>
        <Link to="/catalogue">Retour au catalogue</Link>
      </div>
    );
  }
  return <ErrorView error={error} />;
}
