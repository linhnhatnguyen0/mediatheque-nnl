import { Link } from "react-router";
import { useAuthStore } from "./store.ts";
import { Button } from "@/shared/ui/button.tsx";

export function UserMenu() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  if (!user) return <Link to="/login">Se connecter</Link>;
  return (
    <span className="flex items-center gap-2">
      {user.name}
      <Button variant="ghost" type="button" onClick={logout}>
        Se déconnecter
      </Button>
    </span>
  );
}
