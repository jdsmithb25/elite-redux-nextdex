# Guía para Importar Datos de Elite Redux

Este documento describe cómo extraer e importar los datos reales del repositorio de Elite Redux al proyecto ER Next Dex.

## Fuente de Datos

**Repositorio:** https://github.com/ForwardFeed/ER-nextdex  
**Archivo Principal:** `out/gameDataVVanilla.json` (1.3 MB con todos los datos del juego)

## Estructura del Repositorio

```
ER-nextdex/
├── out/
│   └── gameDataVVanilla.json    # Datos compilados completos
├── src/
│   ├── species/                  # Definiciones de Pokémon
│   │   ├── species.ts           # Parser principal
│   │   ├── base_stats.ts        # Stats base
│   │   ├── evolutions.ts        # Evoluciones
│   │   ├── level_up_learnsets.ts # Movimientos por nivel
│   │   └── pokedex.ts           # Descripciones Pokédex
│   ├── abilities.ts             # Habilidades
│   ├── moves.ts                 # Movimientos
│   └── trainers/                # Datos de entrenadores
└── static/
    └── sprites/                 # Sprites de Pokémon
```

## Pasos para Importar Datos

### 1. Descargar el Archivo de Datos Principal

El archivo `out/gameDataVVanilla.json` contiene todos los datos compilados del juego:

```bash
# Descargar usando wget
wget https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/out/gameDataVVanilla.json

# O con curl
curl -o gameDataVVanilla.json https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/out/gameDataVVanilla.json
```

### 2. Estructura del Archivo JSON

El archivo contiene un objeto con las siguientes propiedades:

```typescript
{
  species: Pokemon[],       // Todos los Pokémon del juego
  abilities: Map<string, Ability>,  // Todas las habilidades
  moves: Map<string, Move>,         // Todos los movimientos
  trainers: Trainer[],              // Todos los entrenadores
  locations: Location[]             // Localizaciones del juego
}
```

### 3. Formato de Datos de Pokémon en Elite Redux

Según los datos del repositorio, cada Pokémon tiene esta estructura:

```typescript
{
  NAME: "SPECIES_BULBASAUR",       // ID interno
  name: "Bulbasaur",               // Nombre visible
  baseStats: {
    baseHP: number,
    baseAttack: number,
    baseDefense: number,
    baseSpeed: number,
    baseSpAttack: number,
    baseSpDefense: number,
    types: ["Grass", "Poison"],
    abilities: ["ABILITY_CHLOROPLAST", "ABILITY_PASTEL_VEIL", "ABILITY_CHLOROPHYLL"],
    innates: ["ABILITY_OVERGROW", "ABILITY_THICK_FAT", "ABILITY_POISON_ABSORB"],
    genderRatio: number,            // 0-254 (254 = 50/50)
    eggGroup: string[],
    bodyColor: string,
    catchRate: number,
    expYield: number,
    evYield_HP: number,
    evYield_Attack: number,
    // ... más EVs
  },
  evolutions: [{
    kind: "EVO_LEVEL",
    specifier: "16",
    into: "SPECIES_IVYSAUR"
  }],
  levelUpMoves: [{
    level: number,
    move: "MOVE_NAME"
  }],
  tutorMoves: string[],
  TMHMMoves: string[],
  eggMoves: string[],
  forms: string[],                  // Formas alternativas
  dex: {
    id: number,                     // Número Pokédex Nacional
    desc: string,                   // Descripción Pokédex
    hw: [number, number]            // [altura, peso]
  }
}
```

### 4. Diferencias Clave de Elite Redux vs Vanilla

#### Habilidades Normales vs Innates

Elite Redux tiene un sistema único de habilidades:

- **Abilities (Habilidades normales)**: Pueden cambiar con Ability Capsule
- **Innates (Innatas)**: Siempre activas, no se pueden cambiar

**Ejemplo - Bulbasaur:**
```
Abilities: Chloroplast, Pastel Veil, Chlorophyll
Innates: Overgrow, Thick Fat, Poison Absorb
```

#### Nuevas Habilidades de Elite Redux

El juego incluye habilidades completamente nuevas:
- **Chloroplast**: Nueva habilidad exclusiva de Elite Redux
- **Pastel Veil**: Adaptada para Elite Redux
- **Thick Fat**: Como innate en vez de habilidad normal

### 5. Script de Conversión

Crea un script Node.js para convertir los datos:

```javascript
// scripts/import-elite-redux-data.js
const fs = require('fs');

// Leer el archivo JSON
const gameData = JSON.parse(fs.readFileSync('gameDataVVanilla.json', 'utf8'));

// Convertir formato
const convertedPokemon = gameData.species
  .filter(p => p.dex.id > 0) // Solo Pokémon con número Pokédex
  .map(p => ({
    id: p.dex.id,
    name: p.name,
    types: p.baseStats.types,
    abilities: p.baseStats.abilities.map(cleanAbilityName),
    innates: p.baseStats.innates.map(cleanAbilityName),
    baseStats: {
      hp: p.baseStats.baseHP,
      atk: p.baseStats.baseAttack,
      def: p.baseStats.baseDefense,
      spa: p.baseStats.baseSpAttack,
      spd: p.baseStats.baseSpDefense,
      spe: p.baseStats.baseSpeed,
    },
    sprite: String(p.dex.id).padStart(3, '0'),
    description: p.dex.desc,
    height: `${(p.dex.hw[0] / 10).toFixed(1)} m`,
    weight: `${(p.dex.hw[1] / 10).toFixed(1)} kg`,
    color: p.baseStats.bodyColor,
    evolutions: p.evolutions.map(e => ({
      name: cleanSpeciesName(e.into),
      method: formatEvolutionMethod(e)
    })),
    moves: {
      levelUp: p.levelUpMoves.map(m => ({
        level: m.level,
        move: cleanMoveName(m.move)
      })),
      tm: p.TMHMMoves.map(cleanMoveName),
      tutor: p.tutorMoves.map(cleanMoveName),
      egg: p.eggMoves.map(cleanMoveName)
    }
  }));

// Funciones auxiliares
function cleanAbilityName(name) {
  return name.replace('ABILITY_', '').replace(/_/g, ' ')
    .split(' ').map(w => w.charAt(0) + w.slice(1).toLowerCase()).join(' ');
}

function cleanMoveName(name) {
  return name.replace('MOVE_', '').replace(/_/g, ' ')
    .split(' ').map(w => w.charAt(0) + w.slice(1).toLowerCase()).join(' ');
}

function cleanSpeciesName(name) {
  return name.replace('SPECIES_', '').replace(/_/g, ' ')
    .split(' ').map(w => w.charAt(0) + w.slice(1).toLowerCase()).join(' ');
}

function formatEvolutionMethod(evo) {
  if (evo.kind.includes('LEVEL')) {
    return `Level ${evo.specifier}`;
  }
  if (evo.kind.includes('ITEM')) {
    return `Use ${cleanMoveName(evo.specifier)}`;
  }
  if (evo.kind.includes('TRADE')) {
    return 'Trade';
  }
  return evo.kind;
}

// Guardar resultado
fs.writeFileSync(
  'src/app/data/eliteReduxData.ts',
  `export const POKEMON_DATA = ${JSON.stringify(convertedPokemon, null, 2)};\n`
);

console.log(`✅ Importados ${convertedPokemon.length} Pokémon`);
```

### 6. Ejecutar la Importación

```bash
# 1. Descargar datos
wget https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/out/gameDataVVanilla.json

# 2. Ejecutar script de conversión
node scripts/import-elite-redux-data.js

# 3. Reemplazar los datos mock
# El archivo generado estará en src/app/data/eliteReduxData.ts
```

### 7. Descargar Sprites

Los sprites están en el repositorio en `static/sprites/`:

```bash
# Descargar todos los sprites
mkdir -p public/sprites
cd public/sprites

# Usar la API de GitHub para listar archivos
# Luego descargar cada sprite con wget o curl
```

## Ejemplo de Datos Reales de Elite Redux

### Bulbasaur (Confirmado)

```typescript
{
  id: 1,
  name: "Bulbasaur",
  types: ["Grass", "Poison"],
  abilities: ["Chloroplast", "Pastel Veil", "Chlorophyll"],
  innates: ["Overgrow", "Thick Fat", "Poison Absorb"],
  baseStats: { 
    hp: 45,    // Puede estar modificado en Elite Redux
    atk: 49,
    def: 49,
    spa: 65,
    spd: 65,
    spe: 45
  }
}
```

## Habilidades Nuevas de Elite Redux

Algunas habilidades son exclusivas o modificadas en Elite Redux:

1. **Chloroplast** - Habilidad nueva de Elite Redux
2. **Pastel Veil** - Adaptada para el balance del hack
3. Y muchas más...

## Notas Importantes

1. **Tamaño del Archivo**: El archivo gameDataVVanilla.json es de 1.3 MB
2. **Formato de Nombres**: Los nombres internos usan el prefijo `SPECIES_`, `ABILITY_`, `MOVE_`
3. **Stats Modificadas**: Elite Redux modifica las stats base de muchos Pokémon
4. **Nuevos Movimientos**: El hack incluye movimientos personalizados
5. **Sistema de Innates**: Es único de Elite Redux, no existe en Pokémon vanilla

## Recursos Adicionales

- **Sitio web oficial de ER Next Dex**: Para ver cómo se muestran los datos
- **Repositorio Elite Redux**: https://github.com/Elite-Redux/elite-redux
- **Documentación de cambios**: Buscar changelog en el repositorio

## Solución de Problemas

### El archivo JSON es muy grande

Si tienes problemas de memoria al procesar el archivo:

```javascript
// Usar streaming para archivos grandes
const stream = require('stream');
const { createReadStream } = require('fs');
const { chain } = require('stream-chain');
const { parser } = require('stream-json');
const { streamArray } = require('stream-json/streamers/StreamArray');

// Procesar en chunks
```

### Sprites faltantes

Si faltan sprites, puedes usar sprites de Pokémon Showdown como fallback:
```
https://play.pokemonshowdown.com/sprites/gen5/[nombre].png
```

---

**Última actualización**: Basado en el commit 7ef48d220 del repositorio ER-nextdex
