import Header from "@/components/custom/Header";
import HeroStats from "@/components/custom/HeroStats";
import HeroBreadCrumbs from "@/components/custom/HeroBreadCrumbs";
import { useRef } from "react";
import { useSearchParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getHeroByFilters } from "@/heroes/actions/get-hero-by-Filters.action";
import HeroGrid from "@/heroes/components/HeroGrid";
import { SearchAdvanceFilters } from "./ui/SearchAdvanceFilters.component";
import type { Filters } from "@/heroes/interfaces/filters.interface";

const SearchPage = () => {

  const advanceSearch = useRef<Filters>(null);
  const [params, setParams] = useSearchParams();


  const name = params.get('name') ?? '';
  const category = params.get('category') ?? '';
  const team = params.get('team') ?? '';
  const universe = params.get('universe') ?? '';
  const status = params.get('status') ?? '';
  const strength = params.get('strength') ?? '';

  const { data } = useQuery({
    queryKey: ['GetSearch', { name, category, team,universe,status, strength  }],
    staleTime: 1000 * 60 * 3,
    queryFn: () => getHeroByFilters({
      name,
      team,
      category,
      universe,
      status,
      strength,
    },

    )
  });


  const handleSearch = (filters?: Filters|null) => {
    if(filters){
      setParams({...filters});
      advanceSearch.current = filters
      return;
    }
    setParams((pre) => {
      let key: keyof Filters;
      for (key in advanceSearch.current) {

        if (advanceSearch?.current) {
          pre.set(key, advanceSearch.current[key] ?? '');
        }
      }
      return pre
    });
  }

  const handleAdvanceFilterChange = (filters: Filters) => {
    advanceSearch.current = { ...advanceSearch.current, ...filters };
  }

  return (
    <>
      <Header title='Search' subtitle='Find your favorite hero' />
      <HeroBreadCrumbs></HeroBreadCrumbs>

      <HeroStats></HeroStats>
      <SearchAdvanceFilters onInputsChange={handleAdvanceFilterChange} onSearch={handleSearch} ></SearchAdvanceFilters>

      <HeroGrid heroes={data} ></HeroGrid>
    </>
  )
}

export default SearchPage;