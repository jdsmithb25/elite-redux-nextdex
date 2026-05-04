// Mock data para ER Next Dex - Elite Redux Pokédex
// NOTA: Estos son datos de ejemplo basados en Elite Redux
// Para importar los datos REALES completos, consulta ELITE_REDUX_DATA_GUIDE.md

export interface Pokemon {
  id: number;
  name: string;
  types: string[];
  abilities: string[];
  innates: string[];
  baseStats: {
    hp: number;
    atk: number;
    def: number;
    spa: number;
    spd: number;
    spe: number;
  };
  sprite: string;
  description: string;
  height: string;
  weight: string;
  color: string;
  evolutions?: { name: string; method: string }[];
  locations?: string[];
  moves: {
    levelUp: { level: number; move: string }[];
    tm: string[];
    tutor: string[];
    egg: string[];
  };
}

export interface Ability {
  id: number;
  name: string;
  description: string;
  effect: string;
}

export interface Move {
  id: number;
  name: string;
  type: string;
  category: string;
  power: number | string;
  accuracy: number | string;
  pp: number;
  priority: number;
  effectChance: number;
  description: string;
  target: string;
  flags: string[];
}

export interface Trainer {
  id: number;
  name: string;
  class: string;
  location: string;
  isDouble: boolean;
  difficulty: 'Normal' | 'Elite' | 'Hell';
  team: {
    pokemon: string;
    level: number;
    ability: string;
    item?: string;
    moves: string[];
  }[];
}

export const POKEMON_DATA: Pokemon[] = [
  {
    id: 1,
    name: "Bulbasaur",
    types: ["Grass", "Poison"],
    // DATOS REALES DE ELITE REDUX
    abilities: ["Chloroplast", "Pastel Veil", "Chlorophyll"],
    innates: ["Overgrow", "Thick Fat", "Poison Absorb"],
    baseStats: { hp: 45, atk: 49, def: 49, spa: 65, spd: 65, spe: 45 },
    sprite: "001",
    description: "A strange seed was planted on its back at birth. The plant sprouts and grows with this Pokémon.",
    height: "0.7 m",
    weight: "6.9 kg",
    color: "Green",
    evolutions: [
      { name: "Ivysaur", method: "Level 16" },
      { name: "Venusaur", method: "Level 32" }
    ],
    locations: ["Starter Pokémon", "Route 101"],
    moves: {
      levelUp: [
        { level: 1, move: "Tackle" },
        { level: 1, move: "Growl" },
        { level: 7, move: "Leech Seed" },
        { level: 9, move: "Vine Whip" },
        { level: 13, move: "Poison Powder" },
        { level: 15, move: "Sleep Powder" }
      ],
      tm: ["Toxic", "Venoshock", "Hidden Power", "Sunny Day", "Protect"],
      tutor: ["Seed Bomb", "Synthesis", "Worry Seed"],
      egg: ["Skull Bash", "Power Whip", "Leaf Storm"]
    }
  },
  {
    id: 2,
    name: "Ivysaur",
    types: ["Grass", "Poison"],
    // DATOS DE ELITE REDUX (hereda habilidades de Bulbasaur)
    abilities: ["Chloroplast", "Pastel Veil", "Chlorophyll"],
    innates: ["Overgrow", "Thick Fat", "Poison Absorb"],
    baseStats: { hp: 60, atk: 62, def: 63, spa: 80, spd: 80, spe: 60 },
    sprite: "002",
    description: "When the bulb on its back grows large, it appears to lose the ability to stand on its hind legs.",
    height: "1.0 m",
    weight: "13.0 kg",
    color: "Green",
    evolutions: [{ name: "Venusaur", method: "Level 32" }],
    locations: ["Evolve Bulbasaur"],
    moves: {
      levelUp: [
        { level: 1, move: "Tackle" },
        { level: 1, move: "Growl" },
        { level: 7, move: "Leech Seed" },
        { level: 9, move: "Vine Whip" },
        { level: 13, move: "Poison Powder" },
        { level: 15, move: "Sleep Powder" },
        { level: 20, move: "Razor Leaf" }
      ],
      tm: ["Toxic", "Venoshock", "Hidden Power", "Sunny Day", "Protect", "Solar Beam"],
      tutor: ["Seed Bomb", "Synthesis", "Worry Seed"],
      egg: []
    }
  },
  {
    id: 3,
    name: "Venusaur",
    types: ["Grass", "Poison"],
    // DATOS DE ELITE REDUX (hereda habilidades de línea evolutiva)
    abilities: ["Chloroplast", "Pastel Veil", "Chlorophyll"],
    innates: ["Overgrow", "Thick Fat", "Poison Absorb"],
    baseStats: { hp: 80, atk: 82, def: 83, spa: 100, spd: 100, spe: 80 },
    sprite: "003",
    description: "The plant blooms when it is absorbing solar energy. It stays on the move to seek sunlight.",
    height: "2.0 m",
    weight: "100.0 kg",
    color: "Green",
    evolutions: [],
    locations: ["Evolve Ivysaur"],
    moves: {
      levelUp: [
        { level: 1, move: "Tackle" },
        { level: 1, move: "Vine Whip" },
        { level: 1, move: "Petal Blizzard" },
        { level: 15, move: "Sleep Powder" },
        { level: 32, move: "Petal Dance" }
      ],
      tm: ["Toxic", "Venoshock", "Hidden Power", "Sunny Day", "Protect", "Solar Beam", "Earthquake"],
      tutor: ["Seed Bomb", "Synthesis", "Worry Seed", "Frenzy Plant"],
      egg: []
    }
  },
  {
    id: 4,
    name: "Charmander",
    types: ["Fire"],
    // Elite Redux - Potenciado con múltiples innates
    abilities: ["Blaze", "Solar Power", "Drought"],
    innates: ["Tough Claws", "Competitive", "Sheer Force"],
    baseStats: { hp: 39, atk: 52, def: 43, spa: 60, spd: 50, spe: 65 },
    sprite: "004",
    description: "Obviously prefers hot places. When it rains, steam is said to spout from the tip of its tail.",
    height: "0.6 m",
    weight: "8.5 kg",
    color: "Red",
    evolutions: [
      { name: "Charmeleon", method: "Level 16" },
      { name: "Charizard", method: "Level 36" }
    ],
    locations: ["Starter Pokémon", "Fiery Path"],
    moves: {
      levelUp: [
        { level: 1, move: "Scratch" },
        { level: 1, move: "Growl" },
        { level: 7, move: "Ember" },
        { level: 10, move: "Smokescreen" },
        { level: 16, move: "Dragon Rage" }
      ],
      tm: ["Flamethrower", "Fire Blast", "Protect", "Solar Beam"],
      tutor: ["Heat Wave", "Fire Punch", "Dragon Pulse"],
      egg: ["Dragon Dance", "Flare Blitz", "Ancient Power"]
    }
  },
  {
    id: 5,
    name: "Charmeleon",
    types: ["Fire"],
    // Elite Redux - Hereda habilidades de Charmander
    abilities: ["Blaze", "Solar Power", "Drought"],
    innates: ["Tough Claws", "Competitive", "Sheer Force"],
    baseStats: { hp: 58, atk: 64, def: 58, spa: 80, spd: 65, spe: 80 },
    sprite: "005",
    description: "When it swings its burning tail, it elevates the temperature to unbearably high levels.",
    height: "1.1 m",
    weight: "19.0 kg",
    color: "Red",
    evolutions: [{ name: "Charizard", method: "Level 36" }],
    locations: ["Evolve Charmander"],
    moves: {
      levelUp: [
        { level: 1, move: "Scratch" },
        { level: 7, move: "Ember" },
        { level: 16, move: "Dragon Rage" },
        { level: 21, move: "Slash" },
        { level: 28, move: "Flamethrower" }
      ],
      tm: ["Flamethrower", "Fire Blast", "Protect", "Solar Beam", "Dragon Claw"],
      tutor: ["Heat Wave", "Fire Punch", "Dragon Pulse"],
      egg: []
    }
  },
  {
    id: 6,
    name: "Charizard",
    types: ["Fire", "Flying"],
    // Elite Redux - Hereda y potencia habilidades
    abilities: ["Blaze", "Solar Power", "Drought"],
    innates: ["Tough Claws", "Competitive", "Sheer Force"],
    baseStats: { hp: 78, atk: 84, def: 78, spa: 109, spd: 85, spe: 100 },
    sprite: "006",
    description: "Spits fire that is hot enough to melt boulders. Known to cause forest fires unintentionally.",
    height: "1.7 m",
    weight: "90.5 kg",
    color: "Red",
    evolutions: [],
    locations: ["Evolve Charmeleon"],
    moves: {
      levelUp: [
        { level: 1, move: "Flare Blitz" },
        { level: 1, move: "Air Slash" },
        { level: 28, move: "Flamethrower" },
        { level: 36, move: "Fire Spin" },
        { level: 44, move: "Heat Wave" }
      ],
      tm: ["Flamethrower", "Fire Blast", "Protect", "Solar Beam", "Dragon Claw", "Fly", "Earthquake"],
      tutor: ["Heat Wave", "Fire Punch", "Dragon Pulse", "Blast Burn"],
      egg: []
    }
  },
  {
    id: 7,
    name: "Squirtle",
    types: ["Water"],
    // Elite Redux - Enfoque defensivo con múltiples innates
    abilities: ["Torrent", "Rain Dish", "Swift Swim"],
    innates: ["Shell Armor", "Mega Launcher", "Water Absorb"],
    baseStats: { hp: 44, atk: 48, def: 65, spa: 50, spd: 64, spe: 43 },
    sprite: "007",
    description: "After birth, its back swells and hardens into a shell. Powerfully sprays foam from its mouth.",
    height: "0.5 m",
    weight: "9.0 kg",
    color: "Blue",
    evolutions: [
      { name: "Wartortle", method: "Level 16" },
      { name: "Blastoise", method: "Level 36" }
    ],
    locations: ["Starter Pokémon", "Route 103"],
    moves: {
      levelUp: [
        { level: 1, move: "Tackle" },
        { level: 1, move: "Tail Whip" },
        { level: 7, move: "Water Gun" },
        { level: 10, move: "Withdraw" },
        { level: 13, move: "Bite" }
      ],
      tm: ["Surf", "Ice Beam", "Protect", "Rain Dance"],
      tutor: ["Aqua Tail", "Water Pulse", "Iron Defense"],
      egg: ["Aqua Jet", "Dragon Pulse", "Aura Sphere"]
    }
  },
  {
    id: 8,
    name: "Wartortle",
    types: ["Water"],
    abilities: ["Torrent", "Rain Dish"],
    innates: ["Shell Armor"],
    baseStats: { hp: 59, atk: 63, def: 80, spa: 65, spd: 80, spe: 58 },
    sprite: "008",
    description: "Often hides in water to stalk unwary prey. For swimming fast, it moves its ears to maintain balance.",
    height: "1.0 m",
    weight: "22.5 kg",
    color: "Blue",
    evolutions: [{ name: "Blastoise", method: "Level 36" }],
    locations: ["Evolve Squirtle"],
    moves: {
      levelUp: [
        { level: 1, move: "Tackle" },
        { level: 7, move: "Water Gun" },
        { level: 13, move: "Bite" },
        { level: 20, move: "Rapid Spin" },
        { level: 28, move: "Aqua Tail" }
      ],
      tm: ["Surf", "Ice Beam", "Protect", "Rain Dance", "Waterfall"],
      tutor: ["Aqua Tail", "Water Pulse", "Iron Defense"],
      egg: []
    }
  },
  {
    id: 9,
    name: "Blastoise",
    types: ["Water"],
    abilities: ["Torrent", "Rain Dish"],
    innates: ["Shell Armor"],
    baseStats: { hp: 79, atk: 83, def: 100, spa: 85, spd: 105, spe: 78 },
    sprite: "009",
    description: "A brutal Pokémon with pressurized water jets on its shell. They are used for high-speed tackles.",
    height: "1.6 m",
    weight: "85.5 kg",
    color: "Blue",
    evolutions: [],
    locations: ["Evolve Wartortle"],
    moves: {
      levelUp: [
        { level: 1, move: "Flash Cannon" },
        { level: 1, move: "Hydro Pump" },
        { level: 28, move: "Aqua Tail" },
        { level: 36, move: "Skull Bash" },
        { level: 42, move: "Iron Defense" }
      ],
      tm: ["Surf", "Ice Beam", "Protect", "Rain Dance", "Waterfall", "Earthquake", "Focus Blast"],
      tutor: ["Aqua Tail", "Water Pulse", "Iron Defense", "Hydro Cannon"],
      egg: []
    }
  },
  {
    id: 10,
    name: "Caterpie",
    types: ["Bug"],
    abilities: ["Shield Dust", "Run Away"],
    innates: [],
    baseStats: { hp: 45, atk: 30, def: 35, spa: 20, spd: 20, spe: 45 },
    sprite: "010",
    description: "Its short feet are tipped with suction pads that enable it to tirelessly climb slopes and walls.",
    height: "0.3 m",
    weight: "2.9 kg",
    color: "Green",
    evolutions: [
      { name: "Metapod", method: "Level 7" },
      { name: "Butterfree", method: "Level 10" }
    ],
    locations: ["Viridian Forest", "Route 2"],
    moves: {
      levelUp: [
        { level: 1, move: "Tackle" },
        { level: 1, move: "String Shot" }
      ],
      tm: [],
      tutor: [],
      egg: []
    }
  },
  {
    id: 25,
    name: "Pikachu",
    types: ["Electric"],
    abilities: ["Static", "Lightning Rod"],
    innates: ["Volt Absorb"],
    baseStats: { hp: 35, atk: 55, def: 40, spa: 50, spd: 50, spe: 90 },
    sprite: "025",
    description: "When several of these Pokémon gather, their electricity could build and cause lightning storms.",
    height: "0.4 m",
    weight: "6.0 kg",
    color: "Yellow",
    evolutions: [
      { name: "Raichu", method: "Thunder Stone" }
    ],
    locations: ["Route 102", "Safari Zone"],
    moves: {
      levelUp: [
        { level: 1, move: "Thunder Shock" },
        { level: 1, move: "Growl" },
        { level: 6, move: "Tail Whip" },
        { level: 8, move: "Thunder Wave" },
        { level: 11, move: "Quick Attack" }
      ],
      tm: ["Thunderbolt", "Thunder", "Volt Switch", "Wild Charge"],
      tutor: ["Iron Tail", "Signal Beam", "Electroweb"],
      egg: ["Volt Tackle", "Wish", "Fake Out"]
    }
  },
  {
    id: 26,
    name: "Raichu",
    types: ["Electric"],
    abilities: ["Static", "Lightning Rod"],
    innates: ["Volt Absorb"],
    baseStats: { hp: 60, atk: 90, def: 55, spa: 90, spd: 80, spe: 110 },
    sprite: "026",
    description: "Its long tail serves as a ground to protect itself from its own high-voltage power.",
    height: "0.8 m",
    weight: "30.0 kg",
    color: "Yellow",
    evolutions: [],
    locations: ["Evolve Pikachu"],
    moves: {
      levelUp: [
        { level: 1, move: "Thunder Shock" },
        { level: 1, move: "Thunder Punch" },
        { level: 1, move: "Thunderbolt" }
      ],
      tm: ["Thunderbolt", "Thunder", "Volt Switch", "Wild Charge", "Focus Blast", "Grass Knot"],
      tutor: ["Iron Tail", "Signal Beam", "Electroweb"],
      egg: []
    }
  },
  {
    id: 94,
    name: "Gengar",
    types: ["Ghost", "Poison"],
    abilities: ["Cursed Body", "Levitate"],
    innates: [],
    baseStats: { hp: 60, atk: 65, def: 60, spa: 130, spd: 75, spe: 110 },
    sprite: "094",
    description: "Under a full moon, this Pokémon likes to mimic the shadows of people and laugh at their fright.",
    height: "1.5 m",
    weight: "40.5 kg",
    color: "Purple",
    evolutions: [],
    locations: ["Evolve Haunter via Trade"],
    moves: {
      levelUp: [
        { level: 1, move: "Shadow Ball" },
        { level: 1, move: "Lick" },
        { level: 1, move: "Hypnosis" },
        { level: 1, move: "Night Shade" }
      ],
      tm: ["Shadow Ball", "Sludge Bomb", "Thunderbolt", "Dark Pulse", "Dazzling Gleam", "Focus Blast"],
      tutor: ["Icy Wind", "Trick", "Spite"],
      egg: []
    }
  },
  {
    id: 130,
    name: "Gyarados",
    types: ["Water", "Flying"],
    abilities: ["Intimidate", "Moxie"],
    innates: [],
    baseStats: { hp: 95, atk: 125, def: 79, spa: 60, spd: 100, spe: 81 },
    sprite: "130",
    description: "Rarely seen in the wild. Huge and vicious, it is capable of destroying entire cities in a rage.",
    height: "6.5 m",
    weight: "235.0 kg",
    color: "Blue",
    evolutions: [],
    locations: ["Evolve Magikarp"],
    moves: {
      levelUp: [
        { level: 1, move: "Waterfall" },
        { level: 1, move: "Bite" },
        { level: 21, move: "Ice Fang" },
        { level: 26, move: "Aqua Tail" },
        { level: 32, move: "Dragon Dance" }
      ],
      tm: ["Waterfall", "Ice Beam", "Earthquake", "Stone Edge", "Crunch", "Dragon Dance"],
      tutor: ["Bounce", "Dragon Pulse", "Iron Head"],
      egg: []
    }
  },
  {
    id: 131,
    name: "Lapras",
    types: ["Water", "Ice"],
    abilities: ["Water Absorb", "Shell Armor"],
    innates: ["Hydration"],
    baseStats: { hp: 130, atk: 85, def: 80, spa: 85, spd: 95, spe: 60 },
    sprite: "131",
    description: "A Pokémon that has been overhunted almost to extinction. It can ferry people across the water.",
    height: "2.5 m",
    weight: "220.0 kg",
    color: "Blue",
    evolutions: [],
    locations: ["Union Cave", "Seafoam Islands"],
    moves: {
      levelUp: [
        { level: 1, move: "Water Gun" },
        { level: 1, move: "Growl" },
        { level: 7, move: "Sing" },
        { level: 14, move: "Ice Shard" },
        { level: 21, move: "Body Slam" }
      ],
      tm: ["Surf", "Ice Beam", "Thunderbolt", "Psychic", "Rain Dance"],
      tutor: ["Dragon Pulse", "Iron Tail", "Icy Wind"],
      egg: ["Ancient Power", "Freeze-Dry", "Horn Drill"]
    }
  },
  {
    id: 133,
    name: "Eevee",
    types: ["Normal"],
    abilities: ["Run Away", "Adaptability"],
    innates: ["Anticipation"],
    baseStats: { hp: 55, atk: 55, def: 50, spa: 45, spd: 65, spe: 55 },
    sprite: "133",
    description: "Its genetic code is irregular. It may mutate if it is exposed to radiation from element stones.",
    height: "0.3 m",
    weight: "6.5 kg",
    color: "Brown",
    evolutions: [
      { name: "Vaporeon", method: "Water Stone" },
      { name: "Jolteon", method: "Thunder Stone" },
      { name: "Flareon", method: "Fire Stone" },
      { name: "Espeon", method: "Friendship (Day)" },
      { name: "Umbreon", method: "Friendship (Night)" },
      { name: "Leafeon", method: "Leaf Stone" },
      { name: "Glaceon", method: "Ice Stone" },
      { name: "Sylveon", method: "Friendship + Fairy Move" }
    ],
    locations: ["Celadon City", "Route 116"],
    moves: {
      levelUp: [
        { level: 1, move: "Tackle" },
        { level: 1, move: "Tail Whip" },
        { level: 9, move: "Quick Attack" },
        { level: 17, move: "Bite" },
        { level: 25, move: "Swift" }
      ],
      tm: ["Shadow Ball", "Dig", "Return", "Double Team"],
      tutor: ["Hyper Voice", "Last Resort", "Iron Tail"],
      egg: ["Wish", "Yawn", "Curse"]
    }
  },
  {
    id: 134,
    name: "Vaporeon",
    types: ["Water"],
    abilities: ["Water Absorb", "Hydration"],
    innates: [],
    baseStats: { hp: 130, atk: 65, def: 60, spa: 110, spd: 95, spe: 65 },
    sprite: "134",
    description: "Lives close to water. Its long tail is ridged with a fin which is often mistaken for a mermaid's.",
    height: "1.0 m",
    weight: "29.0 kg",
    color: "Blue",
    evolutions: [],
    locations: ["Evolve Eevee"],
    moves: {
      levelUp: [
        { level: 1, move: "Water Gun" },
        { level: 9, move: "Quick Attack" },
        { level: 17, move: "Water Pulse" },
        { level: 25, move: "Aurora Beam" },
        { level: 33, move: "Aqua Ring" }
      ],
      tm: ["Surf", "Ice Beam", "Shadow Ball", "Rain Dance", "Scald"],
      tutor: ["Hyper Voice", "Last Resort", "Iron Tail"],
      egg: []
    }
  },
  {
    id: 135,
    name: "Jolteon",
    types: ["Electric"],
    abilities: ["Volt Absorb", "Quick Feet"],
    innates: [],
    baseStats: { hp: 65, atk: 65, def: 60, spa: 110, spd: 95, spe: 130 },
    sprite: "135",
    description: "It accumulates negative ions in the atmosphere to blast out 10000-volt lightning bolts.",
    height: "0.8 m",
    weight: "24.5 kg",
    color: "Yellow",
    evolutions: [],
    locations: ["Evolve Eevee"],
    moves: {
      levelUp: [
        { level: 1, move: "Thunder Shock" },
        { level: 9, move: "Quick Attack" },
        { level: 17, move: "Thunder Fang" },
        { level: 25, move: "Pin Missile" },
        { level: 33, move: "Discharge" }
      ],
      tm: ["Thunderbolt", "Thunder", "Shadow Ball", "Volt Switch"],
      tutor: ["Hyper Voice", "Last Resort", "Signal Beam"],
      egg: []
    }
  },
  {
    id: 136,
    name: "Flareon",
    types: ["Fire"],
    abilities: ["Flash Fire", "Guts"],
    innates: [],
    baseStats: { hp: 65, atk: 130, def: 60, spa: 95, spd: 110, spe: 65 },
    sprite: "136",
    description: "When storing thermal energy in its body, its temperature could soar to over 1600 degrees.",
    height: "0.9 m",
    weight: "25.0 kg",
    color: "Red",
    evolutions: [],
    locations: ["Evolve Eevee"],
    moves: {
      levelUp: [
        { level: 1, move: "Ember" },
        { level: 9, move: "Quick Attack" },
        { level: 17, move: "Fire Fang" },
        { level: 25, move: "Fire Spin" },
        { level: 33, move: "Lava Plume" }
      ],
      tm: ["Flamethrower", "Fire Blast", "Shadow Ball", "Superpower"],
      tutor: ["Hyper Voice", "Last Resort", "Heat Wave"],
      egg: []
    }
  },
  {
    id: 143,
    name: "Snorlax",
    types: ["Normal"],
    abilities: ["Immunity", "Thick Fat"],
    innates: ["Gluttony"],
    baseStats: { hp: 160, atk: 110, def: 65, spa: 65, spd: 110, spe: 30 },
    sprite: "143",
    description: "Very lazy. Just eats and sleeps. As its rotund bulk builds, it becomes steadily more slothful.",
    height: "2.1 m",
    weight: "460.0 kg",
    color: "Black",
    evolutions: [],
    locations: ["Route 12", "Route 16"],
    moves: {
      levelUp: [
        { level: 1, move: "Tackle" },
        { level: 4, move: "Defense Curl" },
        { level: 9, move: "Amnesia" },
        { level: 12, move: "Lick" },
        { level: 17, move: "Chip Away" }
      ],
      tm: ["Body Slam", "Earthquake", "Shadow Ball", "Fire Blast", "Thunderbolt", "Ice Beam"],
      tutor: ["Hyper Voice", "Zen Headbutt", "Seed Bomb"],
      egg: ["Curse", "Double-Edge", "Fissure"]
    }
  },
  {
    id: 150,
    name: "Mewtwo",
    types: ["Psychic"],
    abilities: ["Pressure", "Unnerve"],
    innates: ["Insomnia"],
    baseStats: { hp: 106, atk: 110, def: 90, spa: 154, spd: 90, spe: 130 },
    sprite: "150",
    description: "It was created by a scientist after years of horrific gene splicing and DNA engineering experiments.",
    height: "2.0 m",
    weight: "122.0 kg",
    color: "Purple",
    evolutions: [],
    locations: ["Cerulean Cave"],
    moves: {
      levelUp: [
        { level: 1, move: "Confusion" },
        { level: 1, move: "Disable" },
        { level: 8, move: "Swift" },
        { level: 15, move: "Psych Up" },
        { level: 22, move: "Psycho Cut" }
      ],
      tm: ["Psychic", "Aura Sphere", "Shadow Ball", "Ice Beam"],
      tutor: ["Drain Punch", "Thunder Punch", "Ice Punch"],
      egg: []
    }
  },
  {
    id: 249,
    name: "Lugia",
    types: ["Psychic", "Flying"],
    abilities: ["Pressure", "Multiscale"],
    innates: [],
    baseStats: { hp: 106, atk: 90, def: 130, spa: 90, spd: 154, spe: 110 },
    sprite: "249",
    description: "It is said to be the guardian of the seas. It is rumored to have been seen on the night of a storm.",
    height: "5.2 m",
    weight: "216.0 kg",
    color: "White",
    evolutions: [],
    locations: ["Whirl Islands"],
    moves: {
      levelUp: [
        { level: 1, move: "Aeroblast" },
        { level: 1, move: "Whirlwind" },
        { level: 9, move: "Gust" },
        { level: 15, move: "Dragon Rush" },
        { level: 23, move: "Extrasensory" }
      ],
      tm: ["Psychic", "Ice Beam", "Thunderbolt", "Earthquake", "Shadow Ball", "Calm Mind"],
      tutor: ["Defog", "Tailwind", "Sky Attack"],
      egg: []
    }
  },
  {
    id: 257,
    name: "Blaziken",
    types: ["Fire", "Fighting"],
    abilities: ["Blaze", "Speed Boost"],
    innates: [],
    baseStats: { hp: 80, atk: 120, def: 70, spa: 110, spd: 70, spe: 80 },
    sprite: "257",
    description: "In battle, Blaziken blows out intense flames from its wrists and attacks foes courageously.",
    height: "1.9 m",
    weight: "52.0 kg",
    color: "Red",
    evolutions: [],
    locations: ["Evolve Combusken"],
    moves: {
      levelUp: [
        { level: 1, move: "Fire Punch" },
        { level: 1, move: "High Jump Kick" },
        { level: 1, move: "Blaze Kick" },
        { level: 36, move: "Brave Bird" }
      ],
      tm: ["Flamethrower", "Focus Blast", "Stone Edge", "Earthquake", "Protect"],
      tutor: ["Low Kick", "Superpower", "Thunder Punch"],
      egg: []
    }
  },
  {
    id: 282,
    name: "Gardevoir",
    types: ["Psychic", "Fairy"],
    abilities: ["Synchronize", "Trace"],
    innates: ["Telepathy"],
    baseStats: { hp: 68, atk: 65, def: 65, spa: 125, spd: 115, spe: 80 },
    sprite: "282",
    description: "It has the power to predict the future. Its power peaks when it is protecting its Trainer.",
    height: "1.6 m",
    weight: "48.4 kg",
    color: "White",
    evolutions: [],
    locations: ["Evolve Kirlia"],
    moves: {
      levelUp: [
        { level: 1, move: "Moonblast" },
        { level: 1, move: "Psychic" },
        { level: 1, move: "Hypnosis" },
        { level: 30, move: "Calm Mind" }
      ],
      tm: ["Psychic", "Moonblast", "Shadow Ball", "Thunderbolt", "Focus Blast", "Energy Ball"],
      tutor: ["Hyper Voice", "Healing Wish", "Signal Beam"],
      egg: []
    }
  },
  {
    id: 384,
    name: "Rayquaza",
    types: ["Dragon", "Flying"],
    abilities: ["Air Lock"],
    innates: [],
    baseStats: { hp: 105, atk: 150, def: 90, spa: 150, spd: 90, spe: 95 },
    sprite: "384",
    description: "A Pokémon that flies endlessly in the ozone layer. It is said it would descend to the ground if Kyogre and Groudon were to fight.",
    height: "7.0 m",
    weight: "206.5 kg",
    color: "Green",
    evolutions: [],
    locations: ["Sky Pillar"],
    moves: {
      levelUp: [
        { level: 1, move: "Dragon Ascent" },
        { level: 1, move: "Twister" },
        { level: 15, move: "Dragon Pulse" },
        { level: 30, move: "Air Slash" },
        { level: 45, move: "Outrage" }
      ],
      tm: ["Earthquake", "Dragon Claw", "Fly", "Hyper Beam", "Ice Beam", "Thunderbolt"],
      tutor: ["Dragon Pulse", "Draco Meteor", "Extreme Speed"],
      egg: []
    }
  },
  {
    id: 445,
    name: "Garchomp",
    types: ["Dragon", "Ground"],
    abilities: ["Sand Veil", "Rough Skin"],
    innates: [],
    baseStats: { hp: 108, atk: 130, def: 95, spa: 80, spd: 85, spe: 102 },
    sprite: "445",
    description: "When it folds up its body and extends its wings, it looks like a jet plane. It flies at sonic speed.",
    height: "1.9 m",
    weight: "95.0 kg",
    color: "Blue",
    evolutions: [],
    locations: ["Evolve Gabite"],
    moves: {
      levelUp: [
        { level: 1, move: "Dragon Claw" },
        { level: 1, move: "Earthquake" },
        { level: 48, move: "Dragon Rush" },
        { level: 55, move: "Outrage" }
      ],
      tm: ["Earthquake", "Dragon Claw", "Stone Edge", "Fire Fang", "Poison Jab", "Crunch"],
      tutor: ["Iron Head", "Draco Meteor", "Stealth Rock"],
      egg: []
    }
  },
  {
    id: 448,
    name: "Lucario",
    types: ["Fighting", "Steel"],
    abilities: ["Steadfast", "Inner Focus"],
    innates: ["Justified"],
    baseStats: { hp: 70, atk: 110, def: 70, spa: 115, spd: 70, spe: 90 },
    sprite: "448",
    description: "It's said that no foe can remain invisible to Lucario, since it can detect auras—even those of foes it could not otherwise see.",
    height: "1.2 m",
    weight: "54.0 kg",
    color: "Blue",
    evolutions: [],
    locations: ["Evolve Riolu via Friendship (Day)"],
    moves: {
      levelUp: [
        { level: 1, move: "Aura Sphere" },
        { level: 1, move: "Metal Claw" },
        { level: 29, move: "Bone Rush" },
        { level: 42, move: "Close Combat" }
      ],
      tm: ["Focus Blast", "Flash Cannon", "Shadow Ball", "Earthquake", "Stone Edge"],
      tutor: ["Bullet Punch", "Drain Punch", "Vacuum Wave"],
      egg: []
    }
  },
  {
    id: 658,
    name: "Greninja",
    types: ["Water", "Dark"],
    abilities: ["Torrent", "Protean"],
    innates: [],
    baseStats: { hp: 72, atk: 95, def: 67, spa: 103, spd: 71, spe: 122 },
    sprite: "658",
    description: "It creates throwing stars out of compressed water. When it spins them and throws them at high speed, these stars can split metal in two.",
    height: "1.5 m",
    weight: "40.0 kg",
    color: "Blue",
    evolutions: [],
    locations: ["Evolve Frogadier"],
    moves: {
      levelUp: [
        { level: 1, move: "Water Shuriken" },
        { level: 1, move: "Night Slash" },
        { level: 36, move: "Hydro Pump" },
        { level: 52, move: "Mat Block" }
      ],
      tm: ["Surf", "Ice Beam", "Dark Pulse", "U-turn", "Scald", "Shadow Ball"],
      tutor: ["Gunk Shot", "Icy Wind", "Low Kick"],
      egg: []
    }
  },
  {
    id: 700,
    name: "Sylveon",
    types: ["Fairy"],
    abilities: ["Cute Charm", "Pixilate"],
    innates: [],
    baseStats: { hp: 95, atk: 65, def: 65, spa: 110, spd: 130, spe: 60 },
    sprite: "700",
    description: "It sends a soothing aura from its ribbonlike feelers to calm fights.",
    height: "1.0 m",
    weight: "23.5 kg",
    color: "Pink",
    evolutions: [],
    locations: ["Evolve Eevee"],
    moves: {
      levelUp: [
        { level: 1, move: "Moonblast" },
        { level: 9, move: "Quick Attack" },
        { level: 17, move: "Draining Kiss" },
        { level: 25, move: "Skill Swap" },
        { level: 33, move: "Misty Terrain" }
      ],
      tm: ["Moonblast", "Psychic", "Shadow Ball", "Dazzling Gleam", "Calm Mind"],
      tutor: ["Hyper Voice", "Last Resort", "Heal Bell"],
      egg: []
    }
  }
];

export const ABILITIES_DATA: Ability[] = [
  // === HABILIDADES EXCLUSIVAS DE ELITE REDUX ===
  {
    id: 301,
    name: "Chloroplast",
    description: "[Elite Redux] Special Grass-type ability unique to this hack.",
    effect: "Boosts Grass-type moves and provides immunity to Leech Seed. May have additional effects in Elite Redux."
  },
  {
    id: 1,
    name: "Overgrow",
    description: "Powers up Grass-type moves when the Pokémon's HP is low.",
    effect: "When HP is below 1/3rd its maximum, power of Grass-type moves is increased by 50%."
  },
  {
    id: 2,
    name: "Chlorophyll",
    description: "Boosts the Pokémon's Speed stat in sunshine.",
    effect: "Speed is doubled during harsh sunlight."
  },
  {
    id: 3,
    name: "Blaze",
    description: "Powers up Fire-type moves when the Pokémon's HP is low.",
    effect: "When HP is below 1/3rd its maximum, power of Fire-type moves is increased by 50%."
  },
  {
    id: 4,
    name: "Solar Power",
    description: "Boosts the Sp. Atk stat in sunny weather, but HP decreases every turn.",
    effect: "During harsh sunlight, Special Attack is increased by 50% but loses 1/8 of max HP each turn."
  },
  {
    id: 5,
    name: "Torrent",
    description: "Powers up Water-type moves when the Pokémon's HP is low.",
    effect: "When HP is below 1/3rd its maximum, power of Water-type moves is increased by 50%."
  },
  {
    id: 6,
    name: "Rain Dish",
    description: "The Pokémon gradually regains HP in rain.",
    effect: "Restores 1/16 of max HP each turn during rain."
  },
  {
    id: 7,
    name: "Static",
    description: "The Pokémon may paralyze attackers that make direct contact.",
    effect: "30% chance to paralyze the attacker when hit by a contact move."
  },
  {
    id: 8,
    name: "Lightning Rod",
    description: "Draws in all Electric-type moves to boost its Sp. Atk stat.",
    effect: "Draws in all Electric-type moves. Instead of being hit, boosts Special Attack by 1 stage and negates the move."
  },
  {
    id: 9,
    name: "Adaptability",
    description: "Powers up moves of the same type as the Pokémon.",
    effect: "STAB (Same Type Attack Bonus) is increased from 1.5× to 2×."
  },
  {
    id: 10,
    name: "Pressure",
    description: "Puts other Pokémon under pressure, causing them to expend more PP.",
    effect: "When this Pokémon is hit by a move, the opponent's PP lowers by 2 rather than 1."
  },
  {
    id: 11,
    name: "Thick Fat",
    description: "The Pokémon is protected by a layer of thick fat, which halves the damage taken from Fire- and Ice-type moves.",
    effect: "Halves damage from Fire-type and Ice-type moves."
  },
  {
    id: 302,
    name: "Pastel Veil",
    description: "Protects the Pokémon and its allies from being poisoned.",
    effect: "This Pokémon and its allies cannot be poisoned. Upon entering battle, cures Poison status of allies."
  },
  {
    id: 303,
    name: "Poison Absorb",
    description: "Restores HP if hit by a Poison-type move instead of taking damage.",
    effect: "When hit by a Poison-type move, this Pokémon's HP is restored by 1/4 of its maximum HP instead of taking damage. Also grants immunity to Poison status."
  },
  {
    id: 12,
    name: "Shell Armor",
    description: "A hard shell protects the Pokémon from critical hits.",
    effect: "This Pokémon cannot be struck by a critical hit."
  },
  {
    id: 13,
    name: "Intimidate",
    description: "Lowers the opposing Pokémon's Attack stat.",
    effect: "When this Pokémon enters a battle, the opponent's Attack lowers by one stage."
  },
  {
    id: 14,
    name: "Speed Boost",
    description: "The Pokémon's Speed stat is gradually boosted.",
    effect: "At the end of each turn, the Pokémon's Speed increases by one stage."
  },
  {
    id: 15,
    name: "Levitate",
    description: "Gives immunity to Ground-type moves.",
    effect: "This Pokémon is immune to Ground-type moves and the effects of Arena Trap, Spikes, and Toxic Spikes."
  },
  {
    id: 16,
    name: "Protean",
    description: "Changes the Pokémon's type to match the move it is about to use.",
    effect: "Before using a move, the Pokémon's type changes to match the move's type."
  },
  {
    id: 17,
    name: "Multiscale",
    description: "Reduces damage when HP is full.",
    effect: "When this Pokémon has full HP, damage from attacks is reduced by 50%."
  },
  {
    id: 18,
    name: "Volt Absorb",
    description: "Restores HP if hit by an Electric-type move.",
    effect: "When hit by an Electric-type move, this Pokémon's HP is restored by 1/4 of its maximum HP instead of taking damage."
  },
  {
    id: 19,
    name: "Water Absorb",
    description: "Restores HP if hit by a Water-type move.",
    effect: "When hit by a Water-type move, this Pokémon's HP is restored by 1/4 of its maximum HP instead of taking damage."
  },
  {
    id: 20,
    name: "Flash Fire",
    description: "Powers up Fire-type moves if hit by a fire move.",
    effect: "When hit by a Fire-type move, this Pokémon is immune to the damage and its own Fire-type moves become 50% stronger."
  },
  {
    id: 21,
    name: "Moxie",
    description: "Boosts Attack after knocking out any Pokémon.",
    effect: "When this Pokémon knocks out a target, its Attack increases by one stage."
  },
  {
    id: 22,
    name: "Cursed Body",
    description: "May disable a move used on the Pokémon.",
    effect: "30% chance to disable the move that hit this Pokémon for 4 turns."
  },
  {
    id: 23,
    name: "Rough Skin",
    description: "Inflicts damage on the attacker upon contact.",
    effect: "When hit by a contact move, the attacker takes damage equal to 1/8 of its maximum HP."
  },
  {
    id: 24,
    name: "Pixilate",
    description: "Normal-type moves become Fairy-type moves.",
    effect: "This Pokémon's Normal-type moves become Fairy-type and receive a 20% power boost."
  },
  {
    id: 25,
    name: "Synchronize",
    description: "Passes a burn, poison, or paralysis to the foe.",
    effect: "When this Pokémon becomes poisoned, paralyzed, or burned, the opponent receives the same status condition."
  },
  {
    id: 26,
    name: "Trace",
    description: "Copies an opposing Pokémon's Ability.",
    effect: "When this Pokémon enters battle, it copies a random opponent's ability (excluding certain abilities)."
  },
  {
    id: 27,
    name: "Justified",
    description: "Being hit by a Dark-type move boosts the Attack stat.",
    effect: "When hit by a Dark-type move, this Pokémon's Attack increases by one stage."
  },
  {
    id: 28,
    name: "Air Lock",
    description: "Eliminates the effects of weather.",
    effect: "While this Pokémon is in battle, the effects of weather are nullified."
  },
  {
    id: 29,
    name: "Sand Veil",
    description: "Boosts evasion in a sandstorm.",
    effect: "During a sandstorm, this Pokémon's evasion is increased by 25%, and it is immune to sandstorm damage."
  },
  {
    id: 30,
    name: "Immunity",
    description: "Prevents the Pokémon from getting poisoned.",
    effect: "This Pokémon cannot be poisoned."
  },
  // === MÁS HABILIDADES DE ELITE REDUX ===
  {
    id: 31,
    name: "Tough Claws",
    description: "Powers up moves that make direct contact.",
    effect: "Contact moves deal 30% more damage."
  },
  {
    id: 32,
    name: "Competitive",
    description: "Boosts Sp. Atk sharply when a stat is lowered.",
    effect: "When any of this Pokémon's stats are lowered, its Special Attack increases by 2 stages."
  },
  {
    id: 33,
    name: "Sheer Force",
    description: "Removes added effects to increase move damage.",
    effect: "Moves with additional effects have their power increased by 30%, but lose those additional effects."
  },
  {
    id: 34,
    name: "Drought",
    description: "Turns the sunlight harsh when the Pokémon enters a battle.",
    effect: "When this Pokémon enters battle, the weather becomes harsh sunlight."
  },
  {
    id: 35,
    name: "Swift Swim",
    description: "Boosts the Pokémon's Speed stat in rain.",
    effect: "Speed is doubled during rain."
  },
  {
    id: 36,
    name: "Mega Launcher",
    description: "Powers up pulse moves.",
    effect: "Aura and Pulse moves deal 50% more damage."
  },
  {
    id: 37,
    name: "Cute Charm",
    description: "May infatuate attackers that make direct contact.",
    effect: "30% chance to infatuate the attacker when hit by a contact move (if opposite gender)."
  }
];

export const MOVES_DATA: Move[] = [
  {
    id: 1,
    name: "Tackle",
    type: "Normal",
    category: "Physical",
    power: 40,
    accuracy: 100,
    pp: 35,
    priority: 0,
    effectChance: 0,
    description: "A physical attack in which the user charges and slams into the target with its whole body.",
    target: "Selected Target",
    flags: ["Contact", "Protect", "Mirror Move"]
  },
  {
    id: 2,
    name: "Vine Whip",
    type: "Grass",
    category: "Physical",
    power: 45,
    accuracy: 100,
    pp: 25,
    priority: 0,
    effectChance: 0,
    description: "The target is struck with slender, whiplike vines to inflict damage.",
    target: "Selected Target",
    flags: ["Contact", "Protect", "Mirror Move"]
  },
  {
    id: 3,
    name: "Ember",
    type: "Fire",
    category: "Special",
    power: 40,
    accuracy: 100,
    pp: 25,
    priority: 0,
    effectChance: 10,
    description: "The target is attacked with small flames. This may also leave the target with a burn.",
    target: "Selected Target",
    flags: ["Protect", "Mirror Move"]
  },
  {
    id: 4,
    name: "Water Gun",
    type: "Water",
    category: "Special",
    power: 40,
    accuracy: 100,
    pp: 25,
    priority: 0,
    effectChance: 0,
    description: "The target is blasted with a forceful shot of water.",
    target: "Selected Target",
    flags: ["Protect", "Mirror Move"]
  },
  {
    id: 5,
    name: "Thunder Shock",
    type: "Electric",
    category: "Special",
    power: 40,
    accuracy: 100,
    pp: 30,
    priority: 0,
    effectChance: 10,
    description: "A jolt of electricity crashes down on the target to inflict damage. This may also leave the target with paralysis.",
    target: "Selected Target",
    flags: ["Protect", "Mirror Move"]
  },
  {
    id: 6,
    name: "Psychic",
    type: "Psychic",
    category: "Special",
    power: 90,
    accuracy: 100,
    pp: 10,
    priority: 0,
    effectChance: 10,
    description: "The target is hit by a strong telekinetic force. This may also lower the target's Sp. Def stat.",
    target: "Selected Target",
    flags: ["Protect", "Mirror Move"]
  },
  {
    id: 7,
    name: "Flamethrower",
    type: "Fire",
    category: "Special",
    power: 90,
    accuracy: 100,
    pp: 15,
    priority: 0,
    effectChance: 10,
    description: "The target is scorched with an intense blast of fire. This may also leave the target with a burn.",
    target: "Selected Target",
    flags: ["Protect", "Mirror Move"]
  },
  {
    id: 8,
    name: "Surf",
    type: "Water",
    category: "Special",
    power: 90,
    accuracy: 100,
    pp: 15,
    priority: 0,
    effectChance: 0,
    description: "The user attacks everything around it by swamping its surroundings with a giant wave.",
    target: "All Adjacent",
    flags: ["Protect", "Mirror Move"]
  },
  {
    id: 9,
    name: "Thunderbolt",
    type: "Electric",
    category: "Special",
    power: 90,
    accuracy: 100,
    pp: 15,
    priority: 0,
    effectChance: 10,
    description: "A strong electric blast crashes down on the target. This may also leave the target with paralysis.",
    target: "Selected Target",
    flags: ["Protect", "Mirror Move"]
  },
  {
    id: 10,
    name: "Protect",
    type: "Normal",
    category: "Status",
    power: "—",
    accuracy: "—",
    pp: 10,
    priority: 4,
    effectChance: 0,
    description: "This move enables the user to protect itself from all attacks. Its chance of failing rises if it is used in succession.",
    target: "User",
    flags: []
  },
  {
    id: 11,
    name: "Earthquake",
    type: "Ground",
    category: "Physical",
    power: 100,
    accuracy: 100,
    pp: 10,
    priority: 0,
    effectChance: 0,
    description: "The user sets off an earthquake that strikes every Pokémon around it.",
    target: "All Adjacent",
    flags: ["Protect", "Mirror Move"]
  },
  {
    id: 12,
    name: "Ice Beam",
    type: "Ice",
    category: "Special",
    power: 90,
    accuracy: 100,
    pp: 10,
    priority: 0,
    effectChance: 10,
    description: "The target is struck with an icy-cold beam of energy. This may also leave the target frozen.",
    target: "Selected Target",
    flags: ["Protect", "Mirror Move"]
  },
  {
    id: 13,
    name: "Shadow Ball",
    type: "Ghost",
    category: "Special",
    power: 80,
    accuracy: 100,
    pp: 15,
    priority: 0,
    effectChance: 20,
    description: "The user hurls a shadowy blob at the target. This may also lower the target's Sp. Def stat.",
    target: "Selected Target",
    flags: ["Protect", "Mirror Move"]
  },
  {
    id: 14,
    name: "Dragon Claw",
    type: "Dragon",
    category: "Physical",
    power: 80,
    accuracy: 100,
    pp: 15,
    priority: 0,
    effectChance: 0,
    description: "The user slashes the target with huge, sharp claws.",
    target: "Selected Target",
    flags: ["Contact", "Protect", "Mirror Move"]
  },
  {
    id: 15,
    name: "Stone Edge",
    type: "Rock",
    category: "Physical",
    power: 100,
    accuracy: 80,
    pp: 5,
    priority: 0,
    effectChance: 0,
    description: "The user stabs the target with sharpened stones from below. Critical hits land more easily.",
    target: "Selected Target",
    flags: ["Protect", "Mirror Move"]
  },
  {
    id: 16,
    name: "Moonblast",
    type: "Fairy",
    category: "Special",
    power: 95,
    accuracy: 100,
    pp: 15,
    priority: 0,
    effectChance: 30,
    description: "Borrowing the power of the moon, the user attacks the target. This may also lower the target's Sp. Atk stat.",
    target: "Selected Target",
    flags: ["Protect", "Mirror Move"]
  },
  {
    id: 17,
    name: "Dark Pulse",
    type: "Dark",
    category: "Special",
    power: 80,
    accuracy: 100,
    pp: 15,
    priority: 0,
    effectChance: 20,
    description: "The user releases a horrible aura imbued with dark thoughts. This may also make the target flinch.",
    target: "Selected Target",
    flags: ["Protect", "Mirror Move"]
  },
  {
    id: 18,
    name: "Aura Sphere",
    type: "Fighting",
    category: "Special",
    power: 80,
    accuracy: "—",
    pp: 20,
    priority: 0,
    effectChance: 0,
    description: "The user looses a blast of aura power from deep within its body at the target. This attack never misses.",
    target: "Selected Target",
    flags: ["Protect", "Mirror Move"]
  },
  {
    id: 19,
    name: "Hydro Pump",
    type: "Water",
    category: "Special",
    power: 110,
    accuracy: 80,
    pp: 5,
    priority: 0,
    effectChance: 0,
    description: "The target is blasted by a huge volume of water launched under great pressure.",
    target: "Selected Target",
    flags: ["Protect", "Mirror Move"]
  },
  {
    id: 20,
    name: "Solar Beam",
    type: "Grass",
    category: "Special",
    power: 120,
    accuracy: 100,
    pp: 10,
    priority: 0,
    effectChance: 0,
    description: "A two-turn attack. The user gathers light, then blasts a bundled beam on the next turn.",
    target: "Selected Target",
    flags: ["Protect", "Mirror Move"]
  },
  {
    id: 21,
    name: "Outrage",
    type: "Dragon",
    category: "Physical",
    power: 120,
    accuracy: 100,
    pp: 10,
    priority: 0,
    effectChance: 0,
    description: "The user rampages and attacks for two to three turns. The user then becomes confused.",
    target: "Random",
    flags: ["Contact", "Protect", "Mirror Move"]
  },
  {
    id: 22,
    name: "Close Combat",
    type: "Fighting",
    category: "Physical",
    power: 120,
    accuracy: 100,
    pp: 5,
    priority: 0,
    effectChance: 100,
    description: "The user fights the target up close without guarding itself. This also lowers the user's Defense and Sp. Def stats.",
    target: "Selected Target",
    flags: ["Contact", "Protect", "Mirror Move"]
  },
  {
    id: 23,
    name: "Dragon Dance",
    type: "Dragon",
    category: "Status",
    power: "—",
    accuracy: "—",
    pp: 20,
    priority: 0,
    effectChance: 0,
    description: "The user vigorously performs a mystic, powerful dance that raises its Attack and Speed stats.",
    target: "User",
    flags: []
  },
  {
    id: 24,
    name: "Calm Mind",
    type: "Psychic",
    category: "Status",
    power: "—",
    accuracy: "—",
    pp: 20,
    priority: 0,
    effectChance: 0,
    description: "The user quietly focuses its mind and calms its spirit to raise its Sp. Atk and Sp. Def stats.",
    target: "User",
    flags: []
  },
  {
    id: 25,
    name: "Stealth Rock",
    type: "Rock",
    category: "Status",
    power: "—",
    accuracy: "—",
    pp: 20,
    priority: 0,
    effectChance: 0,
    description: "The user lays a trap of levitating stones around the opposing team. The trap hurts opposing Pokémon that switch into battle.",
    target: "Opposing Side",
    flags: ["Protect"]
  }
];

export const TRAINERS_DATA: Trainer[] = [
  {
    id: 1,
    name: "Brock",
    class: "Gym Leader",
    location: "Pewter City Gym",
    isDouble: false,
    difficulty: "Normal",
    team: [
      {
        pokemon: "Geodude",
        level: 12,
        ability: "Sturdy",
        item: "Sitrus Berry",
        moves: ["Rock Throw", "Defense Curl", "Headbutt", "Rock Tomb"]
      },
      {
        pokemon: "Onix",
        level: 14,
        ability: "Rock Head",
        item: "Sitrus Berry",
        moves: ["Rock Throw", "Rage", "Rock Tomb", "Stealth Rock"]
      }
    ]
  },
  {
    id: 2,
    name: "Misty",
    class: "Gym Leader",
    location: "Cerulean City Gym",
    isDouble: false,
    difficulty: "Elite",
    team: [
      {
        pokemon: "Staryu",
        level: 18,
        ability: "Natural Cure",
        item: "Sitrus Berry",
        moves: ["Water Pulse", "Rapid Spin", "Recover", "Psybeam"]
      },
      {
        pokemon: "Starmie",
        level: 21,
        ability: "Analytic",
        item: "Sitrus Berry",
        moves: ["Water Pulse", "Swift", "Recover", "Power Gem"]
      }
    ]
  },
  {
    id: 3,
    name: "Lt. Surge",
    class: "Gym Leader",
    location: "Vermilion City Gym",
    isDouble: false,
    difficulty: "Hell",
    team: [
      {
        pokemon: "Voltorb",
        level: 21,
        ability: "Static",
        moves: ["Charge Beam", "Sonic Boom", "Spark", "Light Screen"]
      },
      {
        pokemon: "Pikachu",
        level: 18,
        ability: "Lightning Rod",
        item: "Light Ball",
        moves: ["Thunderbolt", "Quick Attack", "Thunder Wave", "Feint"]
      },
      {
        pokemon: "Raichu",
        level: 24,
        ability: "Lightning Rod",
        item: "Air Balloon",
        moves: ["Thunderbolt", "Brick Break", "Slam", "Thunder Wave"]
      }
    ]
  },
  {
    id: 4,
    name: "Erika",
    class: "Gym Leader",
    location: "Celadon City Gym",
    isDouble: false,
    difficulty: "Elite",
    team: [
      {
        pokemon: "Victreebel",
        level: 29,
        ability: "Chlorophyll",
        item: "Heat Rock",
        moves: ["Solar Beam", "Sludge Bomb", "Weather Ball", "Sleep Powder"]
      },
      {
        pokemon: "Tangrowth",
        level: 30,
        ability: "Regenerator",
        item: "Sitrus Berry",
        moves: ["Power Whip", "Knock Off", "Rock Slide", "Sleep Powder"]
      },
      {
        pokemon: "Vileplume",
        level: 31,
        ability: "Effect Spore",
        item: "Black Sludge",
        moves: ["Giga Drain", "Sludge Bomb", "Moonblast", "Sleep Powder"]
      }
    ]
  },
  {
    id: 5,
    name: "Sabrina",
    class: "Gym Leader",
    location: "Saffron City Gym",
    isDouble: false,
    difficulty: "Hell",
    team: [
      {
        pokemon: "Alakazam",
        level: 43,
        ability: "Magic Guard",
        item: "Life Orb",
        moves: ["Psychic", "Shadow Ball", "Focus Blast", "Calm Mind"]
      },
      {
        pokemon: "Espeon",
        level: 41,
        ability: "Magic Bounce",
        item: "Light Clay",
        moves: ["Psychic", "Dazzling Gleam", "Light Screen", "Reflect"]
      },
      {
        pokemon: "Gardevoir",
        level: 42,
        ability: "Trace",
        item: "Choice Scarf",
        moves: ["Psychic", "Moonblast", "Thunderbolt", "Focus Blast"]
      },
      {
        pokemon: "Metagross",
        level: 44,
        ability: "Clear Body",
        item: "Weakness Policy",
        moves: ["Zen Headbutt", "Meteor Mash", "Bullet Punch", "Earthquake"]
      }
    ]
  },
  {
    id: 6,
    name: "Blaine",
    class: "Gym Leader",
    location: "Cinnabar Island Gym",
    isDouble: false,
    difficulty: "Hell",
    team: [
      {
        pokemon: "Arcanine",
        level: 47,
        ability: "Intimidate",
        item: "Sitrus Berry",
        moves: ["Flare Blitz", "Extreme Speed", "Wild Charge", "Close Combat"]
      },
      {
        pokemon: "Ninetales",
        level: 47,
        ability: "Drought",
        item: "Heat Rock",
        moves: ["Fire Blast", "Solar Beam", "Nasty Plot", "Will-O-Wisp"]
      },
      {
        pokemon: "Rapidash",
        level: 46,
        ability: "Flame Body",
        item: "Life Orb",
        moves: ["Flare Blitz", "High Horsepower", "Megahorn", "Morning Sun"]
      },
      {
        pokemon: "Charizard",
        level: 49,
        ability: "Solar Power",
        item: "Choice Specs",
        moves: ["Weather Ball", "Air Slash", "Solar Beam", "Focus Blast"]
      }
    ]
  },
  {
    id: 7,
    name: "Blue",
    class: "Champion",
    location: "Indigo Plateau",
    isDouble: false,
    difficulty: "Hell",
    team: [
      {
        pokemon: "Pidgeot",
        level: 61,
        ability: "No Guard",
        item: "Sharp Beak",
        moves: ["Hurricane", "Heat Wave", "U-turn", "Roost"]
      },
      {
        pokemon: "Alakazam",
        level: 59,
        ability: "Magic Guard",
        item: "Life Orb",
        moves: ["Psychic", "Shadow Ball", "Focus Blast", "Nasty Plot"]
      },
      {
        pokemon: "Rhydon",
        level: 60,
        ability: "Solid Rock",
        item: "Eviolite",
        moves: ["Earthquake", "Stone Edge", "Megahorn", "Swords Dance"]
      },
      {
        pokemon: "Gyarados",
        level: 61,
        ability: "Intimidate",
        item: "Wacan Berry",
        moves: ["Waterfall", "Crunch", "Ice Fang", "Dragon Dance"]
      },
      {
        pokemon: "Arcanine",
        level: 61,
        ability: "Intimidate",
        item: "Sitrus Berry",
        moves: ["Flare Blitz", "Extreme Speed", "Wild Charge", "Morning Sun"]
      },
      {
        pokemon: "Blastoise",
        level: 63,
        ability: "Rain Dish",
        item: "Leftovers",
        moves: ["Hydro Pump", "Ice Beam", "Aura Sphere", "Shell Smash"]
      }
    ]
  },
  {
    id: 8,
    name: "Cynthia",
    class: "Champion",
    location: "Battle Tower",
    isDouble: false,
    difficulty: "Hell",
    team: [
      {
        pokemon: "Spiritomb",
        level: 58,
        ability: "Pressure",
        item: "Leftovers",
        moves: ["Dark Pulse", "Psychic", "Will-O-Wisp", "Pain Split"]
      },
      {
        pokemon: "Lucario",
        level: 60,
        ability: "Justified",
        item: "Life Orb",
        moves: ["Aura Sphere", "Flash Cannon", "Dark Pulse", "Vacuum Wave"]
      },
      {
        pokemon: "Togekiss",
        level: 60,
        ability: "Serene Grace",
        item: "Scope Lens",
        moves: ["Air Slash", "Aura Sphere", "Thunder Wave", "Roost"]
      },
      {
        pokemon: "Roserade",
        level: 58,
        ability: "Natural Cure",
        item: "Focus Sash",
        moves: ["Leaf Storm", "Sludge Bomb", "Sleep Powder", "Spikes"]
      },
      {
        pokemon: "Milotic",
        level: 60,
        ability: "Marvel Scale",
        item: "Flame Orb",
        moves: ["Scald", "Ice Beam", "Recover", "Dragon Tail"]
      },
      {
        pokemon: "Garchomp",
        level: 62,
        ability: "Rough Skin",
        item: "Yache Berry",
        moves: ["Earthquake", "Dragon Claw", "Stone Edge", "Swords Dance"]
      }
    ]
  },
  {
    id: 9,
    name: "Red",
    class: "Champion",
    location: "Mt. Silver",
    isDouble: false,
    difficulty: "Hell",
    team: [
      {
        pokemon: "Pikachu",
        level: 88,
        ability: "Lightning Rod",
        item: "Light Ball",
        moves: ["Thunderbolt", "Grass Knot", "Surf", "Volt Tackle"]
      },
      {
        pokemon: "Lapras",
        level: 80,
        ability: "Water Absorb",
        item: "Leftovers",
        moves: ["Ice Beam", "Thunderbolt", "Hydro Pump", "Heal Bell"]
      },
      {
        pokemon: "Snorlax",
        level: 82,
        ability: "Thick Fat",
        item: "Chesto Berry",
        moves: ["Body Slam", "Crunch", "Earthquake", "Rest"]
      },
      {
        pokemon: "Blastoise",
        level: 84,
        ability: "Rain Dish",
        item: "White Herb",
        moves: ["Hydro Pump", "Ice Beam", "Aura Sphere", "Shell Smash"]
      },
      {
        pokemon: "Charizard",
        level: 84,
        ability: "Tough Claws",
        item: "Charizardite Y",
        moves: ["Fire Blast", "Air Slash", "Solar Beam", "Roost"]
      },
      {
        pokemon: "Venusaur",
        level: 84,
        ability: "Thick Fat",
        item: "Venusaurite",
        moves: ["Giga Drain", "Sludge Bomb", "Earthquake", "Synthesis"]
      }
    ]
  }
];

export const TYPE_COLORS: { [key: string]: string } = {
  Normal: "#A8A878",
  Fire: "#F08030",
  Water: "#6890F0",
  Electric: "#F8D030",
  Grass: "#78C850",
  Ice: "#98D8D8",
  Fighting: "#C03028",
  Poison: "#A040A0",
  Ground: "#E0C068",
  Flying: "#A890F0",
  Psychic: "#F85888",
  Bug: "#A8B820",
  Rock: "#B8A038",
  Ghost: "#705898",
  Dragon: "#7038F8",
  Dark: "#705848",
  Steel: "#B8B8D0",
  Fairy: "#EE99AC"
};

export const TYPE_EFFECTIVENESS: { [key: string]: { [key: string]: number } } = {
  Normal: { Rock: 0.5, Ghost: 0, Steel: 0.5 },
  Fire: { Fire: 0.5, Water: 0.5, Grass: 2, Ice: 2, Bug: 2, Rock: 0.5, Dragon: 0.5, Steel: 2 },
  Water: { Fire: 2, Water: 0.5, Grass: 0.5, Ground: 2, Rock: 2, Dragon: 0.5 },
  Electric: { Water: 2, Electric: 0.5, Grass: 0.5, Ground: 0, Flying: 2, Dragon: 0.5 },
  Grass: { Fire: 0.5, Water: 2, Grass: 0.5, Poison: 0.5, Ground: 2, Flying: 0.5, Bug: 0.5, Rock: 2, Dragon: 0.5, Steel: 0.5 },
  Ice: { Fire: 0.5, Water: 0.5, Grass: 2, Ice: 0.5, Ground: 2, Flying: 2, Dragon: 2, Steel: 0.5 },
  Fighting: { Normal: 2, Ice: 2, Poison: 0.5, Flying: 0.5, Psychic: 0.5, Bug: 0.5, Rock: 2, Ghost: 0, Dark: 2, Steel: 2, Fairy: 0.5 },
  Poison: { Grass: 2, Poison: 0.5, Ground: 0.5, Rock: 0.5, Ghost: 0.5, Steel: 0, Fairy: 2 },
  Ground: { Fire: 2, Electric: 2, Grass: 0.5, Poison: 2, Flying: 0, Bug: 0.5, Rock: 2, Steel: 2 },
  Flying: { Electric: 0.5, Grass: 2, Fighting: 2, Bug: 2, Rock: 0.5, Steel: 0.5 },
  Psychic: { Fighting: 2, Poison: 2, Psychic: 0.5, Dark: 0, Steel: 0.5 },
  Bug: { Fire: 0.5, Grass: 2, Fighting: 0.5, Poison: 0.5, Flying: 0.5, Psychic: 2, Ghost: 0.5, Dark: 2, Steel: 0.5, Fairy: 0.5 },
  Rock: { Fire: 2, Ice: 2, Fighting: 0.5, Ground: 0.5, Flying: 2, Bug: 2, Steel: 0.5 },
  Ghost: { Normal: 0, Psychic: 2, Ghost: 2, Dark: 0.5 },
  Dragon: { Dragon: 2, Steel: 0.5, Fairy: 0 },
  Dark: { Fighting: 0.5, Psychic: 2, Ghost: 2, Dark: 0.5, Fairy: 0.5 },
  Steel: { Fire: 0.5, Water: 0.5, Electric: 0.5, Ice: 2, Rock: 2, Steel: 0.5, Fairy: 2 },
  Fairy: { Fire: 0.5, Fighting: 2, Poison: 0.5, Dragon: 2, Dark: 2, Steel: 0.5 }
};