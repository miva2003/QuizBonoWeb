"use client";
import { useState } from "react";

export default function Reto3() {
  const [board, setBoard] = useState<(string | null)[]>(
    Array(9).fill(null)
  );
  const [isXTurn, setIsXTurn] = useState(true);

  const handleClick = (index: number) => {
    if (board[index]) return;

    const newBoard = board.slice();
    newBoard[index] = isXTurn ? "X" : "O";

    setBoard(newBoard);
    setIsXTurn(!isXTurn);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
  };

  return (
    <div className="w-full min-h-[300px] flex flex-col items-center justify-center py-10">
      <h2 className="text-xl font-bold mb-6">
        Reto 3 - Tricky
      </h2>
      <div className="grid grid-cols-3 w-60 mx-auto">
        {board.map((cell, index) => {
          const isRightEdge = (index + 1) % 3 === 0;
          const isBottomEdge = index >= 6;

          return (
            <button
              key={index}
              onClick={() => handleClick(index)}
              className={`
                w-20 h-20
                flex items-center justify-center
                text-4xl font-bold
                ${!isRightEdge ? "border-r-3 border-blue-800" : ""}
                ${!isBottomEdge ? "border-b-3 border-blue-800" : ""}
              `}
            >
              {cell}
            </button>
          );
        })}
      </div>

      <button
        onClick={resetGame}
        className="mt-6 bg-blue-800 text-white px-6 py-2 rounded"
      >
        Reiniciar Juego
      </button>
    </div>
  );
}