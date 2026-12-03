import useCounter from "./hooks/useCounter";
import {usePokemon} from "./hooks/usePokemon";

export const PokemDexApp = () => {
  const {counter, increment, decrement} = useCounter();
  // using a state within another 
  const {pokemon, formattedId} =  usePokemon({id: counter});

  return (
    <div className="bg-gradient flex flex-col items-center">
      <h1 className="text-2xl font-thin text-white">Pokémon</h1>
      <h3 className="text-xl font-bold text-white">{`${formattedId} ${pokemon?.name}`}</h3>
      <img
        src={`${pokemon?.url}`}
      />

      <div className="flex gap-2">
        
        <button
         onClick={decrement}
         className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer">
          Back
        </button>
        
        <button className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer"
        onClick={increment}
        >
          
          Next
        </button>
       
      </div>
    </div>
  );
};