import React, { useState, useEffect } from 'react';

const MESSAGES = [
  'Planning meals...',
  'Optimizing budget...',
  'Preparing grocery list...',
  'Finding substitutions...'
];

export default function LoadingScreen() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % MESSAGES.length);
    }, 1500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-16 md:py-24 space-y-6">
      {/* Premium Loading Spinner */}
      <div className="relative">
        {/* Ambient background glow */}
        <div className="absolute inset-0 bg-emerald-500 rounded-full blur-xl opacity-20 animate-pulse w-20 h-20"></div>
        
        {/* Animated Spinners */}
        <div className="relative w-20 h-20 flex items-center justify-center">
          {/* Outer ring */}
          <div className="absolute inset-0 border-4 border-slate-800 border-t-emerald-500 rounded-full animate-spin"></div>
          {/* Inner ring spinning opposite */}
          <div className="w-12 h-12 border-4 border-slate-800 border-t-violet-500 rounded-full animate-spin [animation-direction:reverse]"></div>
          {/* Center culinary icon or dot */}
          <span className="text-emerald-400 text-xl font-bold animate-pulse">🍳</span>
        </div>
      </div>

      {/* Rotating message */}
      <div className="text-center h-8 flex items-center justify-center">
        <p className="text-slate-300 font-semibold text-lg animate-fade-in transition-all duration-300">
          {MESSAGES[index]}
        </p>
      </div>

      <p className="text-slate-500 text-xs tracking-wider uppercase font-semibold">
        Generating your custom daily plan
      </p>
    </div>
  );
}
