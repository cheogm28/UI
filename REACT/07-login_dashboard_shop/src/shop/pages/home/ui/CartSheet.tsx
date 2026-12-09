import { Plus, Minus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";

export const CartSheet = () => {
  return (
    <Sheet open={false} onOpenChange={() => { }}>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle className="font-display text-xl">Your cart</SheetTitle>
        </SheetHeader>

        <ul className="flex-1 space-y-4 overflow-auto">
          <li className="flex items-center gap-3">
            <img src={''} alt="" className="h-14 w-14 rounded-md object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{'prod name'}</p>
              <p className="text-sm text-muted-foreground">${999}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" className="h-7 w-7" aria-label="Decrease" onClick={() => { }}><Minus className="h-3 w-3" /></Button>
              <span className="w-4 text-center text-sm">{999}</span>
              <Button variant="outline" size="icon" className="h-7 w-7" aria-label="Increase" onClick={() => { }}><Plus className="h-3 w-3" /></Button>
            </div>
          </li>
        </ul>

        <SheetFooter className="mt-auto block border-t pt-4">
          <div className="flex justify-between font-semibold"><span>Total</span><span>${999}</span></div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
