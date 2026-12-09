import { CartSheet } from "./ui/CartSheet";
import { FiltersSidebar } from "./ui/FiltersSidebar";
import { HeroSection } from "./ui/HeroSection";
import { HomeHeader } from "../../layouts/ui/HomeHeader";
import { ProductsGrid } from "../../../share/components/ProductsGrid";
import { ProductsToolbar } from "./ui/ProductsToolbar";
import { useQuery } from "@tanstack/react-query";
import { getAllProducts } from "@/shop/actions/get-all-products";
import { useSearchParams } from "react-router";

export const HomePage = () => {

  const productResponse = useQuery({
    queryKey: ['products'],
    queryFn: getAllProducts
  })

  const [params, _] = useSearchParams();
  const view = params.get('view') as 'grid' | 'list' ?? 'grid' ;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <HeroSection />

      <main id="products" className="mx-auto max-w-7xl px-6 py-14">
        <ProductsToolbar />

        <div className="grid gap-10 md:grid-cols-[220px_1fr]">
          <FiltersSidebar />
          <ProductsGrid products={productResponse.data} view={view} />
        </div>
      </main>

      <CartSheet />
    </div>
  );
};
