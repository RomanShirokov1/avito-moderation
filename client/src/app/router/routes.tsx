import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ListPage } from '@/pages/ListPage';
import { ItemPage } from '@/pages/ItemPage';
import { StatsPage } from '@/pages/StatsPage';
import { AppLayout } from '@/widgets/Layout';

export const routes = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <Navigate to="/list" replace /> },
      { path: '/list', element: <ListPage /> },
      { path: '/item/:id', element: <ItemPage /> },
      { path: '/stats', element: <StatsPage /> },
    ],
  },
]);
