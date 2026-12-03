import HeroCard from './HeroCard'
import type { Hero } from '../interfaces/hero.interface'

interface Props {
    heroes?: Hero[]
}

export default function HeroGrid({heroes}:Props) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {
              heroes &&   heroes.map((hero) => { return <HeroCard key={hero.id} hero={hero} ></HeroCard>})
            }
        </div>
    )
}
