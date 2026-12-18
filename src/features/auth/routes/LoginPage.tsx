import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useNavigate, useSearchParams } from "react-router";
import { HttpError } from "@/shared/api/http.ts";
import { Field } from "@/shared/ui/Field.tsx";
import { login } from "../api.ts";
import { useAuthStore } from "../store.ts";
import { Button } from "@/shared/ui/button.tsx";

type State = { error: string | null; email: string };

// `redirect` vient de l'URL : on n'accepte qu'un chemin interne.
function safeRedirect(value: string | null): string {
  if (value && value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) {
    return value;
  }
  return "/catalogue";
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Connexion…" : "Se connecter"}
    </Button>
  );
}

export function LoginPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const redirect = safeRedirect(params.get("redirect"));
  const storeLogin = useAuthStore((state) => state.login);

  const [state, formAction] = useActionState(
    async (_previous: State, formData: FormData): Promise<State> => {
      const email = String(formData.get("email") ?? "");
      const password = String(formData.get("password") ?? "");
      try {
        const user = await login(email, password);
        storeLogin(user);
        void navigate(redirect, { replace: true });
        return { error: null, email };
      } catch (error) {
        if (error instanceof HttpError && error.status === 401) {
          return { error: "Email ou mot de passe incorrect.", email };
        }
        return { error: "Connexion impossible, réessayez.", email };
      }
    },
    { error: null, email: "" },
  );

  return (
    <form action={formAction} className="grid max-w-sm gap-4">
      <h1>Connexion</h1>
      <Field label="Email" name="email" type="email" defaultValue={state.email} required />
      <Field label="Mot de passe" name="password" type="password" required />
      {state.error && <p role="alert">{state.error}</p>}
      <SubmitButton />
    </form>
  );
}
