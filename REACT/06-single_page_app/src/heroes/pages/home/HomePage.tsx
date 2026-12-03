
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Header from '@/components/custom/Header'
import HeroStats from '@/components/custom/HeroStats'

import {
  Heart,
} from "lucide-react"
import HeroGrid from "@/heroes/components/HeroGrid"
import Pagination from "@/components/custom/Pagination"
import HeroBreadCrumbs from "@/components/custom/HeroBreadCrumbs"
import { useQuery } from "@tanstack/react-query"
import { getHeroesByPageAction } from "@/heroes/actions/get-heroes-by-page.action"
import useCustomSummary from "@/heroes/hooks/custom-summary.hook"
import useCurrentPage from "@/heroes/hooks/current-page.hook"
import { useSearchParams } from "react-router"
import { FavoriteContext } from "@/heroes/context/favorite.context"
import { use } from "react"



export default function HomePage() {


  const { data: summary } = useCustomSummary();
  const currentTab = useCurrentPage();
  const {favorites} = use(FavoriteContext);


  const [URLSearchParams, SetURLSearchParams] = useSearchParams();
  let currentPage = URLSearchParams.get('limit') ?? 5;
  let offset = URLSearchParams.get('offset') ?? 1;
  let category = URLSearchParams.get('category') ?? 'all';

  const { data: heroResponse } = useQuery({
    queryKey: ['Heroes', { category, currentPage, offset }],
    queryFn: () => getHeroesByPageAction(+offset, +currentPage, category),
    staleTime: 1000 * 60 * 5
  });

  const onCLickHandler = (page: string, categoty:string) => {
    SetURLSearchParams((prev) => {
      prev.set('page', page);
      prev.set('category', categoty);
      return prev;
    });
  }





  return (
    <>
      <Header title='Superhero Universe' subtitle='Discover, explore, and manage your favorite superheroes and villains ' />
      <HeroBreadCrumbs></HeroBreadCrumbs>
      {/* Stats Dashboard */}
      <HeroStats></HeroStats>


      {/* Tabs */}
      <Tabs value={currentTab} className="mb-8">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger onClick={() => onCLickHandler('all','all')} value="all">All Characters ({summary?.totalHeroes})</TabsTrigger>
          <TabsTrigger onClick={() => onCLickHandler('favorites', 'favorite')} value="favorites" className="flex items-center gap-2">
            <Heart className="h-4 w-4" />
            Favorites({favorites.length})
          </TabsTrigger>
          <TabsTrigger onClick={() => onCLickHandler('heroes','hero')} value="heroes">Heroes ({summary?.heroCount})</TabsTrigger>
          <TabsTrigger onClick={() => onCLickHandler('villains','villain')} value="villains">Villains ({summary?.villainCount})</TabsTrigger>
        </TabsList>

        {/* Tabs Content */}
        <TabsContent value='all'>
          <HeroGrid heroes={heroResponse?.heroes}></HeroGrid>
        </TabsContent>
        <TabsContent value='favorites'>
          <HeroGrid heroes={favorites}></HeroGrid>
        </TabsContent>
        <TabsContent value='heroes'>
          <HeroGrid heroes={heroResponse?.heroes.filter((h)=>h.category === 'Hero')}></HeroGrid>
        </TabsContent>
        <TabsContent value='villains'>
          <HeroGrid heroes={heroResponse?.heroes.filter((h)=>h.category === 'Villain')}></HeroGrid>

        </TabsContent>



      </Tabs>


      {/* Pagination */}
      <Pagination total={heroResponse?.pages}></Pagination>
    </>
  )
}
