import { Move, TYPE_COLORS } from "../data/index";

interface MoveCardProps {
  move: Move;
  onClick: () => void;
}

export function MoveCard({ move, onClick }: MoveCardProps) {
  const getCategoryIcon = (category: string) => {
    if (category === "Physical") return "⚔️";
    if (category === "Special") return "✨";
    return "🔧";
  };

  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-blue-500 p-4"
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-bold">{move.name}</h3>
        <span
          className="px-3 py-1 rounded text-xs font-semibold text-white"
          style={{ backgroundColor: TYPE_COLORS[move.type] }}
        >
          {move.type}
        </span>
      </div>
      
      <div className="flex items-center gap-4 mb-2">
        <div className="flex items-center gap-1">
          <span className="text-xl">{getCategoryIcon(move.category)}</span>
          <span className="text-xs text-gray-600 dark:text-gray-400">{move.category}</span>
        </div>
        <div className="text-sm">
          <span className="text-gray-600 dark:text-gray-400">Pwr:</span>{" "}
          <span className="font-semibold">{move.power}</span>
        </div>
        <div className="text-sm">
          <span className="text-gray-600 dark:text-gray-400">Acc:</span>{" "}
          <span className="font-semibold">{move.accuracy}</span>
        </div>
      </div>

      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{move.description}</p>
    </div>
  );
}