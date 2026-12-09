import { Search, ShoppingBag } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSearchParams } from "react-router";
import { Navigation } from "./Navigation";
import type { Category } from "../interfaces/category";
import { useRef } from "react";



export const HomeHeader = () => {

  const [_, setParams] = useSearchParams();
  const inputReference = useRef<HTMLInputElement>(null);

  const handleClick = (param: string) => {
    setParams((prev) => {
      prev.set('page',param);
      return prev;
    });
  }

  const handleSearchInput = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key==='Enter'){
      onSearch();
    }
  }

  const onSearch = () => {
      setParams((prev) => {
      prev.set('searchBy',inputReference.current?.value??'');
      return prev;
    });
  }

  const pages: Category[] = [{
    label: 'Cards',
    URL: 'cards'
  },
  {
    label: 'Classics',
    URL: 'classic'
  },
  {
    label: 'Dice',
    URL: 'dice'
  },
  {
    label: 'Accessories',
    URL: 'accessories'
  },
  {
    label: 'Miniatures',
    URL: 'miniatures'
  },
  {
    label: 'Strategy',
    URL: 'strategy'
  }];

  return (
    <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-6 py-3">
        <button onClick={() => handleClick('all')} className="font-display text-xl font-bold tracking-tight">
          MEEPLE PLACE
        </button>
        <Navigation onClick={handleClick} categories={pages} />
        <div className="relative ml-auto md:ml-0">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            ref={inputReference}
            onKeyDown={handleSearchInput}
            placeholder="search name"
            aria-label="Search games"
            className="w-52 pl-9"
          />
        </div>
        <Button variant="ghost" size="icon" onClick={() => { }} aria-label="Open cart" className="relative">
          <ShoppingBag className="h-5 w-5" />
          <Badge className="absolute -right-1 -top-1 h-5 min-w-5 justify-center rounded-full px-1 text-[11px]">
            0
          </Badge>
        </Button>
      </div>
    </header>
  );
};
