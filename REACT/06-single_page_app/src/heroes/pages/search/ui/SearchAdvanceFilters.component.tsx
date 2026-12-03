import { Accordion, AccordionContent, AccordionItem } from '@/components/ui/accordion'
import SearchButtons from './SearchButtons'
import SearchFilters from './SearchFilters'
import { useState } from 'react'
import { useSearchParams } from 'react-router'
import type { Filters } from '@/heroes/interfaces/filters.interface'

interface Props {
    onInputsChange: (filters: Filters) => void,
    onSearch: (filters: Filters|null) => void
}

export const SearchAdvanceFilters = ({ onInputsChange, onSearch }: Props) => {
    const [params] = useSearchParams()
    const [showFilter, setShowFilter] = useState('None')

    const toggleDisplayFilters = () => {
        console.log(showFilter);
        setShowFilter((prev) => prev === 'None' ? 'item-1' : 'None')
        return;
    }

    const handleClearAll = (filters: Filters) => {
        onSearch(filters);
    }



    return (
        <div>
            <SearchButtons onInputsChange={onInputsChange} onDisplayFilter={toggleDisplayFilters} onSearch={onSearch}></SearchButtons>
            <Accordion value={[showFilter]} className={'py-2'}>
                <AccordionItem value="item-1">
                    <AccordionContent>
                        <SearchFilters key={params.toString()} onInputsChange={onInputsChange} clearAll={handleClearAll } />
                    </AccordionContent>
                </AccordionItem>
            </Accordion></div>
    )
}
