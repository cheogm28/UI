import { useEffect, useState } from "react"

export interface Pokemon {
    id: number,
    name: string,
    url: string
}

interface Props {
    id: number
}

export function usePokemon({ id }: Props) {

    const [pokemon, setPokemon] = useState<Pokemon | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const getPokemon = async (id: number) => {
        setIsLoading(true);
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const pokemon = await response.json();
        setPokemon({
            id,
            name: pokemon.name,
            url: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
        });
        setIsLoading(false);
    }

    useEffect(() => {
        getPokemon(id);

        return () => { }
    }, [id])



    return {
        pokemon,
        isLoading,
        //  computed
        formattedId: id.toString().padStart(3, '0')
    }
}
