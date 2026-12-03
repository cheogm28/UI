import { heroesApi } from "../api/hero.api"
import type { HeroResponse } from "../interfaces/heroesResponse.interface";

const BASE_URL = import.meta.env.VITE_API_URL;

export const getHeroesByPageAction = async (offset: number, limit = 6, category = 'all'): Promise<HeroResponse> => {

    if (isNaN(offset)) {
        offset = 1;
    }
    if (isNaN(limit)){
        limit = 6;
    }
    
    const { data } = await heroesApi.get<HeroResponse>('/', {
        params: {
            limit: limit,
            offset: (offset - 1) * limit,
            category: category
        }
    });

    const heroes = data.heroes.map((hero) => { return { ...hero, image: `${BASE_URL}/images/${hero.image}` } })

    return { ...data, heroes };
}