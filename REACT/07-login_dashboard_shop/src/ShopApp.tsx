import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { AppRouter } from "./app.router"

export const ShopApp = () => {
  return (
    <QueryClientProvider client={new QueryClient}>
    <AppRouter>  
    </AppRouter>
    </QueryClientProvider>
  )
}
