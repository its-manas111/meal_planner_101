import React from 'react';

export default function Header() {
  return (
    <header className="text-center py-8 md:py-12 flex flex-col items-center select-none">
      {/* Glowing SVG Logo */}
      <div className="relative mb-4 group">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-emerald-500 rounded-full blur-xl opacity-40 group-hover:opacity-75 transition-opacity duration-500 w-16 h-16 mx-auto"></div>
        <div className="relative bg-slate-900 border border-slate-700/50 rounded-2xl p-3.5 shadow-2xl flex items-center justify-center w-16 h-16 hover:scale-105 transition-transform duration-300">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-8 h-8 text-emerald-400 group-hover:text-emerald-300 transition-colors"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
            />
          </svg>
        </div>
      </div>

      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent my-2">
        Meal Planner <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">101</span>
      </h1>

      {/* Subtitle */}
      <p className="text-slate-400 font-medium text-sm md:text-base max-w-md mt-1 px-4 leading-relaxed">
        Plan your meals intelligently with Gemini AI. Fast, budget-aligned, and customized for your ingredients.
      </p>
    </header>
  );
}
