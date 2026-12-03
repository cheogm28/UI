import { useTrafficLight } from "./hooks/useTrafficLight";



export const TrafficLightWitCustomHook = () => {

  const { countDown,progress, redLight, yellowLight, greenLight } = useTrafficLight();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 flex flex-col items-center justify-center p-4">
      <div className="flex justify-center items-center flex flex-col p-2">
        <h1 className="text-3xl font-thin">Automatic Traffic Light</h1>
        <h2 className="text-xl">{countDown}</h2>
        <div className={`rounded-2xl h-2 bg-amber-100 w-full`}>
          <div className="rounded-2xl h-2 bg-blue-500 w-20 transition-all"
            style={{ width: `${progress}%` }}></div>
        </div>
      </div>
      <div className="flex flex-col items-center space-y-8">
        <div className={`w-32 h-32 aspect-square ${redLight}`}></div>
        <div className={`w-32 h-32 ${yellowLight} aspect-square`}></div>
        <div className={`w-32 h-32 ${greenLight} aspect-square`}></div>
      </div>
    </div>
  );
};