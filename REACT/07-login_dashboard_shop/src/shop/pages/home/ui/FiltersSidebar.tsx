import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { PriceRange } from "../interfaces/PriceRange";
import { useState } from "react";


interface Props {
  values: PriceRange[],
  defaultValue: string
  onPriceSearchChange: (vale: string) => void
}

export const FiltersSidebar = ({ onPriceSearchChange, values, defaultValue }: Props) => {

  const [selected, setSelected] = useState(defaultValue)

  const handleChange = (newValue:string) => {
    setSelected(newValue);
    onPriceSearchChange(newValue);
  }

  return (
    <aside className="space-y-8">
      <div>
        <h3 className="mb-3 font-semibold">Price</h3>
        <RadioGroup value={selected} onValueChange={handleChange} className="gap-3">
          {
            values && values.length && values.map((price) => {
              return <div key={price.key} className="flex items-center gap-2">
                <RadioGroupItem value={price.key} id={`price-${price.max}`} />
                <Label htmlFor={`price-${price.max}`} className="cursor-pointer font-normal">{price.label}</Label>
              </div>
            })
          }
        </RadioGroup>
      </div>
    </aside>
  );
};
