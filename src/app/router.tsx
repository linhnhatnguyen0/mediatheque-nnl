import type { QueryClient } from "@tanstack/react-query";
import { lazy, Suspense } from "react";
import { createBrowserRouter, data, Navigate, type RouteObject } from "react-router";
import { BookPage, bookLoader, CatalogPage, loadAdminPage } from "@/features/books";
import { LoginPage, RequireAuth } from "@/features/auth";
import { LoansPage } from "@/features/loans";
import { Spinner } from "@/shared/ui/Spinner.tsx";
import { RootLayout } from "./RootLayout.tsx";
import { RouteError } from "./RouteError.tsx";

const AdminPage = lazy(loadAdminPage);

export function createRoutes(queryClient: QueryClient): RouteObject[] {
  return [
    {
      path: "/",
      element: <RootLayout />,
      errorElement: <RouteError />,
      children: [
        {
          errorElement: <RouteError />,
          children: [
            { index: true, element: <Navigate to="/catalogue" replace /> },
            { path: "catalogue", element: <CatalogPage /> },
            { path: "login", element: <LoginPage /> },
            {
              element: <RequireAuth />,
              children: [{ path: "emprunts", element: <LoansPage /> }],
            },
            {
              element: <RequireAuth role="admin" />,
              children: [
                {
                  path: "admin",
                  element: (
                    <Suspense fallback={<Spinner />}>
                      <AdminPage />
                    </Suspense>
                  ),
                },
              ],
            },
            {
              path: "catalogue/:bookId",
              element: <BookPage />,
              loader: bookLoader(queryClient),
            },
            {
              path: "*",
              loader: () => {
                throw data("Cette adresse ne mène nulle part.", { status: 404 });
              },
            },
          ],
        },
      ],
    },
  ];
}

export function createAppRouter(queryClient: QueryClient) {
  return createBrowserRouter(createRoutes(queryClient));
}
