"use client";
import { useState } from "react";

export default function Home() {
  const [data, setData] = useState([...Array(9)]);
  const [count, setCount] = useState(1);

  const handleSelect = ({ id }: { id: number }) => {
    setData((prev) =>
      prev.map((item, index) => (index == id ? (!item ? count : item) : item)),
    );
    setCount((prev) => prev + 1);
  };

  const handleClear = () => {
    setData([...Array(9)]);
    setCount(1);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-3">
          {data.map((item, index) => (
            <div
              onClick={() => !item && handleSelect({ id: index })}
              key={item}
              className={`transition active:scale-110  size-12 border border-white rounded-sm flex items-center  justify-center hover:bg-gray-200 ${item && "bg-gray-200"}`}
            >
              <p className="text-black text-base text-center">{item}</p>
            </div>
          ))}
        </div>
        <button
          onClick={handleClear}
          className="border border-white rounded-sm px-3 py-2"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
