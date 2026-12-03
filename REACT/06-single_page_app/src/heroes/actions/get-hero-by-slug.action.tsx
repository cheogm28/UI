
import { heroesApi } from '../api/hero.api'
import type { Hero } from '../interfaces/hero.interface';
const BASE_URL = import.meta.env.VITE_API_URL;

export default async function getHeroBySlug(slugId: string) {
    console.log(BASE_URL);
    const { data } = await heroesApi.get<Hero>(`/${slugId}`);
    return {
        ...data,
        image: `${BASE_URL}/images/${data.image}`,

    }
}
