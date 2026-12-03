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


export const TrafficLightWithEffect = () => {

  const [color, setColors] = useState<colorLight>('red');
  const [countDown, setCountDown] = useState(5);

  const handleColor = (color: colorLight) => {
    setColors(color);
  }

  // count Down
  useEffect(() => {
    const countDownInterval = setInterval(() => {
      setCountDown((prev)=> prev -1);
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 flex flex-col items-center justify-center p-4">
      <div className="flex justify-center items-center flex flex-col p-2">
        <h1 className="text-3xl font-thin">Automatic Traffic Light</h1>
        <h2 className="text-xl">{countDown}</h2>
        <div className={`rounded-2xl h-2 bg-amber-100 w-full`}>
          <div className="rounded-2xl h-2 bg-blue-500 w-20 transition-all"
          style={{width:`${countDown/5*100}%`}}></div>
        </div>
      </div>
      <div className="flex flex-col items-center space-y-8">
        <div className={`w-32 h-32 aspect-square ${color === 'red' ? colors[color] : 'bg-gray-500'}`}></div>
        <div className={`w-32 h-32 ${color === 'yellow' ? colors[color] : 'bg-gray-500'} aspect-square`}></div>
        <div className={`w-32 h-32 ${color === 'green' ? colors[color] : 'bg-gray-500'} aspect-square`}></div>
      </div>
    </div>
  );
};