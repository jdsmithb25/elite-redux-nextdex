import { Trainer } from "../data/index";

interface TrainerCardProps {
  trainer: Trainer;
  onClick: () => void;
}

export function TrainerCard({ trainer, onClick }: TrainerCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    if (difficulty === "Normal") return "bg-green-500";
    if (difficulty === "Elite") return "bg-orange-500";
    if (difficulty === "Hell") return "bg-red-500";
    return "bg-gray-500";
  };

  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-blue-500 p-4"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
          <span className="text-2xl">👤</span>
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-bold">{trainer.name}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">{trainer.class}</p>
        </div>
        <div className={`${getDifficultyColor(trainer.difficulty)} text-white px-3 py-1 rounded-full text-xs font-semibold`}>
          {trainer.difficulty}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-600 dark:text-gray-400">📍</span>
          <span>{trainer.location}</span>
        </div>
        
        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-600 dark:text-gray-400">Team:</span>
          <span className="font-semibold">{trainer.team.length} Pokémon</span>
          {trainer.isDouble && (
            <span className="bg-blue-100 dark:bg-blue-900 px-2 py-0.5 rounded text-xs">Double Battle</span>
          )}
        </div>
      </div>
    </div>
  );
}