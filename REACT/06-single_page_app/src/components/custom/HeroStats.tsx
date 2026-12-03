import { Badge } from '@/components/ui/badge';
import { Heart, Trophy, Users, Zap } from 'lucide-react';
import { StatsCard } from './StatsCard';

import useCustomSummary from '@/heroes/hooks/custom-summary.hook';
import { FavoriteContext } from '@/heroes/context/favorite.context';
import { use } from 'react';



export default function HeroStats() {

    const { data: summary } = useCustomSummary();
    const {favoriteCount} = use(FavoriteContext);

    return <>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

            <StatsCard title='Total Characters' icon=<Users /> >
                <div className="text-2xl font-bold">{summary?.totalHeroes}</div>
                <div className="flex gap-1 mt-2">
                    <Badge variant="secondary" className="text-xs">
                        {summary?.heroCount} Heroes
                    </Badge>
                    <Badge variant="destructive" className="text-xs">
                        {summary?.villainCount} Villains
                    </Badge>
                </div>
            </StatsCard>

            <StatsCard title='Favorites' icon=<Heart />>
                <div className="text-2xl font-bold text-red-600">{favoriteCount}</div>
                <p className="text-xs text-muted-foreground"> {(favoriteCount/(summary?.totalHeroes??1))*100}% of total</p>
            </StatsCard>

            <StatsCard title='Strongest' icon=<Zap />>
                <div className="text-lg font-bold">{summary?.strongestHero.alias}</div>
                <p className="text-xs text-muted-foreground">Strength: {summary?.strongestHero.strength}/10</p>
            </StatsCard>

            <StatsCard title='Smartest' icon=<Trophy />>
                <div className="text-lg font-bold">{summary?.smartestHero.alias}</div>
                <p className="text-xs text-muted-foreground">Intelligence: {summary?.smartestHero.intelligence}/10</p>
            </StatsCard>
        </div>
    </>;
}
