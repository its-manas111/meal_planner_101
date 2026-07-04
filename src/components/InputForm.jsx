import React, { useState } from 'react';

export default function InputForm({ onSubmit, isLoading }) {
  const [budget, setBudget] = useState(300);
  const [cookingTime, setCookingTime] = useState('30 minutes');
  const [goal, setGoal] = useState('Healthy');
  const [ingredientsText, setIngredientsText] = useState("Rice\nTomato\nEggs\nOnion\nMilk");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!budget || budget <= 0) return;
    
    // Parse line-by-line ingredients
    const ingredients = ingredientsText
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0);

    onSubmit({
      budget: Number(budget),
      cookingTime,
      goal,
      ingredients
    });
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6 max-w-2xl mx-auto"
    >
      <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2 mb-2">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-emerald-400">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.43l-1.003.828c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827a1.125 1.125 0 0 1 .26 1.43l-1.297 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.43l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992L2.53 9.44a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        </svg>
        Configure Plan Parameters
      </h2>

      {/* Grid for parameters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Budget Input */}
        <div>
          <label className="block text-slate-300 font-semibold text-xs uppercase tracking-wider mb-2" htmlFor="budget">
            Daily Budget (₹)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-sm">₹</span>
            <input
              id="budget"
              type="number"
              min="50"
              max="5000"
              value={budget}
              onChange={(e) => setBudget(Math.max(1, e.target.value))}
              placeholder="e.g. 300"
              required
              disabled={isLoading}
              className="w-full pl-8 pr-4 py-3 bg-slate-950/60 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-950 transition duration-200 text-sm"
            />
          </div>
        </div>

        {/* Cooking Time Dropdown */}
        <div>
          <label className="block text-slate-300 font-semibold text-xs uppercase tracking-wider mb-2" htmlFor="cookingTime">
            Cooking Time Limit
          </label>
          <select
            id="cookingTime"
            value={cookingTime}
            onChange={(e) => setCookingTime(e.target.value)}
            disabled={isLoading}
            className="w-full px-4 py-3 bg-slate-950/60 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-950 transition duration-200 text-sm appearance-none cursor-pointer"
          >
            <option value="15 minutes">15 minutes</option>
            <option value="30 minutes">30 minutes</option>
            <option value="45 minutes">45 minutes</option>
            <option value="60 minutes">60 minutes</option>
          </select>
        </div>

        {/* Goal Dropdown */}
        <div>
          <label className="block text-slate-300 font-semibold text-xs uppercase tracking-wider mb-2" htmlFor="goal">
            Dietary Goal
          </label>
          <select
            id="goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            disabled={isLoading}
            className="w-full px-4 py-3 bg-slate-950/60 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-950 transition duration-200 text-sm appearance-none cursor-pointer"
          >
            <option value="Healthy">Healthy</option>
            <option value="High Protein">High Protein</option>
            <option value="Weight Loss">Weight Loss</option>
            <option value="Budget Friendly">Budget Friendly</option>
            <option value="Quick Meals">Quick Meals</option>
            <option value="Comfort Food">Comfort Food</option>
          </select>
        </div>
      </div>

      {/* Available Ingredients Textarea */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="block text-slate-300 font-semibold text-xs uppercase tracking-wider" htmlFor="ingredients">
            Available Ingredients (one per line)
          </label>
          <span className="text-slate-500 text-xs font-medium">Saves grocery cost</span>
        </div>
        <textarea
          id="ingredients"
          rows={5}
          value={ingredientsText}
          onChange={(e) => setIngredientsText(e.target.value)}
          placeholder="Enter ingredients (e.g. Rice, Onion...)"
          disabled={isLoading}
          className="w-full px-4 py-3 bg-slate-950/60 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-950 transition duration-200 text-sm resize-none"
        ></textarea>
      </div>

      {/* Generate Button */}
      <div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold rounded-xl transition duration-300 shadow-lg hover:shadow-emerald-500/10 active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-base"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-slate-950" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Thinking...
            </>
          ) : (
            <>
              <span>✨</span>
              Generate Meal Plan
            </>
          )}
        </button>
      </div>
    </form>
  );
}
