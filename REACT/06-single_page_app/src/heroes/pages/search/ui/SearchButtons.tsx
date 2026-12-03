import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input';
import type { Filters } from '@/heroes/interfaces/filters.interface';
import { Filter, Search } from 'lucide-react'
import { useRef } from 'react';

interface Props {
    // values
    //methods
    onDisplayFilter: () => void
    onSearch: (f: Filters|null) => void
    onInputsChange:(filters: Filters) => void,
}

export default function SearchButtons({ onInputsChange, onDisplayFilter, onSearch }: Props) {

    const inputRef = useRef<HTMLInputElement>(null);
    

    return <>
        <div className="flex gap-2 flex-row">
            <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                    ref={inputRef}
                    placeholder="Search heroes, villains, powers, teams..."
                    className="bg-white pl-12 h-12 text-lg"
                    onChange={(e)=>{onInputsChange({'name': e.target.value})}}
                />
            </div>
            <Button
                onClick={onDisplayFilter}
                variant="outline" className="h-12 bg-transparent">
                <Filter className="h-4 w-4 mr-2" />
            </Button>

            <Button className="h-12" onClick={()=>onSearch(null)}>
                <Search className="h-4 w-4 mr-2" />
            </Button>
        </div>
    </>
}
