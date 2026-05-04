#!/usr/bin/env node

/**
 * Script completo para descargar y extraer TODOS los datos de Elite Redux
 * - Descarga gameDataVVanilla.json del repositorio oficial
 * - Extrae TODOS los Pokémon con ubicaciones, habilidades e innates
 * - Extrae TODAS las habilidades (~307+)
 * - Extrae TODOS los movimientos (~826+)
 * - NO usa datos de PokeAPI, solo del repositorio ER-nextdex
 */

const fs = require('fs');
const https = require('https');
const path = require('path');

const DATA_URL = 'https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/static/js/data/gameDataV2.65beta.json';
const DATA_FILE = path.join(__dirname, '../gameDataV2.65beta.json');
const OUTPUT_DIR = path.join(__dirname, '../src/app/data');

// Asegurar que existe el directorio de salida
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

console.log('🚀 ER Next Dex - Extractor Completo de Datos');
console.log('============================================\n');

// ========================================
// PASO 1: DESCARGAR DATOS
// ========================================

function downloadData() {
  return new Promise((resolve, reject) => {
    console.log('📥 Paso 1/4: Descargando datos de Elite Redux...');
    console.log(`   Fuente: ${DATA_URL}\n`);

    const file = fs.createWriteStream(DATA_FILE);
    
    https.get(DATA_URL, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Error HTTP: ${response.statusCode}`));
        return;
      }

      const totalBytes = parseInt(response.headers['content-length'], 10);
      let downloadedBytes = 0;

      response.on('data', (chunk) => {
        downloadedBytes += chunk.length;
        const progress = ((downloadedBytes / totalBytes) * 100).toFixed(1);
        process.stdout.write(`   📊 Progreso: ${progress}%\r`);
      });

      response.pipe(file);

      file.on('finish', () => {
        file.close();
        console.log('   ✅ Descarga completada!                    \n');
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(DATA_FILE, () => {});
      reject(err);
    });
  });
}

// ========================================
// PASO 2: EXTRAER HABILIDADES
// ========================================

function extractAbilities(gameData) {
  console.log('⚡ Paso 2/4: Extrayendo habilidades...');

  const abilities = gameData.abilities || [];
  const abilitiesData = abilities
    .map((ability, index) => {
      if (!ability || !ability.name) return null;

      const name = ability.name;
      const description = ability.desc || 'No description available.';

      return {
        id: index,
        name: name,
        description: description.replace(/\n/g, ' ').trim(),
        effect: description.replace(/\n/g, ' ').trim()
      };
    })
    .filter(a => a !== null);

  const abilitiesTS = `// ⚡ HABILIDADES DE ELITE REDUX
// Generado automáticamente desde el repositorio oficial ER-nextdex
// Total: ${abilitiesData.length} habilidades
// Fecha: ${new Date().toISOString()}

export interface Ability {
  id: number;
  name: string;
  description: string;
  effect: string;
}

export const ABILITIES_DATA: Ability[] = ${JSON.stringify(abilitiesData, null, 2)};

// Buscar habilidad por nombre
export function findAbilityByName(name: string): Ability | undefined {
  return ABILITIES_DATA.find(a => a.name.toLowerCase() === name.toLowerCase());
}

// Buscar habilidad por ID
export function findAbilityById(id: number): Ability | undefined {
  return ABILITIES_DATA.find(a => a.id === id);
}
`;

  const outputPath = path.join(OUTPUT_DIR, 'abilities.ts');
  fs.writeFileSync(outputPath, abilitiesTS);
  
  console.log(`   ✅ ${abilitiesData.length} habilidades extraídas`);
  console.log(`   📁 ${outputPath}\n`);
  
  return abilitiesData;
}

// ========================================
// PASO 3: EXTRAER MOVIMIENTOS
// ========================================

function extractMoves(gameData) {
  console.log('⚔️  Paso 3/4: Extrayendo movimientos...');

  const moves = gameData.moves || [];
  const typeNames = gameData.typeT || [];
  const splitNames = gameData.splitT || [];
  const targetNames = gameData.targetT || [];
  const flagNames = gameData.flagsT || [];

  const movesData = moves
    .map((move, index) => {
      if (!move || !move.name) return null;

      const name = move.name;

      // Tipo (typeT es un array de nombres de tipos)
      const typeIndex = move.types?.[0] ?? 0;
      const type = typeNames[typeIndex] || 'Normal';

      // Categoría (split: 0=PHYSICAL, 1=SPECIAL, 2=STATUS, etc.)
      const splitIndex = move.split ?? 2;
      const splitType = splitNames[splitIndex] || 'STATUS';
      let category = 'Status';
      if (splitType === 'PHYSICAL') category = 'Physical';
      else if (splitType === 'SPECIAL') category = 'Special';
      else category = 'Status';

      // Poder
      const power = move.pwr || 0;

      // Precisión
      const accuracy = move.acc || 100;

      // PP
      const pp = move.pp || 10;

      // Prioridad
      const priority = move.prio || 0;

      // Probabilidad de efecto
      const effectChance = move.chance || 0;

      // Descripción
      const description = move.desc || move.lDesc || 'No description available.';

      // Target
      const targetIndex = move.target ?? 0;
      const target = targetNames[targetIndex] || 'Selected Target';

      // Flags
      const flags = [];
      if (move.flags && Array.isArray(move.flags)) {
        move.flags.forEach(flagIndex => {
          const flagName = flagNames[flagIndex];
          if (flagName) flags.push(flagName);
        });
      }

      return {
        id: index,
        name: name,
        type: type,
        category: category,
        power: power,
        accuracy: accuracy,
        pp: pp,
        priority: priority,
        effectChance: effectChance,
        description: description.replace(/\n/g, ' ').trim(),
        target: target,
        flags: flags
      };
    })
    .filter(m => m !== null);

  const movesTS = `// ⚔️ MOVIMIENTOS DE ELITE REDUX
// Generado automáticamente desde el repositorio oficial ER-nextdex
// Total: ${movesData.length} movimientos
// Fecha: ${new Date().toISOString()}

export interface Move {
  id: number;
  name: string;
  type: string;
  category: "Physical" | "Special" | "Status";
  power: number;
  accuracy: number;
  pp: number;
  priority: number;
  effectChance: number;
  description: string;
  target: string;
  flags: string[];
}

export const MOVES_DATA: Move[] = ${JSON.stringify(movesData, null, 2)};

// Buscar movimiento por nombre
export function findMoveByName(name: string): Move | undefined {
  return MOVES_DATA.find(m => m.name.toLowerCase() === name.toLowerCase());
}

// Buscar movimiento por ID
export function findMoveById(id: number): Move | undefined {
  return MOVES_DATA.find(m => m.id === id);
}

// Filtrar movimientos por tipo
export function filterMovesByType(type: string): Move[] {
  return MOVES_DATA.filter(m => m.type === type);
}

// Filtrar movimientos por categoría
export function filterMovesByCategory(category: "Physical" | "Special" | "Status"): Move[] {
  return MOVES_DATA.filter(m => m.category === category);
}
`;

  const outputPath = path.join(OUTPUT_DIR, 'moves.ts');
  fs.writeFileSync(outputPath, movesTS);
  
  console.log(`   ✅ ${movesData.length} movimientos extraídos`);
  console.log(`   📁 ${outputPath}\n`);
  
  return movesData;
}

// ========================================
// PASO 4: EXTRAER POKÉMON
// ========================================

function extractPokemon(gameData) {
  console.log('🎮 Paso 4/4: Extrayendo Pokémon...');

  const species = gameData.species || [];
  const pokemonData = [];
  const abilitiesArray = gameData.abilities || [];
  const movesArray = gameData.moves || [];
  const typeNames = gameData.typeT || [];

  // Función auxiliar para obtener nombre de habilidad por ID
  const getAbilityName = (id) => {
    if (id >= 0 && id < abilitiesArray.length && abilitiesArray[id]) {
      return abilitiesArray[id].name || `Ability ${id}`;
    }
    return `Ability ${id}`;
  };

  // Función auxiliar para obtener nombre de movimiento por ID
  const getMoveName = (id) => {
    if (id >= 0 && id < movesArray.length && movesArray[id]) {
      return movesArray[id].name || `Move ${id}`;
    }
    return `Move ${id}`;
  };

  // Función auxiliar para obtener nombre de tipo por ID
  const getTypeName = (id) => {
    if (id >= 0 && id < typeNames.length) {
      return typeNames[id] || 'Normal';
    }
    return 'Normal';
  };

  species.forEach((pokemon, index) => {
    try {
      // ID
      const id = pokemon.num || index;

      // Saltar el Pokémon placeholder #0
      if (id === 0 || index === 0) {
        return;
      }

      // Nombre
      const name = pokemon.name || `Pokemon_${id}`;

      // Tipos (ahora son índices en el array typeT)
      const typeIndices = pokemon.stats?.types || [0];
      const types = typeIndices.map(getTypeName);

      // Habilidades normales (son IDs que debemos mapear a nombres)
      const abilityIds = pokemon.stats?.abis || [];
      const abilities = abilityIds.map(getAbilityName).filter(a => a);

      // Habilidades innatas (exclusivas de Elite Redux)
      const innateIds = pokemon.stats?.inns || [];
      const innates = innateIds.map(getAbilityName).filter(a => a);

      // Stats base
      const baseStatsArray = pokemon.stats?.base || [50, 50, 50, 50, 50, 50];
      const baseStats = {
        hp: baseStatsArray[0] || 50,
        atk: baseStatsArray[1] || 50,
        def: baseStatsArray[2] || 50,
        spa: baseStatsArray[3] || 50,
        spd: baseStatsArray[4] || 50,
        spe: baseStatsArray[5] || 50
      };
      
      // Sprite (usar NAME sin prefijo SPECIES_)
      const spriteName = (pokemon.NAME || '').replace(/^SPECIES_/, '');
      const sprite = spriteName || String(id).padStart(3, '0');

      // Descripción
      const description = pokemon.dex?.desc || `A Pokémon from Elite Redux.`;

      // Altura y peso (hw = [height in decimeters, weight in hectograms])
      const hw = pokemon.dex?.hw || [0, 0];
      const height = `${(hw[0] / 10).toFixed(1)} m`;
      const weight = `${(hw[1] / 10).toFixed(1)} kg`;

      // Color
      const colorIndex = pokemon.stats?.col ?? 0;
      const colorNamesRaw = gameData.colT || [];
      let color = colorNamesRaw[colorIndex] || 'Gray';
      // Limpiar formato BODY_COLOR_X a solo X
      color = color.replace('BODY_COLOR_', '').toLowerCase();
      color = color.charAt(0).toUpperCase() + color.slice(1);

      // Evoluciones
      const evolutions = [];
      if (pokemon.evolutions && Array.isArray(pokemon.evolutions)) {
        pokemon.evolutions.forEach(evo => {
          if (evo && evo.in !== undefined) {
            const evoSpecies = species[evo.in];
            if (evoSpecies) {
              const evoKindNames = gameData.evoKindT || ['Level'];
              const method = evoKindNames[evo.kd] || 'Unknown';
              const requirement = evo.rs || '';
              evolutions.push({
                name: evoSpecies.name,
                method: requirement ? `${method} ${requirement}` : method
              });
            }
          }
        });
      }

      // Ubicaciones
      const locations = [];
      if (pokemon.SEnc && Array.isArray(pokemon.SEnc)) {
        const mapNames = gameData.mapsT || [];
        pokemon.SEnc.forEach(enc => {
          if (enc && enc.map !== undefined) {
            const mapName = mapNames[enc.map] || `Map ${enc.map}`;
            locations.push(mapName);
          }
        });
      }
      if (locations.length === 0) {
        locations.push('Unknown');
      }
      
      // Movimientos
      const moves = {
        levelUp: [],
        tm: [],
        tutor: [],
        egg: []
      };

      // Movimientos por nivel
      if (pokemon.levelUpMoves && Array.isArray(pokemon.levelUpMoves)) {
        pokemon.levelUpMoves.forEach(lm => {
          if (lm && lm.id !== undefined) {
            moves.levelUp.push({
              level: lm.lv || 1,
              move: getMoveName(lm.id)
            });
          }
        });
      }

      // Movimientos TM/HM
      if (pokemon.TMHMMoves && Array.isArray(pokemon.TMHMMoves)) {
        pokemon.TMHMMoves.forEach(moveId => {
          moves.tm.push(getMoveName(moveId));
        });
      }

      // Movimientos tutor
      if (pokemon.tutor && Array.isArray(pokemon.tutor)) {
        pokemon.tutor.forEach(moveId => {
          moves.tutor.push(getMoveName(moveId));
        });
      }

      // Movimientos huevo
      if (pokemon.eggMoves && Array.isArray(pokemon.eggMoves)) {
        pokemon.eggMoves.forEach(moveId => {
          moves.egg.push(getMoveName(moveId));
        });
      }
      
      pokemonData.push({
        id,
        name,
        types,
        abilities,
        innates,
        baseStats,
        sprite,
        description,
        height,
        weight,
        color,
        evolutions,
        locations,
        moves
      });
      
    } catch (error) {
      console.error(`   ⚠️  Error procesando ${pokemon?.name || 'unknown'}: ${error.message}`);
    }
  });

  const pokemonTS = `// 🎮 POKÉMON DE ELITE REDUX
// Generado automáticamente desde el repositorio oficial ER-nextdex
// Total: ${pokemonData.length} Pokémon
// Fecha: ${new Date().toISOString()}
// IMPORTANTE: Estos datos provienen EXCLUSIVAMENTE del repositorio ER-nextdex
// NO se usa información de PokeAPI

export interface Pokemon {
  id: number;
  name: string;
  types: string[];
  abilities: string[];
  innates: string[]; // Sistema de habilidades innatas exclusivo de Elite Redux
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

export const POKEMON_DATA: Pokemon[] = ${JSON.stringify(pokemonData, null, 2)};

// Buscar Pokémon por nombre
export function findPokemonByName(name: string): Pokemon | undefined {
  return POKEMON_DATA.find(p => p.name.toLowerCase() === name.toLowerCase());
}

// Buscar Pokémon por ID
export function findPokemonById(id: number): Pokemon | undefined {
  return POKEMON_DATA.find(p => p.id === id);
}

// Filtrar Pokémon por tipo
export function filterPokemonByType(type: string): Pokemon[] {
  return POKEMON_DATA.filter(p => p.types.includes(type));
}

// Filtrar Pokémon por habilidad
export function filterPokemonByAbility(ability: string): Pokemon[] {
  return POKEMON_DATA.filter(p => 
    p.abilities.includes(ability) || p.innates.includes(ability)
  );
}
`;

  const outputPath = path.join(OUTPUT_DIR, 'pokemon.ts');
  fs.writeFileSync(outputPath, pokemonTS);
  
  console.log(`   ✅ ${pokemonData.length} Pokémon extraídos`);
  console.log(`   📁 ${outputPath}\n`);
  
  return pokemonData;
}

// ========================================
// PASO 5: EXTRAER ENTRENADORES
// ========================================

function extractTrainers(gameData) {
  console.log('👤 Paso 5/5: Extrayendo entrenadores...');

  const trainers = gameData.trainers || [];
  const speciesArray = gameData.species || [];
  const abilitiesArray = gameData.abilities || [];
  const movesArray = gameData.moves || [];
  const itemsArray = gameData.items || [];
  const trainerClasses = gameData.tclassT || [];
  const mapNames = gameData.mapsT || [];
  const natureNames = ['Hardy', 'Lonely', 'Brave', 'Adamant', 'Naughty', 'Bold', 'Docile', 'Relaxed', 'Impish', 'Lax', 'Timid', 'Hasty', 'Serious', 'Jolly', 'Naive', 'Modest', 'Mild', 'Quiet', 'Bashful', 'Rash', 'Calm', 'Gentle', 'Sassy', 'Careful', 'Quirky'];

  // Función auxiliar para obtener nombre de especie
  const getSpeciesName = (spc) => {
    if (spc >= 0 && spc < speciesArray.length && speciesArray[spc]) {
      return speciesArray[spc].name || `Species ${spc}`;
    }
    return `Species ${spc}`;
  };

  // Función auxiliar para obtener nombre de habilidad
  const getAbilityName = (abi) => {
    if (abi >= 0 && abi < abilitiesArray.length && abilitiesArray[abi]) {
      return abilitiesArray[abi].name || `Ability ${abi}`;
    }
    return `Ability ${abi}`;
  };

  // Función auxiliar para obtener nombre de movimiento
  const getMoveName = (moveId) => {
    if (moveId >= 0 && moveId < movesArray.length && movesArray[moveId]) {
      return movesArray[moveId].name || `Move ${moveId}`;
    }
    return `Move ${moveId}`;
  };

  // Función auxiliar para obtener nombre de item
  const getItemName = (itemId) => {
    if (itemId >= 0 && itemId < itemsArray.length && itemsArray[itemId]) {
      return itemsArray[itemId].name || null;
    }
    return null;
  };

  const trainersData = trainers
    .map((trainer, index) => {
      if (!trainer || !trainer.name) return null;

      const name = trainer.name;
      const trainerClass = trainerClasses[trainer.tclass] || 'Trainer';
      const isDouble = trainer.db || false;
      const location = mapNames[trainer.map] || 'Unknown';

      // Procesar equipo normal
      const team = (trainer.party || []).map(member => {
        const speciesName = getSpeciesName(member.spc);
        const abilityName = getAbilityName(member.abi);
        const itemName = getItemName(member.item);
        const nature = natureNames[member.nature] || 'Hardy';
        const moves = (member.moves || []).map(getMoveName);

        // Calcular nivel aproximado basado en EVs
        const totalEvs = (member.evs || []).reduce((sum, ev) => sum + ev, 0);
        const level = Math.max(5, Math.min(100, Math.floor(totalEvs / 10) || 50));

        return {
          pokemon: speciesName,
          level: level,
          ability: abilityName,
          item: itemName,
          nature: nature,
          moves: moves,
          ivs: member.ivs || [31, 31, 31, 31, 31, 31],
          evs: member.evs || [0, 0, 0, 0, 0, 0]
        };
      });

      return {
        id: index + 1,
        name: name,
        class: trainerClass,
        location: location,
        isDouble: isDouble,
        difficulty: 'Normal',
        team: team
      };
    })
    .filter(t => t !== null);

  const trainersTS = `// 👤 ENTRENADORES DE ELITE REDUX
// Generado automáticamente desde el repositorio oficial ER-nextdex
// Total: ${trainersData.length} entrenadores
// Fecha: ${new Date().toISOString()}

export interface TrainerPokemon {
  pokemon: string;
  level: number;
  ability: string;
  item: string | null;
  nature: string;
  moves: string[];
  ivs: number[];
  evs: number[];
}

export interface Trainer {
  id: number;
  name: string;
  class: string;
  location: string;
  isDouble: boolean;
  difficulty: string;
  team: TrainerPokemon[];
}

export const TRAINERS_DATA: Trainer[] = ${JSON.stringify(trainersData, null, 2)};

// Buscar entrenador por nombre
export function findTrainerByName(name: string): Trainer | undefined {
  return TRAINERS_DATA.find(t => t.name.toLowerCase().includes(name.toLowerCase()));
}

// Filtrar entrenadores por clase
export function filterTrainersByClass(trainerClass: string): Trainer[] {
  return TRAINERS_DATA.filter(t => t.class === trainerClass);
}

// Filtrar entrenadores por ubicación
export function filterTrainersByLocation(location: string): Trainer[] {
  return TRAINERS_DATA.filter(t => t.location === location);
}
`;

  const outputPath = path.join(OUTPUT_DIR, 'trainers.ts');
  fs.writeFileSync(outputPath, trainersTS);

  console.log(`   ✅ ${trainersData.length} entrenadores extraídos`);
  console.log(`   📁 ${outputPath}\n`);

  return trainersData;
}

// ========================================
// EJECUTAR TODO
// ========================================

async function main() {
  try {
    // Paso 1: Descargar datos
    await downloadData();

    // Leer archivo JSON
    console.log('📖 Leyendo datos...\n');
    const gameData = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));

    // Paso 2-5: Extraer todo
    const abilities = extractAbilities(gameData);
    const moves = extractMoves(gameData);
    const pokemon = extractPokemon(gameData);
    const trainers = extractTrainers(gameData);

    // Resumen final
    console.log('============================================');
    console.log('✅ EXTRACCIÓN COMPLETADA CON ÉXITO!\n');
    console.log('📊 Resumen:');
    console.log(`   - Pokémon: ${pokemon.length}`);
    console.log(`   - Habilidades: ${abilities.length}`);
    console.log(`   - Movimientos: ${moves.length}`);
    console.log(`   - Entrenadores: ${trainers.length}`);
    console.log(`   - Archivos generados: 4\n`);

    console.log('📁 Archivos generados:');
    console.log(`   ✅ src/app/data/pokemon.ts`);
    console.log(`   ✅ src/app/data/abilities.ts`);
    console.log(`   ✅ src/app/data/moves.ts`);
    console.log(`   ✅ src/app/data/trainers.ts\n`);
    
    console.log('🎮 Top 10 Pokémon:');
    pokemon.slice(0, 10).forEach(p => {
      console.log(`   ${p.id}. ${p.name} (${p.types.join('/')})`);
    });
    
    console.log('\n⚡ Top 10 Habilidades:');
    abilities.slice(0, 10).forEach(a => {
      console.log(`   ${a.id}. ${a.name}`);
    });
    
    console.log('\n⚔️  Top 10 Movimientos:');
    moves.slice(0, 10).forEach(m => {
      console.log(`   ${m.id}. ${m.name} (${m.type}, ${m.category})`);
    });

    console.log('\n👤 Top 10 Entrenadores:');
    trainers.slice(0, 10).forEach(t => {
      console.log(`   ${t.id}. ${t.name} (${t.class}) - ${t.team.length} Pokémon`);
    });

    console.log('\n============================================');
    console.log('🚀 PRÓXIMO PASO:');
    console.log('   Recarga la página en el navegador para ver los datos actualizados.');
    console.log('   Los datos se cargan automáticamente desde:');
    console.log('   - src/app/data/pokemon.ts');
    console.log('   - src/app/data/abilities.ts');
    console.log('   - src/app/data/moves.ts');
    console.log('   - src/app/data/trainers.ts\n');
    
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  }
}

main();
