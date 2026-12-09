import { createBrowserRouter, Navigate, RouterProvider, type RouteObject } from 'react-router';
import { ProductPage } from './shop/pages/product/ProductPage';
import { GenderPage } from './shop/pages/gender/GenderPage';
import { HomePage } from './shop/pages/home/HomePage';
import { LoginPage } from './auth/pages/login/LoginPage';
import { RegisterPage } from './auth/pages/register/RegisterPage';
import { DashboardPage } from './admin/pages/dashboard/DashboardPage';
import { AdminProductPage } from './admin/pages/product/AdminProductPage';
import { AdminProductsPage } from './admin/pages/products/AdminProductsPage';
import { lazy } from 'react';

const AdminLayout = lazy(()=>import('./auth/layouts/AdminLayout'));
const Shoplayout = lazy(()=>import('./shop/layouts/Shoplayout'));

const productsRoutes = {
    path: '/',
    element: <Shoplayout />,
    children: [
        {
            index: true,
            element: <HomePage></HomePage>

        },
        {
            path: 'product/:id',
            element: <ProductPage></ProductPage>
        },
        {
            path: 'gender/:gender',
            element: <GenderPage></GenderPage>
        }
    ]
};

const authRoutes: RouteObject = {
    path: '/auth',
    element: <AdminLayout></AdminLayout>,
    children: [{
        index: true,
        element: <Navigate to='/auth/login'></Navigate>
    },
    {
        path: 'login',
        element: <LoginPage></LoginPage>,
    },
    {
        path: 'register',
        element: <RegisterPage></RegisterPage>
    }
    ]
};

const adminRoutes: RouteObject  = {
    path: '/admin',
    element: <AdminLayout></AdminLayout>,
    children:[{
        path: 'dashboard',
        element: <DashboardPage></DashboardPage>
    },
    {
        path: 'products',
        element: <AdminProductsPage></AdminProductsPage>
    },

    {
        path: 'products/:id',
        element: <AdminProductPage></AdminProductPage>
    }

]
}
const appRouter = createBrowserRouter([productsRoutes, authRoutes, adminRoutes]);


export const AppRouter = () => {
  return (
    <RouterProvider router={appRouter}></RouterProvider>
  )
}
