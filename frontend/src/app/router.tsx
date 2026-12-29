import { createBrowserRouter, Navigate } from 'react-router'
import { RequireAuth } from '../features/auth/RequireAuth'
import { MainLayout } from '../layouts/MainLayout'
import { DashboardPage } from '../pages/DashboardPage'
import { ImportPage } from '../pages/ImportPage'
import { LoginPage } from '../pages/LoginPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { PipelinePage } from '../pages/PipelinePage'

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  {
    element: <RequireAuth />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { index: true, element: <Navigate to="/pipeline" replace /> },
          { path: 'dashboard', element: <DashboardPage /> },
          { path: 'pipeline', element: <PipelinePage /> },
          { path: 'import', element: <ImportPage /> },
        ],
      },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])
