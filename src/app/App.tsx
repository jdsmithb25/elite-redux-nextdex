import { useState } from "react";
import { Search, Menu, Settings, Filter, X, ArrowUpDown } from "lucide-react";
import { PokemonCard } from "./components/PokemonCard";
import { PokemonDetail } from "./components/PokemonDetail";
import { AbilityCard } from "./components/AbilityCard";
import { MoveCard } from "./components/MoveCard";
import { TrainerCard } from "./components/TrainerCard";
import { ApkInstructions } from "./components/ApkInstructions";
import { UpdateInstructions } from "./components/UpdateInstructions";
import { AbilityTooltip } from "./components/AbilityTooltip";
import { MoveTooltip } from "./components/MoveTooltip";
import {
  POKEMON_DATA,
  ABILITIES_DATA,
  MOVES_DATA,
  TRAINERS_DATA,
  Pokemon,
  Ability,
  Move,
  Trainer,
  TYPE_COLORS,
} from "./data/index";

type Tab = "species" | "abilities" | "moves" | "trainers" | "apk" | "update";
type SortOption = "id" | "name" | "bst" | "hp" | "atk" | "def" | "spa" | "spd" | "spe";

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("species");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);
  const [selectedAbility, setSelectedAbility] = useState<Ability | null>(null);
  const [selectedMove, setSelectedMove] = useState<Move | null>(null);
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);
  const [typeFilter, setTypeFilter] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("id");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [showSortMenu, setShowSortMenu] = useState(false);

  // Filter data based on search query and filters
  const filteredPokemon = POKEMON_DATA.filter((pokemon) => {
    const matchesSearch =
      pokemon.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pokemon.id.toString().includes(searchQuery);
    const matchesType =
      typeFilter.length === 0 ||
      typeFilter.some((type) => pokemon.types.includes(type));
    return matchesSearch && matchesType;
  }).sort((a, b) => {
    if (sortBy === "id") {
      return sortOrder === "asc" ? a.id - b.id : b.id - a.id;
    } else if (sortBy === "name") {
      return sortOrder === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
    } else if (sortBy === "bst") {
      const bstA = Object.values(a.baseStats).reduce((sum, val) => sum + val, 0);
      const bstB = Object.values(b.baseStats).reduce((sum, val) => sum + val, 0);
      return sortOrder === "asc" ? bstA - bstB : bstB - bstA;
    } else {
      const statA = a.baseStats[sortBy as keyof typeof a.baseStats];
      const statB = b.baseStats[sortBy as keyof typeof b.baseStats];
      return sortOrder === "asc" ? statA - statB : statB - statA;
    }
  });

  const filteredAbilities = ABILITIES_DATA.filter((ability) =>
    ability.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredMoves = MOVES_DATA.filter((move) => {
    const matchesSearch = move.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType =
      typeFilter.length === 0 || typeFilter.includes(move.type);
    return matchesSearch && matchesType;
  });

  const filteredTrainers = TRAINERS_DATA.filter((trainer) =>
    trainer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    trainer.class.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleTypeFilter = (type: string) => {
    setTypeFilter((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const clearFilters = () => {
    setTypeFilter([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="lg:hidden p-2 hover:bg-white/20 rounded-lg transition-colors"
              >
                <Menu className="w-6 h-6" />
              </button>
              <h1 className="text-xl sm:text-2xl font-bold truncate">Elite Redux NextDex</h1>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors flex items-center gap-2"
              >
                <Filter className="w-5 h-5" />
                {typeFilter.length > 0 && (
                  <span className="bg-white text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                    {typeFilter.length}
                  </span>
                )}
              </button>
              <button className="p-2 hover:bg-white/20 rounded-lg transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mt-4 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder={`Search ${activeTab}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/90 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
          </div>
        </div>
      </header>

      {/* Filters Panel */}
      {showFilters && (activeTab === "species" || activeTab === "moves") && (
        <div className="bg-white dark:bg-gray-800 shadow-lg border-b border-gray-200 dark:border-gray-700">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Filter by Type</h3>
              <div className="flex gap-2">
                <button
                  onClick={clearFilters}
                  className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setShowFilters(false)}
                  className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.keys(TYPE_COLORS).map((type) => (
                <button
                  key={type}
                  onClick={() => toggleTypeFilter(type)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all ${
                    typeFilter.includes(type)
                      ? "ring-2 ring-offset-2 ring-blue-500 scale-105"
                      : "opacity-70 hover:opacity-100"
                  }`}
                  style={{ backgroundColor: TYPE_COLORS[type] }}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Sidebar */}
          <aside
            className={`${
              showMenu ? "block" : "hidden"
            } lg:block w-64 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 h-fit sticky top-24`}
          >
            <nav className="space-y-2">
              <button
                onClick={() => {
                  setActiveTab("species");
                  setSearchQuery("");
                  setShowMenu(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === "species"
                    ? "bg-blue-600 text-white shadow-md"
                    : "hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                🎮 Species
              </button>
              <button
                onClick={() => {
                  setActiveTab("abilities");
                  setSearchQuery("");
                  setShowMenu(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === "abilities"
                    ? "bg-purple-600 text-white shadow-md"
                    : "hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                ⚡ Abilities
              </button>
              <button
                onClick={() => {
                  setActiveTab("moves");
                  setSearchQuery("");
                  setShowMenu(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === "moves"
                    ? "bg-orange-600 text-white shadow-md"
                    : "hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                ⚔️ Moves
              </button>
              <button
                onClick={() => {
                  setActiveTab("trainers");
                  setSearchQuery("");
                  setShowMenu(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === "trainers"
                    ? "bg-green-600 text-white shadow-md"
                    : "hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                👤 Trainers
              </button>
              <button
                onClick={() => {
                  setActiveTab("apk");
                  setSearchQuery("");
                  setShowMenu(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === "apk"
                    ? "bg-red-600 text-white shadow-md"
                    : "hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                📲 APK Instructions
              </button>
              <button
                onClick={() => {
                  setActiveTab("update");
                  setSearchQuery("");
                  setShowMenu(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === "update"
                    ? "bg-teal-600 text-white shadow-md"
                    : "hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                🔄 Update Data
              </button>
            </nav>

            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <h3 className="font-semibold mb-2 text-sm">About</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Elite Redux NextDex - Offline Version
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                A complete offline Pokédex for Elite Redux
              </p>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {activeTab === "species" && (
              <div>
                <div className="mb-4 flex items-center justify-between flex-wrap gap-3">
                  <h2 className="text-xl sm:text-2xl font-bold">Pokémon Species</h2>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="relative">
                      <button
                        onClick={() => setShowSortMenu(!showSortMenu)}
                        className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition-shadow border border-gray-200 dark:border-gray-700"
                      >
                        <ArrowUpDown className="w-4 h-4 flex-shrink-0" />
                        <span className="text-xs sm:text-sm font-medium">Sort: {sortBy.toUpperCase()}</span>
                      </button>
                      {showSortMenu && (
                        <div className="absolute right-0 mt-2 w-40 sm:w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-10">
                          <div className="p-2">
                            <button
                              onClick={() => {
                                setSortBy("id");
                                setShowSortMenu(false);
                              }}
                              className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-sm"
                            >
                              Pokédex #
                            </button>
                            <button
                              onClick={() => {
                                setSortBy("name");
                                setShowSortMenu(false);
                              }}
                              className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-sm"
                            >
                              Name
                            </button>
                            <button
                              onClick={() => {
                                setSortBy("bst");
                                setShowSortMenu(false);
                              }}
                              className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-sm"
                            >
                              Base Stat Total
                            </button>
                            <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>
                            <button
                              onClick={() => {
                                setSortBy("hp");
                                setShowSortMenu(false);
                              }}
                              className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-sm"
                            >
                              HP
                            </button>
                            <button
                              onClick={() => {
                                setSortBy("atk");
                                setShowSortMenu(false);
                              }}
                              className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-sm"
                            >
                              Attack
                            </button>
                            <button
                              onClick={() => {
                                setSortBy("def");
                                setShowSortMenu(false);
                              }}
                              className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-sm"
                            >
                              Defense
                            </button>
                            <button
                              onClick={() => {
                                setSortBy("spa");
                                setShowSortMenu(false);
                              }}
                              className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-sm"
                            >
                              Sp. Atk
                            </button>
                            <button
                              onClick={() => {
                                setSortBy("spd");
                                setShowSortMenu(false);
                              }}
                              className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-sm"
                            >
                              Sp. Def
                            </button>
                            <button
                              onClick={() => {
                                setSortBy("spe");
                                setShowSortMenu(false);
                              }}
                              className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-sm"
                            >
                              Speed
                            </button>
                          </div>
                          <div className="border-t border-gray-200 dark:border-gray-700 p-2">
                            <button
                              onClick={() => {
                                setSortOrder(sortOrder === "asc" ? "desc" : "asc");
                              }}
                              className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-sm font-medium"
                            >
                              {sortOrder === "asc" ? "↑ Ascending" : "↓ Descending"}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {filteredPokemon.length} results
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredPokemon.map((pokemon) => (
                    <PokemonCard
                      key={pokemon.id}
                      pokemon={pokemon}
                      onClick={() => setSelectedPokemon(pokemon)}
                    />
                  ))}
                </div>
                {filteredPokemon.length === 0 && (
                  <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                    No Pokémon found matching your criteria
                  </div>
                )}
              </div>
            )}

            {activeTab === "abilities" && (
              <div>
                <div className="mb-4 flex items-center justify-between flex-wrap gap-2">
                  <h2 className="text-xl sm:text-2xl font-bold">Abilities</h2>
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    {filteredAbilities.length} results
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredAbilities.map((ability) => (
                    <AbilityCard
                      key={ability.id}
                      ability={ability}
                      onClick={() => setSelectedAbility(ability)}
                    />
                  ))}
                </div>
                {filteredAbilities.length === 0 && (
                  <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                    No abilities found
                  </div>
                )}
              </div>
            )}

            {activeTab === "moves" && (
              <div>
                <div className="mb-4 flex items-center justify-between flex-wrap gap-2">
                  <h2 className="text-xl sm:text-2xl font-bold">Moves</h2>
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    {filteredMoves.length} results
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredMoves.map((move) => (
                    <MoveCard
                      key={move.id}
                      move={move}
                      onClick={() => setSelectedMove(move)}
                    />
                  ))}
                </div>
                {filteredMoves.length === 0 && (
                  <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                    No moves found
                  </div>
                )}
              </div>
            )}

            {activeTab === "trainers" && (
              <div>
                <div className="mb-4 flex items-center justify-between flex-wrap gap-2">
                  <h2 className="text-xl sm:text-2xl font-bold">Trainers</h2>
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    {filteredTrainers.length} results
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredTrainers.map((trainer) => (
                    <TrainerCard
                      key={trainer.id}
                      trainer={trainer}
                      onClick={() => setSelectedTrainer(trainer)}
                    />
                  ))}
                </div>
                {filteredTrainers.length === 0 && (
                  <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                    No trainers found
                  </div>
                )}
              </div>
            )}

            {activeTab === "apk" && (
              <div>
                <ApkInstructions />
              </div>
            )}

            {activeTab === "update" && (
              <div>
                <UpdateInstructions />
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Detail Modals */}
      {selectedPokemon && (
        <PokemonDetail
          pokemon={selectedPokemon}
          onClose={() => setSelectedPokemon(null)}
        />
      )}

      {selectedAbility && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-2xl w-full p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4 gap-3">
              <h2 className="text-xl sm:text-2xl font-bold truncate">{selectedAbility.name}</h2>
              <button
                onClick={() => setSelectedAbility(null)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors flex-shrink-0"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-gray-700 dark:text-gray-300">
                  {selectedAbility.description}
                </p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                <h3 className="font-semibold mb-2">Effect</h3>
                <p className="text-gray-700 dark:text-gray-300">
                  {selectedAbility.effect}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedMove && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-2xl w-full p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4 gap-3">
              <h2 className="text-xl sm:text-2xl font-bold truncate">{selectedMove.name}</h2>
              <button
                onClick={() => setSelectedMove(null)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors flex-shrink-0"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex gap-4">
                <span
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-white"
                  style={{ backgroundColor: TYPE_COLORS[selectedMove.type] }}
                >
                  {selectedMove.type}
                </span>
                <span className="px-4 py-2 rounded-lg text-sm font-semibold bg-gray-200 dark:bg-gray-700">
                  {selectedMove.category}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-2 sm:p-3">
                  <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">Power</div>
                  <div className="text-lg sm:text-xl font-bold">{selectedMove.power}</div>
                </div>
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-2 sm:p-3">
                  <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">Accuracy</div>
                  <div className="text-lg sm:text-xl font-bold">{selectedMove.accuracy}</div>
                </div>
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-2 sm:p-3">
                  <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">PP</div>
                  <div className="text-lg sm:text-xl font-bold">{selectedMove.pp}</div>
                </div>
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-2 sm:p-3">
                  <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">Priority</div>
                  <div className="text-lg sm:text-xl font-bold">{selectedMove.priority}</div>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-gray-700 dark:text-gray-300">
                  {selectedMove.description}
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                <h3 className="font-semibold mb-2">Target</h3>
                <p className="text-gray-700 dark:text-gray-300">{selectedMove.target}</p>
              </div>

              {selectedMove.flags.length > 0 && (
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                  <h3 className="font-semibold mb-2">Flags</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedMove.flags.map((flag) => (
                      <span
                        key={flag}
                        className="bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded-full text-sm"
                      >
                        {flag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {selectedTrainer && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-3xl w-full p-4 sm:p-6 my-8">
            <div className="flex items-center justify-between mb-4 gap-3">
              <div className="min-w-0">
                <h2 className="text-xl sm:text-2xl font-bold truncate">{selectedTrainer.name}</h2>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 truncate">{selectedTrainer.class}</p>
              </div>
              <button
                onClick={() => setSelectedTrainer(null)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors flex-shrink-0"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex gap-2 mb-4">
              <span className="bg-blue-100 dark:bg-blue-900 px-3 py-1 rounded-full text-sm">
                📍 {selectedTrainer.location}
              </span>
              {selectedTrainer.isDouble && (
                <span className="bg-purple-100 dark:bg-purple-900 px-3 py-1 rounded-full text-sm">
                  Double Battle
                </span>
              )}
              <span
                className={`${
                  selectedTrainer.difficulty === "Normal"
                    ? "bg-green-500"
                    : selectedTrainer.difficulty === "Elite"
                    ? "bg-orange-500"
                    : "bg-red-500"
                } text-white px-3 py-1 rounded-full text-sm font-semibold`}
              >
                {selectedTrainer.difficulty}
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-base sm:text-lg">Team</h3>
              {selectedTrainer.team.map((pokemon, index) => (
                <div
                  key={index}
                  className="bg-gray-50 dark:bg-gray-900 rounded-lg p-3 sm:p-4"
                >
                  <div className="flex items-center justify-between mb-2 gap-2">
                    <h4 className="font-bold text-base sm:text-lg truncate">{pokemon.pokemon}</h4>
                    <span className="bg-blue-500 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-bold flex-shrink-0">
                      Lv. {pokemon.level}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm flex items-center gap-2">
                      <span className="text-gray-600 dark:text-gray-400">Ability:</span>
                      <AbilityTooltip abilityName={pokemon.ability}>
                        <span className="font-semibold cursor-help hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                          {pokemon.ability}
                        </span>
                      </AbilityTooltip>
                    </div>
                    {pokemon.item && (
                      <div className="text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Item:</span>{" "}
                        <span className="font-semibold">{pokemon.item}</span>
                      </div>
                    )}
                    <div>
                      <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        Moves:
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {pokemon.moves.map((move) => (
                          <MoveTooltip key={move} moveName={move}>
                            <span className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded text-xs cursor-help hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors">
                              {move}
                            </span>
                          </MoveTooltip>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}