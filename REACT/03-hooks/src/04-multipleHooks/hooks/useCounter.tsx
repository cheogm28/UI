import { useState } from "react";

export default function useCounter() {

    const [counter, setCounter] = useState(1);

    const increment = () => setCounter(counter + 1);

    const decrement = () => {
        if (counter == 1) return;
        setCounter(counter - 1)
    };


    return {
        // properties
        counter,
        // methods
        increment,
        decrement

    }
}
