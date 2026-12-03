import { useEffect, useState } from "react";

interface Props {
    label: string,
    holder: string,
    onQuery: (query: string) => void
}

export default function SearchInput({ label, holder, onQuery }: Props) {

    const [inputValue, setInputValue] = useState("");

    useEffect(() => {
        const timer = setTimeout(() => {
            onQuery(inputValue);
        }, 700);

        return () => clearTimeout(timer)

    }, [inputValue, onQuery])

    function handleClick() {
        onQuery(inputValue);
    }

    function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {

        setInputValue(e.target.value);
    }

    function handleEnter(e: React.KeyboardEvent<HTMLInputElement>) {
        if (e.key == "Enter") {
            setInputValue(inputValue);
        }
    }

    return (
        <div className="search-container">
            <input placeholder={holder} value={inputValue} onChange={handleInputChange} onKeyDown={handleEnter}></input>
            <button onClick={handleClick}> {label} </button>
        </div>);
}