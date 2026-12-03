import { createBrowserRouter, Navigate } from "react-router";
import { AboutPage } from "../pages/about/AboutPage";
import { LoginPage } from "../pages/auth/LoginPage";
import { ProfilPage } from "../pages/profile/ProfilPage";
import RouteGuard from "./route.guard";

export const AppRouter = createBrowserRouter([
  {
    path: "/",
    element: <AboutPage/>,
  },{
    path: "/login",
    element: <LoginPage/>,
  },{
    path: "/profile",
    element: <RouteGuard element=<ProfilPage/> />
  },
  {
    path: "*",
    element: <Navigate to={'/'}/>
  }
]);