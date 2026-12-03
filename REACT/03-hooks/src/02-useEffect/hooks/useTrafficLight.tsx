import { useEffect, useState } from "react";


const colors = {
  red: 'bg-red-500 animate-pulse',
  yellow: 'bg-yellow-500 animate-pulse',
  green: 'bg-green-500 animate-pulse',
}

type colorLight = keyof typeof colors;

const nextColor: Record<colorLight, colorLight> = {
  red: 'green',
  green: 'yellow',
  yellow: 'red'
}

export const useTrafficLight = () => {
    const [color, setColors] = useState<colorLight>('red');
    const [countDown, setCountDown] = useState(5);

    const handleColor = (color: colorLight) => {
        setColors(color);
    }

    // count Down
    useEffect(() => {
        const countDownInterval = setInterval(() => {
            setCountDown((prev) => prev - 1);
        }, 1000)

        return () => {
            clearInterval(countDownInterval);
        }
    }, [])

    // change light
    useEffect(() => {

        if (countDown !== -1) return
        setCountDown(5);
        const newColor: colorLight = nextColor[color]
        setColors(newColor)

    }, [color, countDown]);

    return {
        //values
        colors,
        nextColor,
        countDown
        // methods
        
    }
}