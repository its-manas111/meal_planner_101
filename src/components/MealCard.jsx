import React from 'react';

const MEAL_CONFIGS = {
  breakfast: {
    label: 'Breakfast',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-amber-400">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
      </svg>
    ),
    badgeClass: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
    borderGlow: 'hover:shadow-amber-500/5'
  },
  lunch: {
    label: 'Lunch',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-emerald-400">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-1.2 0-2.4.6-3 1.7A11.964 11.964 0 0 0 6 12c0 3.4 1.4 6.5 3.7 8.7a3.75 3.75 0 0 0 4.6 0A11.964 11.964 0 0 0 18 12c0-3.4-1.4-6.5-3.7-8.7A3.75 3.75 0 0 0 12 3Z" />
      </svg>
    ),
    badgeClass: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    borderGlow: 'hover:shadow-emerald-500/5'
  },
  dinner: {
    label: 'Dinner',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-indigo-400">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
      </svg>
    ),
    badgeClass: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20',
    borderGlow: 'hover:shadow-indigo-500/5'
  }
};

export default function MealCard({ type, meal }) {
  const config = MEAL_CONFIGS[type] || MEAL_CONFIGS.breakfast;
  const { name, description, prepTimeMinutes, estimatedCost, ingredients = [], steps = [] } = meal || {};

  return (
    <div className={`bg-slate-900/40 border border-slate-800/80 rounded-2xl p-5 md:p-6 flex flex-col justify-between shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-slate-700/60 ${config.borderGlow}`}>
      <div>
        {/* Header Badges */}
        <div className="flex justify-between items-center mb-4">
          <div className={`flex items-center gap-1.5 px-3 py-1 border rounded-full text-xs font-semibold ${config.badgeClass}`}>
            {config.icon}
            {config.label}
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
            <span className="flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-slate-400">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
              {prepTimeMinutes} mins
            </span>
            <span className="flex items-center font-bold text-slate-200">
              ₹{estimatedCost}
            </span>
          </div>
        </div>

        {/* Meal Name & Description */}
        <h3 className="text-xl font-bold text-slate-100 mb-2 tracking-tight group-hover:text-white leading-snug">
          {name}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-5">
          {description}
        </p>

        {/* Ingredients Block */}
        <div className="mb-5">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-2.5">Ingredients</h4>
          <div className="flex flex-wrap gap-1.5">
            {ingredients.map((ing, i) => (
              <span 
                key={i} 
                className="text-xs bg-slate-950/65 text-slate-300 px-2.5 py-1 border border-slate-800/60 rounded-md font-medium"
              >
                {ing}
              </span>
            ))}
            {ingredients.length === 0 && (
              <span className="text-xs text-slate-500 italic">No special ingredients.</span>
            )}
          </div>
        </div>
      </div>

      {/* Steps Block */}
      <div className="border-t border-slate-800/60 pt-4 mt-auto">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-3">Preparation Steps</h4>
        <ol className="space-y-2">
          {steps.map((step, i) => (
            <li key={i} className="flex gap-2.5 text-xs text-slate-400 leading-relaxed items-start">
              <span className="font-bold text-emerald-500/80 mt-0.5">{i + 1}.</span>
              <span>{step}</span>
            </li>
          ))}
          {steps.length === 0 && (
            <li className="text-xs text-slate-500 italic">Combine ingredients and serve.</li>
          )}
        </ol>
      </div>
    </div>
  );
}
