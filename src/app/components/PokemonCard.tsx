import { Pokemon, TYPE_COLORS } from "../data/index";
import { PokemonSprite } from "./PokemonSprite";
import { AbilityTooltip } from "./AbilityTooltip";

interface PokemonCardProps {
  pokemon: Pokemon;
  onClick: () => void;
}

export function PokemonCard({ pokemon, onClick }: PokemonCardProps) {
  const bst = Object.values(pokemon.baseStats).reduce((a, b) => a + b, 0);
  // Deduplicate types for display (e.g., "Psychic / Psychic" -> "Psychic")
  const uniqueTypes = [...new Set(pokemon.types)];

  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-blue-500 overflow-hidden"
    >
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-500 dark:text-gray-400">#{pokemon.id.toString().padStart(3, '0')}</span>
          <div className="flex gap-1">
            {uniqueTypes.map((type, index) => (
              <span
                key={`${type}-${index}`}
                className="px-2 py-1 rounded text-xs font-semibold text-white"
                style={{ backgroundColor: TYPE_COLORS[type] }}
              >
                {type}
              </span>
            ))}
          </div>
        </div>
        
        <div className="flex flex-col items-center mb-3">
          <PokemonSprite
            pokemonId={pokemon.sprite}
            name={pokemon.name}
            size="md"
            className="mb-2"
          />
          <h3 className="text-lg font-bold text-center">{pokemon.name}</h3>
        </div>

        <div className="space-y-1 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">BST:</span>
            <span className="font-semibold">{bst}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">Ability:</span>
            <AbilityTooltip abilityName={pokemon.abilities[0]}>
              <span className="font-semibold text-xs cursor-help hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {pokemon.abilities[0]}
              </span>
            </AbilityTooltip>
          </div>
        </div>
      </div>
    </div>
  );
}