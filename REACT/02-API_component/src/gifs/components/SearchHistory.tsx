import ListItems from "../../share/components/LIstitems";

interface Props{
    searchHistory: string[],
    onClick: (query:string) => void
}


export default function SearchHistory({searchHistory, onClick}: Props){
    

    return (
        <>
            <ListItems items={searchHistory} handleClick={onClick} />
        </>
    )
}