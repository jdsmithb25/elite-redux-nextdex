#!/usr/bin/env node

/**
 * Script para extraer habilidades y movimientos desde los datos de Pokémon
 * Crea archivos con nombres genéricos basados en los IDs encontrados
 */

const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '../gameDataVVanilla.json');
const OUTPUT_DIR = path.join(__dirname, '../src/app/data');

console.log('🔧 Extrayendo habilidades y movimientos desde datos de Pokémon...\n');

// Leer datos
const gameData = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
const species = gameData.species || [];

// Sets para almacenar IDs únicos
const abilityIds = new Set();
const moveIds = new Set();

// Mapas para almacenar información adicional
const moveTypes = new Map(); // moveId -> tipo
const moveCategories = new Map(); // moveId -> categoría

console.log('📊 Analizando Pokémon para extraer IDs...');

// Extraer IDs de habilidades y movimientos
species.forEach((pokemon) => {
  // Habilidades normales
  if (pokemon.stats?.abis) {
    pokemon.stats.abis.forEach(id => {
      if (id > 0) abilityIds.add(id);
    });
  }

  // Habilidades innatas
  if (pokemon.stats?.inns) {
    pokemon.stats.inns.forEach(id => {
      if (id > 0) abilityIds.add(id);
    });
  }

  // Movimientos por nivel
  if (pokemon.levelUpMoves) {
    pokemon.levelUpMoves.forEach(lm => {
      if (lm.id > 0) moveIds.add(lm.id);
    });
  }

  // Movimientos TM/HM
  if (pokemon.TMHMMoves) {
    pokemon.TMHMMoves.forEach(id => {
      if (id > 0) moveIds.add(id);
    });
  }

  // Movimientos tutor
  if (pokemon.tutor) {
    pokemon.tutor.forEach(id => {
      if (id > 0) moveIds.add(id);
    });
  }

  // Movimientos huevo
  if (pokemon.eggMoves) {
    pokemon.eggMoves.forEach(id => {
      if (id > 0) moveIds.add(id);
    });
  }
});

console.log(`   ✅ ${abilityIds.size} habilidades únicas encontradas`);
console.log(`   ✅ ${moveIds.size} movimientos únicos encontrados\n`);

// Crear datos de habilidades
console.log('⚡ Generando archivo de habilidades...');
const abilitiesData = Array.from(abilityIds).sort((a, b) => a - b).map(id => ({
  id,
  name: `Ability ${id}`,
  description: `This is ability #${id} from Elite Redux. Description not available yet.`,
  effect: `Effect of ability #${id}.`
}));

const abilitiesTS = `// ⚡ HABILIDADES DE ELITE REDUX
// Generado desde IDs encontrados en datos de Pokémon
// Total: ${abilitiesData.length} habilidades
// Fecha: ${new Date().toISOString()}
// NOTA: Los nombres y descripciones son genéricos. Se necesitan datos adicionales del repositorio.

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

fs.writeFileSync(path.join(OUTPUT_DIR, 'abilities.ts'), abilitiesTS);
console.log(`   ✅ ${abilitiesData.length} habilidades generadas\n`);

// Crear datos de movimientos
console.log('⚔️  Generando archivo de movimientos...');
const movesData = Array.from(moveIds).sort((a, b) => a - b).map(id => ({
  id,
  name: `Move ${id}`,
  type: 'Normal',
  category: 'Status',
  power: 0,
  accuracy: 100,
  pp: 10,
  priority: 0,
  effectChance: 0,
  description: `This is move #${id} from Elite Redux. Description not available yet.`,
  target: 'Selected Target',
  flags: []
}));

const movesTS = `// ⚔️ MOVIMIENTOS DE ELITE REDUX
// Generado desde IDs encontrados en datos de Pokémon
// Total: ${movesData.length} movimientos
// Fecha: ${new Date().toISOString()}
// NOTA: Los nombres y descripciones son genéricos. Se necesitan datos adicionales del repositorio.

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

fs.writeFileSync(path.join(OUTPUT_DIR, 'moves.ts'), movesTS);
console.log(`   ✅ ${movesData.length} movimientos generados\n`);

console.log('============================================');
console.log('✅ EXTRACCIÓN COMPLETADA\n');
console.log('📊 Resumen:');
console.log(`   - Habilidades: ${abilitiesData.length}`);
console.log(`   - Movimientos: ${movesData.length}`);
console.log('\n⚠️  NOTA IMPORTANTE:');
console.log('   Los nombres y descripciones son genéricos (ej: "Ability 1", "Move 23")');
console.log('   Los datos completos requieren archivos adicionales del repositorio');
console.log('   que no están disponibles públicamente en formato JSON.');
console.log('============================================\n');
