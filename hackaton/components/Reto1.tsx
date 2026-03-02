"use client";
import { useState } from "react";

export default function Reto1() {
  const [percentage, setPercentage] = useState(10);

  return (
    <div className="w-full min-h-[300px] flex flex-col items-center justify-center py-10">
      <h2 className="text-xl font-bold mb-6 text-center">
        Reto 1 - Progress Bar
      </h2>

      <div className="w-full max-w-md h-8 bg-gray-300 rounded-full overflow-hidden mx-auto">
        <div
          className="h-full bg-red-500 rounded-full transition-all duration-300 flex items-center justify-center text-white font-semibold"
          style={{ width: `${percentage}%` }}
        >
          {percentage}%
        </div>
      </div>

      <div className="mt-6 flex items-center gap-4">
        <label>Input Percentage:</label>
        <input
          type="number"
          min="0"
          max="100"
          value={percentage}
          onChange={(e) =>
            setPercentage(Number(e.target.value))
          }
          className="border px-3 py-2 rounded-full"
        />
      </div>
    </div>
  );
}