
import React from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import SignUp from './pages/signUp/SignUp';
import SignIn from './pages/signIn/SignIn';
import Dashboard from './pages/dashboard/DashBoard';

const router = createBrowserRouter([
  {
    
    children: [
      { path: '/', element: <Navigate to="/sign-up" replace /> },
      { path: '/sign-up', element: <SignUp /> },
      { path: '/sign-in', element: <SignIn /> },
      { path: '/dashboard', element: <Dashboard /> },
    ],
  },
]);

export default function AppRoutes() {
  return <RouterProvider router={router} />;
}
