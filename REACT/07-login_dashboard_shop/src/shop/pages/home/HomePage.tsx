import { CartSheet } from "./ui/CartSheet";
import { FiltersSidebar } from "./ui/FiltersSidebar";
import { HeroSection } from "./ui/HeroSection";
import { ProductsGrid } from "../../../share/components/ProductsGrid";
import { ProductsToolbar } from "./ui/ProductsToolbar";
import { useSearchParams } from "react-router";
import type { PriceRange } from "./interfaces/PriceRange";


const defaultRange = {
  label: 'all',
  min: -1,
  max: -1,
  key: 'R00'
};

const priceRanges = [
  {
    label: '$0-$10',
    min: 0,
    max: 10,
    key: 'R01'
  },
  {
    label: '$10-$20',
    min: 10,
    max: 20,
    key: 'R02'
  },
  {
    label: '$20-$60',
    min: 20,
    max: 60,
    key: 'R03'
  },
  defaultRange
]

export const HomePage = () => {

  const [_, setParams] = useSearchParams();

  const handlePriceFilter = (value: string) => {
    setParams((prev) => {
      const filter = priceRanges.find((r) => r.key === value) ?? defaultRange;
      if (filter.min >= 0) {
        prev.set('min', filter.min.toString());
        prev.set('max', filter.max.toString());
      }
      else {
        prev.delete('min');
        prev.delete('max');
      }

      return prev;
    });
  }
  return (
    <div className="min-h-screen bg-background text-foreground">
      <HeroSection />

      <main id="products" className="mx-auto max-w-7xl px-6 py-14">
        <ProductsToolbar />

        <div className="grid gap-10 md:grid-cols-[220px_1fr]">
          <FiltersSidebar defaultValue={defaultRange.key} onPriceSearchChange={handlePriceFilter} values={priceRanges} />
          <ProductsGrid />
        </div>
      </main>

      <CartSheet />
    </div>
  );
};
