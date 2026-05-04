import { Ability } from "../data/index";

interface AbilityCardProps {
  ability: Ability;
  onClick: () => void;
}

export function AbilityCard({ ability, onClick }: AbilityCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-purple-500 p-4"
    >
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
          <span className="text-xl">⚡</span>
        </div>
        <h3 className="text-lg font-bold flex-1">{ability.name}</h3>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{ability.description}</p>
    </div>
  );
}