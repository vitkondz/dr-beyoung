import React, { Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import RoleBasedRoute from './RoleBasedRoute';
import { Loader } from '@mantine/core';
import Loadable from '../utils/Loadable';


const Layout = Loadable(React.lazy(() => import('../views/user/layouts/Layout')));
const Home = Loadable(React.lazy(() => import('../views/user/pages/home/Home')));
const Blogs = Loadable(React.lazy(() => import('../views/user/pages/blog/Blogs')));
const Product = Loadable(React.lazy(() => import('../views/user/pages/product/Product')));
const Contact = Loadable(React.lazy(() => import('../views/user/pages/contact/Contact')));
const BlogDetail = Loadable(React.lazy(() => import('../views/user/pages/blog/BlogDetail')));

const Login = Loadable(React.lazy(() => import('../views/admin/pages/auth/Login')));
const AdminLayout = Loadable(React.lazy(() => import('../views/admin/layout/AdminLayout')));
const Dashboard = Loadable(React.lazy(() => import('../views/admin/pages/Dashboard')));
const BlogList = Loadable(React.lazy(() => import('../views/admin/pages/blogs/BlogList')));
const BlogCreate = Loadable(React.lazy(() => import('../views/admin/pages/blogs/BlogCreate')));

function Routes() {

  const routerForPublic = [
    {
      path: "/",
      element: <Layout/>,
      children: [
        {
          path: "/",
          element: <Home/>
        },
        {
          path: "blogs",
          element: <Blogs/>
        },
        {
          path: "blogs/:slug",
          element: <BlogDetail />
        },
        {
          path: "products",
          element: <Product />
        },
        {
          path: "contact",
          element: <Contact />
        }
      ]
    }
  ]

  const routesForAuthenticatedOnly = [
    {
      path: "/admin",
      element: (
        <RoleBasedRoute allowedRoles={['admin']}>
          <AdminLayout />
        </RoleBasedRoute>
      ),
      children: [
        {
          index: true,
          element: <Dashboard />
        },
        {
          path: "blogs",
          element: <BlogList />
        },
        {
          path: "blogs/create",
          element: <BlogCreate />
        }
      ]
    }
  ];

  const routesForNonAuthenticatedOnly = [
    {
      path: "/login",
      element: <Login />
    }
  ];

  const router = createBrowserRouter([
    ...routerForPublic,
    ...routesForAuthenticatedOnly,
    ...routesForNonAuthenticatedOnly,
  ])

  return <RouterProvider router={router} />;
}

export default Routes