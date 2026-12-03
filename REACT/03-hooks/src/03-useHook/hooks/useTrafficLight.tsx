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
        countDown,

        // computed
        redLight: color === 'red' ? colors[color] : 'bg-gray-500',
        yellowLight: color === 'yellow' ? colors[color] : 'bg-gray-500',
        greenLight: color === 'green' ? colors[color] : 'bg-gray-500',
        progress: countDown / 5 * 100
        
        // methods
        
    }
}