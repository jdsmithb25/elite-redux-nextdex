#!/usr/bin/env node

/**
 * Script de Importación de Datos de Elite Redux
 * 
 * Este script convierte el archivo gameDataVVanilla.json del repositorio
 * ER-nextdex a un formato compatible con nuestra aplicación.
 * 
 * USO:
 * 1. Descarga gameDataVVanilla.json del repositorio:
 *    wget https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/out/gameDataVVanilla.json
 * 
 * 2. Coloca el archivo en la raíz del proyecto
 * 
 * 3. Ejecuta este script:
 *    node scripts/import-elite-redux-data.js
 * 
 * 4. El archivo generado estará en src/app/data/eliteReduxData.ts
 */

const fs = require('fs');
const path = require('path');

// Configuración
const INPUT_FILE = 'gameDataVVanilla.json';
const OUTPUT_FILE = 'src/app/data/eliteReduxData.ts';

// Funciones auxiliares de limpieza
function cleanAbilityName(name) {
  if (!name) return '';
  return name
    .replace(/^ABILITY_/, '')
    .replace(/_/g, ' ')
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function cleanMoveName(name) {
  if (!name) return '';
  return name
    .replace(/^MOVE_/, '')
    .replace(/_/g, ' ')
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function cleanSpeciesName(name) {
  if (!name) return '';
  return name
    .replace(/^SPECIES_/, '')
    .replace(/_/g, ' ')
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function cleanItemName(name) {
  if (!name) return '';
  return name
    .replace(/^ITEM_/, '')
    .replace(/_/g, ' ')
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function formatEvolutionMethod(evo) {
  const kind = evo.kind || '';
  const spec = evo.specifier || '';
  
  if (kind.includes('LEVEL')) {
    if (kind.includes('MALE')) return `Level ${spec} (Male)`;
    if (kind.includes('FEMALE')) return `Level ${spec} (Female)`;
    return `Level ${spec}`;
  }
  
  if (kind.includes('ITEM')) {
    return `Use ${cleanItemName(spec)}`;
  }
  
  if (kind.includes('TRADE')) {
    if (spec) return `Trade holding ${cleanItemName(spec)}`;
    return 'Trade';
  }
  
  if (kind.includes('FRIENDSHIP')) {
    if (kind.includes('DAY')) return 'Friendship (Day)';
    if (kind.includes('NIGHT')) return 'Friendship (Night)';
    return 'Friendship';
  }
  
  if (kind.includes('MEGA')) {
    return `Mega Evolution (${cleanItemName(spec)})`;
  }
  
  if (kind.includes('PRIMAL')) {
    return `Primal Reversion (${cleanItemName(spec)})`;
  }
  
  return kind.replace(/_/g, ' ');
}

// Función principal
function convertData() {
  console.log('🔄 Iniciando conversión de datos de Elite Redux...\n');
  
  // Leer archivo JSON
  console.log(`📂 Leyendo ${INPUT_FILE}...`);
  if (!fs.existsSync(INPUT_FILE)) {
    console.error(`❌ Error: No se encontró ${INPUT_FILE}`);
    console.log('\n💡 Descárgalo primero con:');
    console.log('   wget https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/out/gameDataVVanilla.json\n');
    process.exit(1);
  }
  
  const gameData = JSON.parse(fs.readFileSync(INPUT_FILE, 'utf8'));
  console.log('✅ Archivo leído correctamente\n');
  
  // Convertir Pokémon
  console.log('🎮 Convirtiendo datos de Pokémon...');
  const convertedPokemon = gameData.species
    .filter(p => p.dex && p.dex.id > 0) // Solo Pokémon con número Pokédex
    .map(p => ({
      id: p.dex.id,
      name: p.name || cleanSpeciesName(p.NAME),
      types: p.baseStats.types || ['Normal'],
      abilities: (p.baseStats.abilities || []).map(cleanAbilityName),
      innates: (p.baseStats.innates || []).map(cleanAbilityName),
      baseStats: {
        hp: p.baseStats.baseHP || 0,
        atk: p.baseStats.baseAttack || 0,
        def: p.baseStats.baseDefense || 0,
        spa: p.baseStats.baseSpAttack || 0,
        spd: p.baseStats.baseSpDefense || 0,
        spe: p.baseStats.baseSpeed || 0,
      },
      sprite: String(p.dex.id).padStart(3, '0'),
      description: p.dex.desc || 'No description available.',
      height: p.dex.hw ? `${(p.dex.hw[0] / 10).toFixed(1)} m` : '0.0 m',
      weight: p.dex.hw ? `${(p.dex.hw[1] / 10).toFixed(1)} kg` : '0.0 kg',
      color: p.baseStats.bodyColor || 'Red',
      evolutions: (p.evolutions || []).map(e => ({
        name: cleanSpeciesName(e.into),
        method: formatEvolutionMethod(e)
      })),
      locations: [], // Necesitará procesamiento adicional de gameData.locations
      moves: {
        levelUp: (p.levelUpMoves || []).map(m => ({
          level: m.level,
          move: cleanMoveName(m.move)
        })),
        tm: (p.TMHMMoves || []).map(cleanMoveName),
        tutor: (p.tutorMoves || []).map(cleanMoveName),
        egg: (p.eggMoves || []).map(cleanMoveName)
      }
    }))
    .sort((a, b) => a.id - b.id);
  
  console.log(`✅ ${convertedPokemon.length} Pokémon convertidos\n`);
  
  // Convertir Habilidades
  console.log('⚡ Convirtiendo habilidades...');
  const abilities = [];
  let abilityId = 1;
  
  for (const [key, value] of Object.entries(gameData.abilities || {})) {
    abilities.push({
      id: abilityId++,
      name: cleanAbilityName(key),
      description: value.desc || value.description || 'No description available.',
      effect: value.desc || value.description || 'Effect details not available.'
    });
  }
  
  console.log(`✅ ${abilities.length} habilidades convertidas\n`);
  
  // Convertir Movimientos
  console.log('⚔️ Convirtiendo movimientos...');
  const moves = [];
  let moveId = 1;
  
  for (const [key, value] of Object.entries(gameData.moves || {})) {
    moves.push({
      id: moveId++,
      name: cleanMoveName(key),
      type: value.type || 'Normal',
      category: value.category || 'Physical',
      power: value.power || '-',
      accuracy: value.accuracy || '-',
      pp: value.pp || 0,
      priority: value.priority || 0,
      effectChance: value.effectChance || 0,
      description: value.description || value.desc || 'No description available.',
      target: value.target || 'Selected target',
      flags: value.flags || []
    });
  }
  
  console.log(`✅ ${moves.length} movimientos convertidos\n`);
  
  // Generar archivo TypeScript
  console.log('📝 Generando archivo TypeScript...');
  
  const output = `// Datos importados de Elite Redux
// Generado automáticamente desde gameDataVVanilla.json
// Fecha: ${new Date().toISOString()}

import { Pokemon, Ability, Move } from './mockData';

export const ELITE_REDUX_POKEMON: Pokemon[] = ${JSON.stringify(convertedPokemon, null, 2)};

export const ELITE_REDUX_ABILITIES: Ability[] = ${JSON.stringify(abilities, null, 2)};

export const ELITE_REDUX_MOVES: Move[] = ${JSON.stringify(moves, null, 2)};

// Estadísticas
export const ELITE_REDUX_STATS = {
  pokemonCount: ${convertedPokemon.length},
  abilitiesCount: ${abilities.length},
  movesCount: ${moves.length},
  generationDate: '${new Date().toISOString()}'
};
`;
  
  // Crear directorio si no existe
  const outputDir = path.dirname(OUTPUT_FILE);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  // Escribir archivo
  fs.writeFileSync(OUTPUT_FILE, output);
  console.log(`✅ Archivo generado: ${OUTPUT_FILE}\n`);
  
  // Resumen
  console.log('📊 RESUMEN DE CONVERSIÓN:');
  console.log('  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`  🎮 Pokémon:     ${convertedPokemon.length}`);
  console.log(`  ⚡ Habilidades: ${abilities.length}`);
  console.log(`  ⚔️  Movimientos:  ${moves.length}`);
  console.log('  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  
  console.log('✨ ¡Conversión completada exitosamente!\n');
  console.log('📖 PRÓXIMOS PASOS:');
  console.log('  1. Revisa el archivo generado en:', OUTPUT_FILE);
  console.log('  2. Importa los datos en tu componente:');
  console.log('     import { ELITE_REDUX_POKEMON } from "./data/eliteReduxData";');
  console.log('  3. Reemplaza mockData con los datos reales\n');
}

// Ejecutar
try {
  convertData();
} catch (error) {
  console.error('❌ Error durante la conversión:', error.message);
  console.error(error.stack);
  process.exit(1);
}
