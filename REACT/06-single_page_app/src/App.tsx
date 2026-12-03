
import './App.css'
import { RouterProvider } from 'react-router'
import { AppRoutes } from './router/AppRouter.router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { FavoriteProvider } from './heroes/context/favorite.context';


const queryClient = new QueryClient();


function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <FavoriteProvider>
          <RouterProvider router={AppRoutes}></RouterProvider>
          <ReactQueryDevtools initialIsOpen={false} />
        </FavoriteProvider>
      </QueryClientProvider>
    </>
  );
}

export default App
