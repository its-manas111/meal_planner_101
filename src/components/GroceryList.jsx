import React, { useState, useEffect } from 'react';

export default function GroceryList({ groceryList = [] }) {
  // Store checked items locally by index or name
  const [checkedItems, setCheckedItems] = useState({});

  // Reset checked items whenever groceryList changes
  useEffect(() => {
    setCheckedItems({});
  }, [groceryList]);

  const toggleCheck = (index) => {
    setCheckedItems((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const totalItems = groceryList.length;
  const completedCount = Object.values(checkedItems).filter(Boolean).length;

  return (
    <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 shadow-lg hover:border-slate-700/50 transition-all duration-300">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-emerald-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-3.75 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
          </svg>
          Grocery Shopping List
        </h3>
        {totalItems > 0 && (
          <span className="text-[10px] bg-slate-950/70 border border-slate-800 text-slate-400 px-2 py-0.5 rounded-full font-bold">
            {completedCount} / {totalItems} Checked
          </span>
        )}
      </div>

      <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
        {groceryList.map((itemObj, i) => {
          const isChecked = !!checkedItems[i];
          return (
            <label
              key={i}
              onClick={() => toggleCheck(i)}
              className={`flex items-center gap-3 px-4 py-3 bg-slate-950/30 border rounded-xl cursor-pointer select-none transition-all duration-200 hover:bg-slate-950/65 ${
                isChecked 
                  ? 'border-emerald-950/30 bg-emerald-950/5' 
                  : 'border-slate-800/50'
              }`}
            >
              {/* Custom Styled Checkbox */}
              <div className="relative flex items-center justify-center">
                <input
                  type="checkbox"
                  checked={isChecked}
                  readOnly
                  className="sr-only"
                />
                <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all duration-200 ${
                  isChecked 
                    ? 'border-emerald-500 bg-emerald-500 text-slate-950' 
                    : 'border-slate-700 bg-slate-900/60'
                }`}>
                  {isChecked && (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-3.5 h-3.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                  )}
                </div>
              </div>

              {/* Text & Quantity */}
              <div className="flex justify-between items-center w-full">
                <span className={`text-sm font-medium transition-all duration-200 ${
                  isChecked ? 'text-slate-500 line-through' : 'text-slate-200'
                }`}>
                  {itemObj.item}
                </span>
                <span className={`text-xs px-2 py-0.5 rounded font-semibold transition-all duration-200 ${
                  isChecked 
                    ? 'bg-slate-950/20 text-slate-600' 
                    : 'bg-slate-950/60 text-slate-400 border border-slate-800/30'
                }`}>
                  {itemObj.quantity}
                </span>
              </div>
            </label>
          );
        })}

        {groceryList.length === 0 && (
          <div className="text-center py-6 text-slate-500 text-sm italic">
            No grocery purchases needed. All items reused from your pantry!
          </div>
        )}
      </div>
    </div>
  );
}
