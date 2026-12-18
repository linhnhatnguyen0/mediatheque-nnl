import { cn } from "cn";
import { Suspense } from "react";
import { Link, NavLink, Outlet, useNavigation } from "react-router";
import { UserMenu, useAuthStore } from "@/features/auth";
import { LoanCount } from "@/features/loans";
import { ThemeToggle } from "@/features/theme";
import { Spinner } from "@/shared/ui/Spinner.tsx";

export function RootLayout() {
  const navigation = useNavigation();
  const user = useAuthStore((state) => state.user);
  return (
    <>
      {navigation.state === "loading" && <div className="h-0.5 bg-primary bg-blue-600" />}
      <header className="flex items-center gap-6 border-b p-4">
        <Link to="/" className="font-semibold">
          Médiathèque
        </Link>
        <nav>
          <NavLink
            to="/catalogue"
            className={({ isActive }) => cn("text-muted-foreground", isActive && "font-bold text-foreground underline")}
          >
            Catalogue
          </NavLink>
          {user?.role === "admin" && (
            <NavLink to="/admin" className="ml-4">
              Administration
            </NavLink>
          )}
          {user && (
            <NavLink to="/emprunts" className="ml-4">
              Mes emprunts
              <LoanCount userId={user.id} />
            </NavLink>
          )}
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <ThemeToggle />
          <UserMenu />
        </div>
      </header>
      <main className="p-4">
        <Suspense fallback={<Spinner />}>
          <Outlet />
        </Suspense>
      </main>
    </>
  );
}
