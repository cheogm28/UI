import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";

export const FiltersSidebar = () => {
  return (
    <aside className="space-y-8">
      <div>
        <h3 className="mb-3 font-semibold">Players</h3>
        <div className="grid grid-cols-3 gap-2">
          <Button
            variant={"default"}
            onClick={() => { }}
          >
            999
          </Button>
        </div>
      </div>
      <Separator />
      <div>
        <h3 className="mb-3 font-semibold">Price</h3>
        <RadioGroup value={'priceId'} onValueChange={() => { }} className="gap-3">
          <div className="flex items-center gap-2">
            <RadioGroupItem value={999} id={`price-${9999}`} />
            <Label htmlFor={`price-${999}`} className="cursor-pointer font-normal">{999}</Label>
          </div>
        </RadioGroup>
      </div>
    </aside>
  );
};
