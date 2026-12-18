import { useEffect } from "react";
import { useThemeStore } from "./store.ts";
import { Button } from "@/shared/ui/button.tsx";

export function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);
  const toggle = useThemeStore((state) => state.toggle);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <Button variant="ghost" type="button" onClick={toggle}>
      {theme === "dark" ? "Thème clair" : "Thème sombre"}
    </Button>
  );
}
