import { useState } from "react";
import { MOVES_DATA, TYPE_COLORS } from "../data/index";

interface MoveTooltipProps {
  moveName: string;
  children: React.ReactNode;
  className?: string;
}

export function MoveTooltip({ moveName, children, className = "" }: MoveTooltipProps) {
  const [isOpen, setIsOpen] = useState(false);
  const move = MOVES_DATA.find(m => m.name === moveName);

  if (!move) {
    return <>{children}</>;
  }

  return (
    <div
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onClick={(e) => {
        e.stopPropagation();
        setIsOpen(!isOpen);
      }}
    >
      {children}

      {isOpen && (
        <div className="absolute z-50 bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 sm:w-80 pointer-events-none">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl border-2 border-gray-200 dark:border-gray-700 p-3 sm:p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-sm sm:text-base">{move.name}</h4>
              <div className="flex gap-1">
                <span
                  className="px-2 py-1 rounded text-xs font-semibold text-white"
                  style={{ backgroundColor: TYPE_COLORS[move.type] }}
                >
                  {move.type}
                </span>
                <span className="px-2 py-1 rounded text-xs font-semibold bg-gray-200 dark:bg-gray-700">
                  {move.category}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 mb-2">
              <div className="bg-gray-50 dark:bg-gray-900 rounded p-1.5">
                <div className="text-[10px] text-gray-600 dark:text-gray-400">PWR</div>
                <div className="text-sm font-bold">{move.power || '-'}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-900 rounded p-1.5">
                <div className="text-[10px] text-gray-600 dark:text-gray-400">ACC</div>
                <div className="text-sm font-bold">{move.accuracy || '-'}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-900 rounded p-1.5">
                <div className="text-[10px] text-gray-600 dark:text-gray-400">PP</div>
                <div className="text-sm font-bold">{move.pp}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-900 rounded p-1.5">
                <div className="text-[10px] text-gray-600 dark:text-gray-400">PRI</div>
                <div className="text-sm font-bold">{move.priority}</div>
              </div>
            </div>

            <p className="text-xs text-gray-700 dark:text-gray-300 line-clamp-3">
              {move.description}
            </p>

            {move.flags.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {move.flags.slice(0, 3).map((flag) => (
                  <span
                    key={flag}
                    className="bg-blue-100 dark:bg-blue-900 px-1.5 py-0.5 rounded text-[10px]"
                  >
                    {flag}
                  </span>
                ))}
              </div>
            )}
          </div>
          {/* Arrow pointing down */}
          <div className="w-3 h-3 bg-white dark:bg-gray-800 border-r-2 border-b-2 border-gray-200 dark:border-gray-700 transform rotate-45 absolute left-1/2 -translate-x-1/2 -bottom-1.5"></div>
        </div>
      )}
    </div>
  );
}
