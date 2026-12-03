import type { Gif } from "../interfaces/gifs.interface";


export default function GifContainer({id,title, url, width, height}: Gif) {
    return (
        <div id={id} className="gif-card">
            <img src={url} alt={title}></img>
            <h3>{title}</h3>
            <p>{width}x{height} (1.5m)</p>
        </div>)
}