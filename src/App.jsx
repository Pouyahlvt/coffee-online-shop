import "./App.css";
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <div className="w-full h-screen flex justify-center items-center bg-zinc-800">
      <div className="gap-7">
        <h1 className="inline-block mb-20 text-6xl font-sans text-shadow-2xl/40 text-shadow-zinc-100 text-zinc-100">
          every things is fine !
        </h1>
        <button
        onClick={() => setCount(count + 1)} 
        className="flex mx-auto py-2 px-4 bg-zinc-700 text-white border-zinc-800 transition-all duration-200 border-2 hover:border-white rounded-md hover:border-2 font-sans text-2xl">
          count : {count}
        </button>
      </div>
    </div>
  );
}
