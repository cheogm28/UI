import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider';
import type { Filters } from '@/heroes/interfaces/filters.interface';
import { useState } from 'react'



interface Props {
  // valeus
  filters?:Filters ,
  //methods
  onInputsChange: (f:Filters) => void,
}

const DEFAULT = {
    category: '',
    team: '',
    universe: '',
    status: '',
    strength: '0'
  };

export default function SearchFilters({  onInputsChange, filters = DEFAULT
}: Props) {

  const [inputs, setInputs] = useState(filters);

  const handleInputChange = (name: string, value: string) => {
    setInputs((prev) => { return { ...prev, [name]:value } });
    onInputsChange(inputs);
  }

  const handleClearAll = () => {
    setInputs(DEFAULT);
    onInputsChange(inputs);
  }


  return <>
    <div className="bg-white rounded-lg p-6 mb-8 shadow-sm border">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Advanced Filters</h3>
        <Button onClick={handleClearAll} variant="ghost">Clear All</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Team</label>
          <input
            value={inputs.team}
            onChange={(e) => handleInputChange?.('team', e.target.value)}
            className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
          </input>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Category</label>
          <input
            value={inputs.category}
            onChange={(e) => handleInputChange('category', e.target.value)}
            className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
          </input>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Universe</label>
          <input
            value={inputs.universe}
            onChange={(e) => handleInputChange('universe', e.target.value)}
            className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
          </input>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Status</label>
          <input
            value={inputs.status}
            onChange={(e) => handleInputChange('status', e.target.value)}
            className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
          </input>
        </div>
      </div>
      <div className="mt-4">
        <label className="text-sm font-medium">Minimum Strength: {inputs.strength}/10</label>

        {inputs.strength && <Slider
          className="block py-2 h-5 w-5 rounded-full bg-background ring-offset-background transition-colors"
          defaultValue={[+inputs.strength]}
          max={10}
          step={1}
          value={+inputs.strength}
          onValueChange={(e) => handleInputChange('strength', String(e))}
        />}
      </div>
    </div>
  </>
}
