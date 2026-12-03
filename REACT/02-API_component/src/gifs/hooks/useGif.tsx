import { useRef, useState } from "react";
import type { Gif } from "../interfaces/gifs.interface";
import { getGifsByQuery } from "../actions/get-gifs-by-query.action";

interface Props {
    history: string[]
}

const cache: Record<string, Gif[]> = {};

function setCache(gifsResult: Gif[], key: string, cacheSrc: Record<string, Gif[]>){
    cacheSrc[key] = gifsResult;  
}


export const useGif = ({ history }: Props) => {
    const [searchHistory, setSearchHistory] = useState(history)
    const [gifs, setGifs] = useState<Gif[]>([]);
    
    const cache = useRef<Record<string, Gif[]>>({})

    async function handleClickSearch(query: string) {

       const cacheItem = cache.current[query];
        if (cacheItem) return setGifs(cacheItem);
        
        const gifsResult: Gif[] = await getGifsByQuery(query);
        setGifs(gifsResult);
        setCache(gifsResult, query, cache.current);
    }

    async function handleSearch(query: string) {

        const value = query.trim().toLowerCase();

        if (value === '') return;

        if (searchHistory.find((item) => item === value)) return;

        const newHistory = searchHistory.length >= 8 ? [value, ...searchHistory.slice(1)] : [query, ...searchHistory];
        setSearchHistory(newHistory);

        const gifsResult: Gif[] = await getGifsByQuery(value);
        setGifs(gifsResult);

    }

    return {
        // values
        searchHistory,
        gifs,
        //actions
        handleSearch,
        handleClickSearch
    }
}

