import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App.tsx';
import './index.css';
import { Home } from '@pages/Home.tsx';
import { NotFound } from '@pages/NotFound.tsx';
import { RouteError } from '@layouts/RouteError.tsx';
import { Monsters } from '@pages/monsters/Monsters.tsx';
import { MonsterDetails } from '@pages/monsters/MonsterDetails.tsx';
import { Parties } from '@pages/parties/Parties.tsx';
import { Encounters } from '@pages/encounters/Encounters.tsx';
import { CreateEncounter } from '@pages/encounters/CreateEncounter.tsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <RouteError />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'parties',
        element: <Parties />,
      },
      {
        path: 'monsters',
        element: <Monsters />,
      },
      {
        path: 'monsters/:slug',
        element: <MonsterDetails />,
      },
      {
        path: 'encounters',
        element: <Encounters />,
      },
      {
        path: 'encounters/create',
        element: <CreateEncounter />,
      },
      {
        path: 'encounters/:id/edit',
        element: <CreateEncounter />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>,
);
