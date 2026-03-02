"use client";
import { useState } from "react";

export default function Reto4() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      className={`w-full min-h-[300px] flex flex-col items-center justify-center transition-all duration-500 ${
        darkMode ? "bg-gray-900 text-white" : "bg-white text-black"
      }`}
    >
      <h2 className="text-xl font-bold mb-6">
        Reto 4 - {darkMode ? "Dark Mode" : "Light Mode"}
      </h2>

      <div
        onClick={() => setDarkMode(!darkMode)}
        className={`w-24 h-12 flex items-center rounded-full p-1 cursor-pointer transition-all duration-500 ${
          darkMode ? "bg-gray-700" : "bg-gray-300"
        }`}
      >
        <div
          className={`w-10 h-10 rounded-full transform transition-all duration-500 flex items-center justify-center text-xl ${
            darkMode
              ? "translate-x-12 bg-black text-white"
              : "translate-x-0 bg-white text-yellow-400"
          }`}
        >
          {darkMode ? "🌙" : "☀️"}
        </div>
      </div>
    </div>
  );
}