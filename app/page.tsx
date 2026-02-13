"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export default function Home() {
  const [noBtnPos, setNoBtnPos] = useState({ top: 0, left: 0 });
  const [hasEscaped, setHasEscaped] = useState(false);
  const [noBtnText, setNoBtnText] = useState("NO... 😔");
  const noBtnRef = useRef<HTMLButtonElement>(null);

  // Move the "No" button to a random position far from the cursor
  const escapeNo = (e?: React.MouseEvent) => {
    if (!noBtnRef.current) return;
    setHasEscaped(true);
    
    // Get viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // Get cursor position if available
    const cursorX = e?.clientX || viewportWidth / 2;
    const cursorY = e?.clientY || viewportHeight / 2;
    
    // Divide screen into quadrants and pick opposite quadrant from cursor
    const cursorInLeftHalf = cursorX < viewportWidth / 2;
    const cursorInTopHalf = cursorY < viewportHeight / 2;
    
    // Position button in opposite quadrant with some randomness
    const leftRange = cursorInLeftHalf 
      ? [viewportWidth * 0.55, viewportWidth * 0.85] 
      : [viewportWidth * 0.05, viewportWidth * 0.35];
    const topRange = cursorInTopHalf 
      ? [viewportHeight * 0.55, viewportHeight * 0.85] 
      : [viewportHeight * 0.05, viewportHeight * 0.35];
    
    const left = leftRange[0] + Math.random() * (leftRange[1] - leftRange[0]);
    const top = topRange[0] + Math.random() * (topRange[1] - topRange[0]);
    
    setNoBtnPos({ top, left });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1a0022] via-[#2d0036] to-[#4b0039] relative overflow-hidden">
      {/* Heart emoji grid background - offset rows to create diagonal effect */}
      <div className="absolute inset-0 flex flex-col opacity-20 pointer-events-none -translate-x-[10%] -translate-y-[10%]">
        {Array.from({ length: 20 }).map((_, rowIndex) => (
          <div 
            key={rowIndex} 
            className="flex flex-row whitespace-nowrap"
            style={{ marginLeft: `${(rowIndex % 2) * 60}px` }}
          >
            {Array.from({ length: 25 }).map((_, colIndex) => (
              <div key={colIndex} className="text-4xl text-pink-300 mx-8 my-4">
                💕
              </div>
            ))}
          </div>
        ))}
      </div>
      <main
        className="flex flex-col items-center justify-center w-full max-w-lg gap-10 p-10 relative rounded-3xl shadow-2xl bg-white/10 backdrop-blur-xl"
      >
        <Image
          src="/valentine-2026.svg"
          alt="Modern Valentine Heart 2026"
          width={280}
          height={280}
          priority
        />
        <h1 className="text-4xl sm:text-6xl font-bold text-white text-center mb-2 tracking-tight drop-shadow-2xl font-['Dancing_Script',cursive]">
          Will you be my valentine?
        </h1>
        <div className="flex flex-row gap-10 mt-6 relative w-full justify-center min-h-24">
          <button
            className="flex gap-4 items-center justify-center flex-1 bg-pink-300 hover:bg-pink-400 text-gray-900 font-bold py-6 px-10 w-full rounded-3xl text-3xl shadow-lg hover:shadow-2xl transition-all duration-300 ease-out cursor-pointer hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-transparent uppercase"
            onClick={() => alert('Yay! 💖')}
          >
            YES! 💕
          </button>
          <button
            ref={noBtnRef}
            className={`flex gap-4 items-center justify-center flex-1 bg-white hover:bg-gray-100 text-gray-900 font-bold py-6 px-10 w-auto max-w-xs rounded-3xl text-3xl shadow-lg hover:shadow-2xl transition-all duration-200 ease-out cursor-pointer hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-transparent uppercase z-50 ${hasEscaped ? 'fixed' : 'static'}`}
            style={hasEscaped ? { top: `${noBtnPos.top}px`, left: `${noBtnPos.left}px` } : undefined}
            onMouseEnter={(e) => escapeNo(e)}
            onMouseMove={(e) => escapeNo(e)}
            onClick={(e) => { 
              e.preventDefault(); 
              setNoBtnText('Of course!'); 
              setTimeout(() => alert('Yay! 💖'), 100);
            }}
          >
            {noBtnText}
          </button>
        </div>
      </main>
      {/* Google Fonts for romantic heading */}
      <link href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap" rel="stylesheet" />
    </div>
  );
}
