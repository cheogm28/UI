import { useState } from "react";

const colors = {
  red: 'bg-red-500 animate-pulse',
  yellow: 'bg-yellow-500 animate-pulse',
  green: 'bg-green-500 animate-pulse',
}

type colorLight = keyof typeof colors;


export const TrafficLight = () => {

  const [color, setColors] = useState<colorLight>('red');

  const handleColor = (color: colorLight) => {
    setColors(color);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 flex items-center justify-center p-4">
      <div className="flex flex-col items-center space-y-8">
        <div className={`w-32 h-32 aspect-square ${color === 'red' ? colors[color] : 'bg-gray-500'}`}></div>
        <div className={`w-32 h-32 ${color === 'yellow' ? colors[color] : 'bg-gray-500'} aspect-square`}></div>
        <div className={`w-32 h-32 ${color === 'green' ? colors[color] : 'bg-gray-500'} aspect-square`}></div>

        <div className="flex gap-2 ">
          <button
            onClick={() => handleColor('red')}
            className="bg-red-500 text-white px-4 py-2 rounded-md cursor-pointer">
            Red
          </button>
          <button
            onClick={() => handleColor('yellow')}
            className="bg-yellow-500 text-white px-4 py-2 rounded-md cursor-pointer">
            yellow
          </button>
          <button
            onClick={() => handleColor('green')}
            className="bg-green-500 text-white px-4 py-2 rounded-md cursor-pointer">
            Green
          </button>
        </div>
      </div>
    </div>
  );
};