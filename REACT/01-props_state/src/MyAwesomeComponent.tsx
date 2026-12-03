import type { CSSProperties } from "react";

const name = 'Cheo';
const petsNames = ['Milo', 'Sofi', 'Domingo', 'Suki'];
const address = {
    country: 'Costa Rica'
}

// CSS
const cssProperties:CSSProperties = {
    backgroundColor: '#fafafa'
}
export function MyAwesomeComponent() {

    const isActive = true;
    return (<>
        <h1 style={ cssProperties}>{name}</h1>
        <p>{petsNames.join(',')}</p>
        <p>{isActive ? 'active' : 'not Active'}</p>
        <p>{JSON.stringify(address)}</p>
    </>)
}