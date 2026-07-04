import React from 'react';

export default function BudgetSummary({ summary }) {
  const { budget = 0, estimatedCost = 0, remainingBudget = 0 } = summary || {};
  
  // Calculate percentage used
  const percentUsed = Math.min(100, Math.max(0, budget > 0 ? (estimatedCost / budget) * 100 : 0));
  const hasSavings = remainingBudget > 0;
  
  // Color configuration depending on status
  const progressColorClass = percentUsed > 90 
    ? 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)]' 
    : percentUsed > 75 
      ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.4)]' 
      : 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]';

  return (
    <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 shadow-lg hover:border-slate-700/50 transition-all duration-300">
      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-emerald-400">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5h.007m-.007 3h.007m-.007 3h.007m-2.25 6h16.5a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 18.75 4.5H5.25A2.25 2.25 0 0 0 3 6.75v10.5A2.25 2.25 0 0 0 5.25 19.5Z" />
        </svg>
        Budget Summary
      </h3>

      {/* Numerical Stats */}
      <div className="grid grid-cols-3 gap-4 mb-5 text-center">
        {/* Allocated Budget */}
        <div className="p-3 bg-slate-950/45 rounded-xl border border-slate-800/40">
          <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">Budget</span>
          <span className="text-base md:text-lg font-bold text-slate-300">₹{budget}</span>
        </div>

        {/* Estimated Cost */}
        <div className="p-3 bg-slate-950/45 rounded-xl border border-slate-800/40">
          <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">Est. Cost</span>
          <span className="text-base md:text-lg font-bold text-slate-300">₹{estimatedCost}</span>
        </div>

        {/* Remaining Budget / Savings */}
        <div className={`p-3 bg-slate-950/45 rounded-xl border border-slate-800/40 ${hasSavings ? 'ring-1 ring-emerald-500/10' : ''}`}>
          <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">
            {hasSavings ? 'Savings' : 'Balance'}
          </span>
          <span className={`text-base md:text-lg font-black ${hasSavings ? 'text-emerald-400 drop-shadow-[0_0_6px_rgba(52,211,153,0.15)]' : 'text-slate-300'}`}>
            ₹{remainingBudget}
          </span>
        </div>
      </div>

      {/* Progress Bar Container */}
      <div>
        <div className="flex justify-between items-center text-xs mb-1.5 font-medium">
          <span className="text-slate-500">Budget Spent</span>
          <span className="text-slate-300 font-bold">{Math.round(percentUsed)}%</span>
        </div>
        <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all duration-500 ease-out ${progressColorClass}`} 
            style={{ width: `${percentUsed}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}
