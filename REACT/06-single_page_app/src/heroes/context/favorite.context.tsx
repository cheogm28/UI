import { createContext, useEffect, useState, type PropsWithChildren } from 'react'
import type { Hero } from '../interfaces/hero.interface'


interface FavoriteContextInterface {
    //props
    favorites: Hero[],
    favoriteCount: number,
    //methods
    isFavorite: (id: string) => boolean,
    toggleFavorite: (hero: Hero) => void
}


const getFavorites = (): Hero[] => {
    const heroesStore = localStorage.getItem('favorites') ?? '[]';
    const favorites: Hero[] = JSON.parse(heroesStore);
    return favorites;
}

export const FavoriteContext = createContext<FavoriteContextInterface>({} as FavoriteContextInterface);




export const FavoriteProvider = ({ children }: PropsWithChildren) => {
    const [favorites, setFavorites] = useState<Hero[]>(getFavorites());

    useEffect(() => {
        console.log(favorites);
        console.log(favorites.length);
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }
        , [favorites]);

    const toggleFavorite = (hero: Hero) => {
        const exists = favorites?.find(h => h.id === hero.id);
        if (exists) {
            console.log('existe');
            const newFavorites = favorites.filter((h => h.id !== hero.id));
            setFavorites(newFavorites);
            
            return;
        }
        console.log('no existe');
        setFavorites([...favorites, hero]);

    }
    
    const isFavorite = (id: string) => {
        console.log(JSON.stringify(favorites));
        return favorites.some((h) => h.id === id);
    };

    return (
        <FavoriteContext value={
            {
                favorites: favorites,
                favoriteCount: favorites.length,
                //methods
                isFavorite,
                toggleFavorite
            }
        }>
            {children}
        </FavoriteContext>
    )
}
