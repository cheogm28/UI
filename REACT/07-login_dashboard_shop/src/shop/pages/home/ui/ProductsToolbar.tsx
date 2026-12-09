import { LayoutGrid, List } from "lucide-react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useSearchParams } from "react-router";

export const ProductsToolbar = () => {

  const [params, setPrams] = useSearchParams();
  const view = params.get('view') ?? 'grid';

  const handleToggleView = (nextView: string) => {
    nextView = nextView ? nextView : view;
    setPrams((prev) => {
      return { ...prev, 'view': nextView }
    });
  }

  return (
    <div className="mb-8 flex items-end justify-between">
      <h2 className="font-display text-3xl font-semibold">
        {"All games"}
        <span className="text-sm font-normal text-muted-foreground">(999 products)</span>
      </h2>
      <ToggleGroup
        variant="outline"
        value={[view]}
        onValueChange={(v) => handleToggleView(v[0])}
      >
        <ToggleGroupItem value="grid" aria-label="Grid view"><LayoutGrid className="h-4 w-4" /></ToggleGroupItem>
        <ToggleGroupItem value="list" aria-label="List view"><List className="h-4 w-4" /></ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
};
