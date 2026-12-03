import type { Gif } from "../interfaces/gifs.interface"
import GifContainer from "./GifContainer"

interface Props {
  results : Gif[]
}

export default function GifsList({results}: Props){
    return (
        <div className="gifs-container">
        {
          results.map((gif) => (
            <GifContainer key={gif.id} {...gif}/>
          ))
        }
      </div>
    )
}