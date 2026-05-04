import { useState } from "react";
import { ABILITIES_DATA } from "../data/index";

interface AbilityTooltipProps {
  abilityName: string;
  children: React.ReactNode;
  className?: string;
  isInnate?: boolean;
}

export function AbilityTooltip({ abilityName, children, className = "", isInnate = false }: AbilityTooltipProps) {
  const [isOpen, setIsOpen] = useState(false);
  const ability = ABILITIES_DATA.find(a => a.name === abilityName);

  if (!ability) {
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
              <h4 className="font-bold text-sm sm:text-base">{ability.name}</h4>
              {isInnate && (
                <span className="bg-purple-500 text-white px-2 py-0.5 rounded text-xs font-semibold">
                  Innate
                </span>
              )}
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-2 mb-2">
              <h5 className="text-[10px] font-semibold text-blue-900 dark:text-blue-300 mb-1">DESCRIPTION</h5>
              <p className="text-xs text-gray-700 dark:text-gray-300">
                {ability.description}
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-2">
              <h5 className="text-[10px] font-semibold text-gray-900 dark:text-gray-300 mb-1">EFFECT</h5>
              <p className="text-xs text-gray-700 dark:text-gray-300">
                {ability.effect}
              </p>
            </div>
          </div>
          {/* Arrow pointing down */}
          <div className="w-3 h-3 bg-white dark:bg-gray-800 border-r-2 border-b-2 border-gray-200 dark:border-gray-700 transform rotate-45 absolute left-1/2 -translate-x-1/2 -bottom-1.5"></div>
        </div>
      )}
    </div>
  );
}
