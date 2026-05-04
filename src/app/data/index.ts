// 🔧 Importador Dinámico de Datos de Elite Redux
// Este módulo carga automáticamente los datos generados por npm run load-data
// Si los archivos no existen, usa datos de ejemplo

import {
  type Pokemon as SamplePokemon,
  type Ability as SampleAbility,
  type Move as SampleMove,
  type Trainer as SampleTrainer,
  POKEMON_DATA as SAMPLE_POKEMON,
  ABILITIES_DATA as SAMPLE_ABILITIES,
  MOVES_DATA as SAMPLE_MOVES,
  TRAINERS_DATA as SAMPLE_TRAINERS,
  TYPE_COLORS,
  TYPE_EFFECTIVENESS
} from './mockData';

// Importar datos generados (archivos creados por pnpm run load-data)
import { POKEMON_DATA as GENERATED_POKEMON, type Pokemon } from './pokemon';
import { ABILITIES_DATA as GENERATED_ABILITIES, type Ability } from './abilities';
import { MOVES_DATA as GENERATED_MOVES, type Move } from './moves';
import { TRAINERS_DATA as GENERATED_TRAINERS, type Trainer } from './trainers';

// Usar datos generados si existen, sino usar datos de ejemplo
export const POKEMON_DATA = GENERATED_POKEMON.length > 0 ? GENERATED_POKEMON : SAMPLE_POKEMON;
export const ABILITIES_DATA = GENERATED_ABILITIES.length > 0 ? GENERATED_ABILITIES : SAMPLE_ABILITIES;
export const MOVES_DATA = GENERATED_MOVES.length > 0 ? GENERATED_MOVES : SAMPLE_MOVES;
export const TRAINERS_DATA = GENERATED_TRAINERS.length > 0 ? GENERATED_TRAINERS : SAMPLE_TRAINERS;

// Mostrar información de carga en consola
if (GENERATED_POKEMON.length > 0 || GENERATED_ABILITIES.length > 0 || GENERATED_MOVES.length > 0) {
  console.log(`
✅ ================================================
✅ DATOS DE ELITE REDUX CARGADOS (v2.65beta)
✅ ================================================

📊 Estadísticas:
   Pokémon: ${POKEMON_DATA.length} especies (sin placeholder #0)
   Habilidades: ${ABILITIES_DATA.length} habilidades
   Movimientos: ${MOVES_DATA.length} movimientos
   Entrenadores: ${TRAINERS_DATA.length} entrenadores

📅 Última actualización: Elite Redux v2.65 beta
🎮 Fuente: github.com/ForwardFeed/ER-nextdex

✨ Características:
   - Nombres y descripciones reales de Elite Redux
   - Sprites correctos para todas las formas (Megas, etc.)
   - Áreas de encuentro para cada Pokémon
   - Equipos completos de entrenadores con EVs/IVs

================================================
  `);
} else {
  console.warn(`
⚠️ ================================================
⚠️ USANDO DATOS DE EJEMPLO (solo 6 Pokémon)
⚠️ ================================================

Para cargar TODOS los datos de Elite Redux:

1. Ejecuta en tu terminal:
   pnpm run load-data

2. Espera a que se descarguen y procesen los datos
   (Esto descargará ~1900 Pokémon, ~1000 habilidades y ~1000 movimientos)

3. Recarga la página

================================================
  `);
}

// Re-exportar tipos
export type { Pokemon, Ability, Move, Trainer };

// Re-exportar constantes
export { TYPE_COLORS, TYPE_EFFECTIVENESS };

// Función de utilidad para verificar estado de carga
export function getDataStatus() {
  return {
    stats: {
      pokemon: POKEMON_DATA.length,
      abilities: ABILITIES_DATA.length,
      moves: MOVES_DATA.length,
      trainers: TRAINERS_DATA.length,
    },
    usingGeneratedData: {
      pokemon: GENERATED_POKEMON.length > 0,
      abilities: GENERATED_ABILITIES.length > 0,
      moves: GENERATED_MOVES.length > 0,
    }
  };
}