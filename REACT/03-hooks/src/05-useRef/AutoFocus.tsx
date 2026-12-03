import { useEffect, useRef } from 'react'

export default function AutoFocus() {

    const inputElement = useRef<HTMLInputElement>(null);

    useEffect(() => {
        inputElement.current?.select;
        return () => {
        }
    }, []);


    const handleClick = () => {
        inputElement.current?.select();
    }



    return (
        <div className='bg-gradient flex flex-col gap-4'>
            <h1 className='text-2xl font-thin text-white'> Focus screen</h1>
            <input ref={inputElement} className='bg-white px-4 py-2 rounded-md text-black'></input>
            <button
                onClick={handleClick}
                className='px-2 py-2 bg-blue-500 cursor-pointer '>
                set focus
            </button>
        </div>
    )
}
