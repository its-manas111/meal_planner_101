import React, { useState } from 'react';
import Header from './components/Header';
import InputForm from './components/InputForm';
import LoadingScreen from './components/LoadingScreen';
import MealCard from './components/MealCard';
import BudgetSummary from './components/BudgetSummary';
import GroceryList from './components/GroceryList';
import Substitutions from './components/Substitutions';
import AIInsight from './components/AIInsight';
import { generateMealPlan } from './services/gemini';

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [mealPlan, setMealPlan] = useState(null);
  const [currentParams, setCurrentParams] = useState(null);

  const handleGenerate = async (params) => {
    setIsLoading(true);
    setError(null);
    setMealPlan(null);
    setCurrentParams(params);

    try {
      const plan = await generateMealPlan(params);
      setMealPlan(plan);
      
      // Smooth scroll down to results
      setTimeout(() => {
        const resultsEl = document.getElementById('results-section');
        if (resultsEl) {
          resultsEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);

    } catch (err) {
      console.error(err);
      setError(err.message || 'An unexpected error occurred while generating the meal plan.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMealPlan(null);
    setError(null);
    setCurrentParams(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-height-screen pb-16 px-4 md:px-8 max-w-6xl mx-auto flex flex-col justify-between">
      {/* Header Area */}
      <Header />

      {/* Main Form Content */}
      <main className="w-full flex-grow space-y-12">
        {!mealPlan && !isLoading && (
          <InputForm onSubmit={handleGenerate} isLoading={isLoading} />
        )}

        {/* Loading Animation Area */}
        {isLoading && (
          <div className="bg-slate-900/30 border border-slate-800/80 rounded-3xl p-8 shadow-xl max-w-2xl mx-auto">
            <LoadingScreen />
          </div>
        )}

        {/* Error Callout */}
        {error && (
          <div className="max-w-2xl mx-auto bg-rose-950/20 border border-rose-500/25 rounded-3xl p-6 md:p-8 text-center space-y-4 shadow-xl">
            <div className="w-12 h-12 bg-rose-500/10 text-rose-400 rounded-full flex items-center justify-center mx-auto">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-rose-200">Unable to generate plan</h3>
            <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
              {error}
            </p>
            <div className="pt-2 flex justify-center gap-3">
              {currentParams && (
                <button
                  onClick={() => handleGenerate(currentParams)}
                  className="px-5 py-2.5 bg-rose-500/20 border border-rose-500/30 text-rose-300 font-semibold rounded-xl text-sm transition hover:bg-rose-500/30 cursor-pointer"
                >
                  Retry Request
                </button>
              )}
              <button
                onClick={handleReset}
                className="px-5 py-2.5 bg-slate-800 text-slate-300 font-semibold rounded-xl text-sm transition hover:bg-slate-700 cursor-pointer"
              >
                Modify Settings
              </button>
            </div>
          </div>
        )}

        {/* Results Presentation Area */}
        {mealPlan && (
          <section id="results-section" className="space-y-8 animate-fade-in duration-500">
            
            {/* Header info */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 border-b border-slate-800/80 pb-6">
              <div>
                <h2 className="text-2xl font-black text-slate-100 flex items-center gap-2">
                  <span>🍽️</span>
                  Your One-Day Custom Plan
                </h2>
                <p className="text-slate-400 text-sm font-medium mt-1">
                  Goal: <span className="text-emerald-400 font-bold">{currentParams?.goal}</span> • Daily Budget limit: <span className="text-emerald-400 font-bold">₹{currentParams?.budget}</span>
                </p>
              </div>
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800/60 border border-slate-700/50 hover:bg-slate-800 hover:border-slate-600 text-slate-300 text-xs font-semibold rounded-xl transition duration-200 cursor-pointer shadow-md self-start md:self-auto"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
                </svg>
                Plan Another Day
              </button>
            </div>

            {/* Meal Cards Grid (Breakfast, Lunch, Dinner) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <MealCard type="breakfast" meal={mealPlan.meals?.breakfast} />
              <MealCard type="lunch" meal={mealPlan.meals?.lunch} />
              <MealCard type="dinner" meal={mealPlan.meals?.dinner} />
            </div>

            {/* Budget & Shopping details grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <BudgetSummary summary={mealPlan.summary} />
              <GroceryList groceryList={mealPlan.groceryList} />
              <Substitutions substitutions={mealPlan.substitutions} />
            </div>

            {/* Highlighted AI Insight block */}
            <div className="pt-2">
              <AIInsight aiInsight={mealPlan.aiInsight} />
            </div>
            
            {/* Quick reset action footer */}
            <div className="flex justify-center pt-6">
              <button
                onClick={handleReset}
                className="px-6 py-3 bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 text-slate-300 font-bold rounded-xl transition duration-300 hover:text-white cursor-pointer text-sm"
              >
                ← Setup Different Constraints
              </button>
            </div>

          </section>
        )}
      </main>

      {/* Elegant minimalist Footer */}
      <footer className="text-center text-[11px] text-slate-600 pt-16 select-none font-medium">
        © {new Date().getFullYear()} Meal Planner 101. Assisted by Gemini AI. All rights reserved.
      </footer>
    </div>
  );
}
