import axios from "axios";
import { type GiphyResponse } from "../interfaces/giphy.response";
import type { Gif } from "../interfaces/gifs.interface";

export async function getGifsByQuery(query: string):  Promise<Gif[]> {
    console.log(`Fetching GIFs for query: ${query}`);
    const response = await axios.get<GiphyResponse>(`https://api.giphy.com/v1/gifs/search`,
        {
            params: {
                api_key: import.meta.env.VITE_REACT_APP_GIPHY_API_KEY,
                q: query,
                limit: '5',
                offset: '0',
                lang: 'en'
            }
        }
    );

    return response.data.data.map(gif => ({
        id: gif.id,
        title: gif.title,
        url: gif.images.original.url,
        width: parseInt(gif.images.original.width, 10),
        height: parseInt(gif.images.original.height, 10)
    }));
}