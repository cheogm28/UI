import { Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Product } from "../interfaces/Products";

interface Props {
  product: Product;
  view: "grid" | "list";
  onAdd: () => void;
}

export function ProductCard({ product, view, onAdd }: Props) {
  const list = view === "list";

  return (
    <Card className={`group overflow-hidden ${list ? "flex items-center gap-6 p-3 flex-row" : ""}`}>
      <div className={`overflow-hidden bg-muted ${list ? "h-28 w-28 shrink-0 rounded-lg" : "aspect-square"}`}>
        <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
      </div>
      <CardContent className={list ? "flex-1 p-0" : "p-4"}>
        <h3 className="font-medium">{product.name}</h3>
        <div className="mt-2 flex items-center gap-2">
          <Badge variant="secondary">{product.tag}</Badge>
          <span className="flex items-center gap-1 text-xs text-muted-foreground"><Users className="h-3 w-3" />{product.players}</span>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold">${product.price}</span>
          <Button size="sm" onClick={onAdd} aria-label={`Add ${product.name} to cart`} className="rounded-full">
            Add to cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
