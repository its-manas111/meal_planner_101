import React from 'react';

export default function AIInsight({ aiInsight }) {
  const { title = 'Chef AI Recommendation', message = '' } = aiInsight || {};

  if (!message) return null;

  return (
    <div className="relative group overflow-hidden rounded-3xl p-0.5 bg-gradient-to-r from-violet-500 via-purple-500 to-emerald-500 shadow-xl shadow-purple-950/20">
      {/* Glow highlight */}
      <div className="absolute inset-0 bg-gradient-to-r from-violet-500 via-purple-500 to-emerald-500 blur-xl opacity-35 group-hover:opacity-50 transition-opacity duration-300"></div>

      {/* Card Content container */}
      <div className="relative bg-slate-950/90 backdrop-blur-xl rounded-[22px] p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-5">
        {/* Animated Icon badge */}
        <div className="flex-shrink-0 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl p-4 shadow-lg flex items-center justify-center text-white relative">
          <div className="absolute inset-0 bg-white/20 rounded-2xl scale-75 animate-ping opacity-75"></div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-6 h-6 relative z-10"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.813 15.904 9 21m0 0-.813-5.096L5.07 19.75M9 21h.008M15 18c0 1.657-1.343 3-3 3m3-3H9m6 0a3 3 0 0 0-3-3m0 0a3 3 0 0 0-3 3m3-3V3.75m0 3.75a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 13.5h.008v.008H3V13.5Zm3.75 0h.008v.008H6.75V13.5Zm3.75 0h.008v.008H10.5V13.5ZM17.25 13.5h.008v.008h-.008V13.5Zm3.75 0h.008v.008H21V13.5Z"
            />
          </svg>
        </div>

        {/* Text Details */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-extrabold uppercase tracking-widest bg-violet-500/10 text-violet-300 border border-violet-500/25 px-2 py-0.5 rounded-full">
              Gemini Expert Tip
            </span>
          </div>
          <h3 className="text-lg md:text-xl font-bold text-slate-100 tracking-tight leading-snug">
            {title}
          </h3>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            {message}
          </p>
        </div>
      </div>
    </div>
  );
}
