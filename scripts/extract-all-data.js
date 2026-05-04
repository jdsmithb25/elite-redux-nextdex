#!/usr/bin/env node

/**
 * Script para extraer TODAS las habilidades y movimientos de Elite Redux
 * Fuente: gameDataVVanilla.json del repositorio oficial
 */

const fs = require('fs');
const path = require('path');

const INPUT_FILE = path.join(__dirname, '../gameDataVVanilla.json');
const OUTPUT_DIR = path.join(__dirname, '../src/app/data');
const ABILITIES_OUTPUT = path.join(OUTPUT_DIR, 'abilities.ts');
const MOVES_OUTPUT = path.join(OUTPUT_DIR, 'moves.ts');

// Verificar que existe el archivo de datos
if (!fs.existsSync(INPUT_FILE)) {
  console.error('❌ Error: No se encuentra gameDataVVanilla.json');
  console.error('📥 Ejecuta primero: node scripts/download-er-data.js\n');
  process.exit(1);
}

console.log('🔄 Extrayendo datos de Elite Redux...\n');

// Leer datos
const gameData = JSON.parse(fs.readFileSync(INPUT_FILE, 'utf-8'));

// ========================================
// EXTRAER HABILIDADES
// ========================================
console.log('⚡ Procesando habilidades...');

const abilities = gameData.abilities || [];
const abilitiesData = abilities.map((ability, index) => {
  // Limpiar nombre
  const name = ability.name || `Ability_${index}`;
  
  // Obtener descripción
  const description = ability.description || ability.effect || 'No description available.';
  
  // Efecto detallado
  const effect = ability.effect || description;
  
  return {
    id: index + 1,
    name: name,
    description: description.replace(/\n/g, ' ').trim(),
    effect: effect.replace(/\n/g, ' ').trim()
  };
});

console.log(`   ✅ ${abilitiesData.length} habilidades extraídas`);

// ========================================
// EXTRAER MOVIMIENTOS
// ========================================
console.log('⚔️  Procesando movimientos...');

const moves = gameData.moves || [];
const movesData = moves.map((move, index) => {
  const name = move.name || `Move_${index}`;
  
  // Tipo
  const type = move.type || 'Normal';
  
  // Categoría
  let category = 'Status';
  if (move.category === 'PHYSICAL' || move.category === 'Physical') {
    category = 'Physical';
  } else if (move.category === 'SPECIAL' || move.category === 'Special') {
    category = 'Special';
  }
  
  // Poder
  const power = move.power || (category === 'Status' ? 0 : 0);
  
  // Precisión
  const accuracy = move.accuracy || 100;
  
  // PP
  const pp = move.pp || 10;
  
  // Prioridad
  const priority = move.priority || 0;
  
  // Probabilidad de efecto
  const effectChance = move.effectChance || move.secondaryEffectChance || 0;
  
  // Descripción
  const description = move.description || move.effect || 'No description available.';
  
  // Target
  const target = move.target || 'Selected Target';
  
  // Flags
  const flags = [];
  if (move.flags) {
    if (move.flags.contact) flags.push('Contact');
    if (move.flags.protect) flags.push('Protect');
    if (move.flags.mirror) flags.push('Mirror Move');
    if (move.flags.punch) flags.push('Punch');
    if (move.flags.sound) flags.push('Sound');
    if (move.flags.bite) flags.push('Bite');
    if (move.flags.powder) flags.push('Powder');
  }
  
  return {
    id: index + 1,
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
});

console.log(`   ✅ ${movesData.length} movimientos extraídos\n`);

// ========================================
// GENERAR ARCHIVO DE HABILIDADES
// ========================================
console.log('📝 Generando archivo de habilidades...');

const abilitiesTS = `// ⚡ HABILIDADES DE ELITE REDUX
// Generado automáticamente desde gameDataVVanilla.json
// Total: ${abilitiesData.length} habilidades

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

fs.writeFileSync(ABILITIES_OUTPUT, abilitiesTS);
console.log(`   ✅ ${ABILITIES_OUTPUT}`);

// ========================================
// GENERAR ARCHIVO DE MOVIMIENTOS
// ========================================
console.log('📝 Generando archivo de movimientos...');

const movesTS = `// ⚔️ MOVIMIENTOS DE ELITE REDUX
// Generado automáticamente desde gameDataVVanilla.json
// Total: ${movesData.length} movimientos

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

fs.writeFileSync(MOVES_OUTPUT, movesTS);
console.log(`   ✅ ${MOVES_OUTPUT}\n`);

// ========================================
// RESUMEN
// ========================================
console.log('📊 Resumen de extracción:');
console.log(`   - Habilidades: ${abilitiesData.length}`);
console.log(`   - Movimientos: ${movesData.length}`);
console.log(`   - Archivos generados: 2\n`);

console.log('✨ Top 10 Habilidades:');
abilitiesData.slice(0, 10).forEach(a => {
  console.log(`   ${a.id}. ${a.name}`);
});

console.log('\n⚔️  Top 10 Movimientos:');
movesData.slice(0, 10).forEach(m => {
  console.log(`   ${m.id}. ${m.name} (${m.type}, ${m.category}, ${m.power} power)`);
});

console.log('\n🎉 ¡Extracción completada!');
console.log('📂 Archivos generados en: src/app/data/\n');
console.log('🚀 Próximo paso: Actualizar mockData.ts para importar estos archivos\n');
