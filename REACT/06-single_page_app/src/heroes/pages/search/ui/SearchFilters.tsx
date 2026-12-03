import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider';
import type { Filters } from '@/heroes/interfaces/filters.interface';
import { useState } from 'react'
import { useSearchParams } from 'react-router';



interface Props {
  onInputsChange: (f: Filters) => void,
  clearAll: (f:Filters)=>void
}

const DEFAULT: Filters = {
  category: '',
  team: '',
  universe: '',
  status: '',
  strength: '0',
  name: ''
};

// Draft values live in local state and are only pushed to the URL when Search is pressed.
// The parent remounts this component (via `key`) whenever the URL changes, which re-reads the params.
export default function SearchFilters({ onInputsChange, clearAll }: Props) {

  const [params] = useSearchParams();


  const category = params.get('category') ?? DEFAULT.category;
  const team = params.get('team') ?? DEFAULT.team;
  const universe = params.get('universe') ?? DEFAULT.universe;
  const status = params.get('status') ?? DEFAULT.status;
  

  const [strength, setStrength] = useState(params.get('strength') || DEFAULT.strength);



  const handleInputChange = (name: string, value: string) => {
    const next = { [name]: value };
    if(name==='strength'){
      setStrength(value);
    }
    onInputsChange(next);
  }

  const handleClearAll = () => {
    clearAll(DEFAULT);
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
            defaultValue={team}
            onChange={(e) => handleInputChange('team', e.target.value)}
            className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
          </input>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Category</label>
          <input
            defaultValue={category}
            onChange={(e) => handleInputChange('category', e.target.value)}
            className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
          </input>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Universe</label>
          <input
            defaultValue={universe}
            onChange={(e) => handleInputChange('universe', e.target.value)}
            className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
          </input>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Status</label>
          <input
            defaultValue={status}
            onChange={(e) => handleInputChange('status', e.target.value)}
            className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
          </input>
        </div>
      </div>
      <div className="mt-4">
        <label className="text-sm font-medium">Minimum Strength: {strength}/10</label>

        {strength && <Slider
          className="block py-2 h-5 w-5 rounded-full bg-background ring-offset-background transition-colors"
          max={10}
          step={1}
          value={[+(strength ?? 0)]}
          onValueChange={(e) => handleInputChange('strength', String(Array.isArray(e) ? e[0] : e))}
        />}
      </div>
    </div>
  </>
}
