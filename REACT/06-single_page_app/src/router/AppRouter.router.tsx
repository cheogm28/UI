import { Navigate, createHashRouter } from "react-router";
import HeroesLayout from "../heroes/layouts/HeroesLayout";
import { lazy } from "react";
import HomePage from "@/heroes/pages/home/HomePage";
import HeroPage from "@/heroes/pages/hero/HeroPage";

const SearchPage = lazy(() => import('../heroes/pages/search/SearchPage'));

//export const AppRoutes = createBrowserRouter([
export const AppRoutes = createHashRouter([
  {
    path: '/',
    element: <HeroesLayout></HeroesLayout>,
    children: [
      {
        index: true,
        element: <HomePage></HomePage>,
      },
      {
        path: 'heroes/:idSlug',
        element: <HeroPage></HeroPage>,
      }, {
        path: 'search',
        element: <SearchPage />,
      },
      {
        path: "*",
        element: <Navigate to="/" replace />  // ← you must add this
      },
    ]

  }
]);
