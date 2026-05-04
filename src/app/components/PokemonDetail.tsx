import { Pokemon, TYPE_COLORS, POKEMON_DATA } from "../data/index";
import { X } from "lucide-react";
import { PokemonSpriteWithShiny, PokemonSprite } from "./PokemonSprite";
import { AbilityTooltip } from "./AbilityTooltip";
import { MoveTooltip } from "./MoveTooltip";

interface PokemonDetailProps {
  pokemon: Pokemon;
  onClose: () => void;
}

export function PokemonDetail({ pokemon, onClose }: PokemonDetailProps) {
  const bst = Object.values(pokemon.baseStats).reduce((a, b) => a + b, 0);
  const maxStat = Math.max(...Object.values(pokemon.baseStats));

  // Deduplicate types for display (e.g., "Psychic / Psychic" -> "Psychic")
  const uniqueTypes = [...new Set(pokemon.types)];

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold">{pokemon.name}</h2>
            <span className="text-gray-500">#{pokemon.id.toString().padStart(3, '0')}</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Top Section */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Left: Sprite and Basic Info */}
            <div className="space-y-4">
              <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-8 flex items-center justify-center">
                <PokemonSpriteWithShiny
                  pokemonId={pokemon.sprite}
                  name={pokemon.name}
                  size="xl"
                />
              </div>
              
              <div className="space-y-2">
                <div className="flex gap-2">
                  {uniqueTypes.map((type, index) => (
                    <span
                      key={`${type}-${index}`}
                      className="px-4 py-2 rounded-lg text-sm font-semibold text-white flex-1 text-center"
                      style={{ backgroundColor: TYPE_COLORS[type] }}
                    >
                      {type}
                    </span>
                  ))}
                </div>

                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Height:</span>
                    <span className="font-semibold">{pokemon.height}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Weight:</span>
                    <span className="font-semibold">{pokemon.weight}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Color:</span>
                    <span className="font-semibold">{pokemon.color}</span>
                  </div>
                </div>
              </div>

              {/* Abilities */}
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                <h4 className="font-semibold mb-2">Abilities</h4>
                <div className="space-y-1">
                  {pokemon.abilities.map((ability, index) => (
                    <AbilityTooltip key={`ability-${index}`} abilityName={ability} className="w-full">
                      <div className="text-sm bg-blue-100 dark:bg-blue-900 px-3 py-1 rounded cursor-help hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors">
                        {ability}
                      </div>
                    </AbilityTooltip>
                  ))}
                </div>
                {pokemon.innates.length > 0 && (
                  <>
                    <h4 className="font-semibold mt-3 mb-2">Innates</h4>
                    <div className="space-y-1">
                      {pokemon.innates.map((innate, index) => (
                        <AbilityTooltip key={`innate-${index}`} abilityName={innate} isInnate={true} className="w-full">
                          <div className="text-sm bg-purple-100 dark:bg-purple-900 px-3 py-1 rounded cursor-help hover:bg-purple-200 dark:hover:bg-purple-800 transition-colors">
                            {innate}
                          </div>
                        </AbilityTooltip>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Right: Base Stats */}
            <div className="space-y-4">
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-4">Base Stats</h3>
                <div className="space-y-3">
                  {Object.entries(pokemon.baseStats).map(([stat, value]) => (
                    <div key={stat}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium uppercase">{stat}</span>
                        <span className="text-sm font-bold">{value}</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all"
                          style={{ width: `${(value / maxStat) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-gray-300 dark:border-gray-600">
                    <div className="flex justify-between">
                      <span className="text-sm font-bold">BST</span>
                      <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{bst}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                <h4 className="font-semibold mb-2">Description</h4>
                <p className="text-sm text-gray-700 dark:text-gray-300">{pokemon.description}</p>
              </div>
            </div>
          </div>

          {/* Evolutions */}
          {pokemon.evolutions && pokemon.evolutions.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Evolutions</h3>
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                <div className="flex flex-wrap gap-3">
                  {pokemon.evolutions.map((evo, index) => {
                    // Find the evolution in POKEMON_DATA to get its sprite
                    const evoPokemon = POKEMON_DATA.find(p => p.name === evo.name);
                    return (
                      <div key={`evo-${index}`} className="bg-white dark:bg-gray-800 rounded-lg p-3 border border-gray-200 dark:border-gray-700 flex items-center gap-3">
                        {evoPokemon && (
                          <PokemonSprite
                            pokemonId={evoPokemon.sprite}
                            name={evoPokemon.name}
                            size="sm"
                          />
                        )}
                        <div>
                          <div className="font-semibold">{evo.name}</div>
                          <div className="text-xs text-gray-600 dark:text-gray-400">{evo.method}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Locations */}
          {pokemon.locations && pokemon.locations.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Locations</h3>
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                <div className="flex flex-wrap gap-2">
                  {pokemon.locations.map((location, index) => (
                    <span key={`location-${index}`} className="bg-green-100 dark:bg-green-900 px-3 py-1 rounded-full text-sm">
                      {location}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Moves */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Moves</h3>
            
            {/* Level Up Moves */}
            <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
              <h4 className="font-semibold mb-3">Level Up Moves</h4>
              <div className="grid gap-2">
                {pokemon.moves.levelUp.map((move) => (
                  <MoveTooltip key={move.level + move.move} moveName={move.move} className="w-full">
                    <div className="flex items-center gap-3 bg-white dark:bg-gray-800 p-2 rounded cursor-help hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                      <span className="bg-blue-500 text-white px-2 py-1 rounded text-xs font-bold min-w-[3rem] text-center">
                        Lv. {move.level}
                      </span>
                      <span className="font-medium">{move.move}</span>
                    </div>
                  </MoveTooltip>
                ))}
              </div>
            </div>

            {/* TM Moves */}
            {pokemon.moves.tm.length > 0 && (
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                <h4 className="font-semibold mb-3">TM/HM Moves</h4>
                <div className="flex flex-wrap gap-2">
                  {pokemon.moves.tm.map((move) => (
                    <MoveTooltip key={move} moveName={move}>
                      <span className="bg-orange-100 dark:bg-orange-900 px-3 py-1 rounded text-sm cursor-help hover:bg-orange-200 dark:hover:bg-orange-800 transition-colors">
                        {move}
                      </span>
                    </MoveTooltip>
                  ))}
                </div>
              </div>
            )}

            {/* Tutor Moves */}
            {pokemon.moves.tutor.length > 0 && (
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                <h4 className="font-semibold mb-3">Tutor Moves</h4>
                <div className="flex flex-wrap gap-2">
                  {pokemon.moves.tutor.map((move) => (
                    <MoveTooltip key={move} moveName={move}>
                      <span className="bg-purple-100 dark:bg-purple-900 px-3 py-1 rounded text-sm cursor-help hover:bg-purple-200 dark:hover:bg-purple-800 transition-colors">
                        {move}
                      </span>
                    </MoveTooltip>
                  ))}
                </div>
              </div>
            )}

            {/* Egg Moves */}
            {pokemon.moves.egg.length > 0 && (
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                <h4 className="font-semibold mb-3">Egg Moves</h4>
                <div className="flex flex-wrap gap-2">
                  {pokemon.moves.egg.map((move) => (
                    <MoveTooltip key={move} moveName={move}>
                      <span className="bg-pink-100 dark:bg-pink-900 px-3 py-1 rounded text-sm cursor-help hover:bg-pink-200 dark:hover:bg-pink-800 transition-colors">
                        {move}
                      </span>
                    </MoveTooltip>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}