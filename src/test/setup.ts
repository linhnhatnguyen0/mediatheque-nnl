import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterAll, afterEach, beforeAll } from "vitest";
import { useAuthStore } from "@/features/auth";
import { resetBooks } from "./handlers.ts";
import { server } from "./server.ts";

beforeAll(() => server.listen({ onUnhandledFrame: "error" }));

afterEach(() => {
  cleanup();
  server.resetHandlers();
  resetBooks();
  useAuthStore.setState({ user: null });
  localStorage.clear();
});

afterAll(() => server.close());
