import { heroesApi } from "../api/hero.api";
import { type Hero } from "../interfaces/hero.interface";

const BASE_URL = import.meta.env.VITE_API_URL;


export interface Options {
    name?: string;
    team?: string;
    category?: string;
    universe?: string;
    status?: string;
    strength?: string
}

export const getHeroByFilters = async (options: Options) => {

    if (!options.category && !options.name && !options.status
        && !options.strength && !options.team && !options.universe) {
        return [];
    }

    const { data } = await heroesApi.get<Hero[]>('/search', {
        params: {
            ...options
        }
    });
    const heroes = data.map((hero) => { return { ...hero, image: `${BASE_URL}/images/${hero.image}` } })

    return heroes
}
