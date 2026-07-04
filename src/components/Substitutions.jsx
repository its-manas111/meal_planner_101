import React from 'react';

export default function Substitutions({ substitutions = [] }) {
  return (
    <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 shadow-lg hover:border-slate-700/50 transition-all duration-300">
      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-emerald-400">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 0 0-3.7-3.7 48.656 48.656 0 0 0-7.324 0 4.006 4.006 0 0 0-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3-3-3M3 12a48.294 48.294 0 0 0 3 .137M3 12l3 3m-3-3-3 3M19.5 12a48.293 48.293 0 0 1-3-.137" />
        </svg>
        Smart Substitutions
      </h3>

      <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
        {substitutions.map((sub, i) => (
          <div 
            key={i} 
            className="p-4 bg-slate-950/45 border border-slate-800/60 rounded-xl flex flex-col space-y-2.5"
          >
            {/* Flow: Original -> Substitute */}
            <div className="flex items-center justify-between gap-2 text-xs font-semibold">
              {/* Original */}
              <div className="flex-1 text-center py-1.5 px-2.5 bg-slate-900 border border-slate-800 text-slate-400 rounded-lg truncate">
                {sub.ingredient}
              </div>

              {/* Arrow */}
              <div className="flex-shrink-0 text-emerald-500 animate-pulse px-1">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </div>

              {/* Substitute */}
              <div className="flex-1 text-center py-1.5 px-2.5 bg-emerald-950/15 border border-emerald-900/30 text-emerald-300 rounded-lg truncate">
                {sub.substitute}
              </div>
            </div>

            {/* Reason */}
            <div className="text-[11px] text-slate-400 leading-normal pl-1.5 border-l-2 border-slate-700/60">
              <span className="font-semibold text-slate-300">Reason:</span> {sub.reason}
            </div>
          </div>
        ))}

        {substitutions.length === 0 && (
          <div className="text-center py-6 text-slate-500 text-sm italic">
            No ingredient substitutions needed for this plan.
          </div>
        )}
      </div>
    </div>
  );
}
