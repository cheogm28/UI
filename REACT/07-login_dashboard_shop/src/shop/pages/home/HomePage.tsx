import { CartSheet } from "./ui/CartSheet";
import { FiltersSidebar } from "./ui/FiltersSidebar";
import { HeroSection } from "./ui/HeroSection";
import { ProductsGrid } from "../../../share/components/ProductsGrid";
import { ProductsToolbar } from "./ui/ProductsToolbar";

export const HomePage = () => {

return (
    <div className="min-h-screen bg-background text-foreground">
      <HeroSection />

      <main id="products" className="mx-auto max-w-7xl px-6 py-14">
        <ProductsToolbar />

        <div className="grid gap-10 md:grid-cols-[220px_1fr]">
          <FiltersSidebar />
          <ProductsGrid/>
        </div>
      </main>

      <CartSheet />
    </div>
  );
};
