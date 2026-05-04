# Guía de Importación de Datos para Elite Redux NextDex

Esta guía explica cómo reemplazar los datos de muestra con los datos reales de Elite Redux.

## Estructura de Datos Actual

La aplicación utiliza datos almacenados en `/src/app/data/mockData.ts`. Este archivo contiene:

- **POKEMON_DATA**: Array de especies de Pokémon
- **ABILITIES_DATA**: Array de habilidades
- **MOVES_DATA**: Array de movimientos
- **TRAINERS_DATA**: Array de entrenadores
- **TYPE_COLORS**: Mapa de colores para tipos
- **TYPE_EFFECTIVENESS**: Tabla de efectividad de tipos

## Interfaces TypeScript

### Pokemon Interface
```typescript
interface Pokemon {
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
```

### Ability Interface
```typescript
interface Ability {
  id: number;
  name: string;
  description: string;
  effect: string;
}
```

### Move Interface
```typescript
interface Move {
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
```

### Trainer Interface
```typescript
interface Trainer {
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
```

## Cómo Reemplazar los Datos

### Opción 1: Script de Conversión (Recomendado)

Si los datos de Elite Redux están en formato JSON o similar:

1. Crea un script de conversión en `/scripts/convertData.js`
2. Convierte los datos del repositorio ER-nextdex al formato esperado
3. Ejecuta el script para generar el archivo `mockData.ts`

Ejemplo de script:
```javascript
const fs = require('fs');
const path = require('path');

// Lee datos del repositorio ER-nextdex
const sourceData = require('./source/elite-redux-data.json');

// Convierte al formato esperado
const pokemonData = sourceData.pokemon.map(p => ({
  id: p.id,
  name: p.name,
  types: p.types,
  // ... mapea todos los campos
}));

// Guarda en mockData.ts
const output = `
export const POKEMON_DATA = ${JSON.stringify(pokemonData, null, 2)};
// ... otros exports
`;

fs.writeFileSync(
  path.join(__dirname, '../src/app/data/mockData.ts'),
  output
);
```

### Opción 2: Manual

1. Abre `/src/app/data/mockData.ts`
2. Reemplaza los arrays de datos:
   - `POKEMON_DATA`
   - `ABILITIES_DATA`
   - `MOVES_DATA`
   - `TRAINERS_DATA`
3. Asegúrate de que cada objeto siga el formato de las interfaces

### Opción 3: Archivo Separado

Para mantener los datos separados del código:

1. Crea archivos JSON en `/src/app/data/`:
   - `pokemon.json`
   - `abilities.json`
   - `moves.json`
   - `trainers.json`

2. Modifica `mockData.ts` para importarlos:
```typescript
import pokemonData from './pokemon.json';
import abilitiesData from './abilities.json';
import movesData from './moves.json';
import trainersData from './trainers.json';

export const POKEMON_DATA: Pokemon[] = pokemonData;
export const ABILITIES_DATA: Ability[] = abilitiesData;
export const MOVES_DATA: Move[] = movesData;
export const TRAINERS_DATA: Trainer[] = trainersData;
```

## Datos del Repositorio Elite Redux

Los datos originales del repositorio https://github.com/ForwardFeed/ER-nextdex probablemente están en:

- `/static/js/data/` - Archivos de datos JavaScript
- `/out/` - Datos exportados
- Archivos JSON en la raíz o subcarpetas

### Pasos para Extraer Datos

1. Clona el repositorio:
```bash
git clone https://github.com/ForwardFeed/ER-nextdex.git
cd ER-nextdex
```

2. Busca los archivos de datos:
```bash
find . -name "*.json" -o -name "*data*.js"
```

3. Examina la estructura de los datos
4. Crea un script de conversión basado en la estructura encontrada

## Sprites de Pokémon

Los sprites deben ser agregados en `/public/sprites/` con el formato:
- `001.png` para Bulbasaur
- `002.png` para Ivysaur
- etc.

O actualiza el campo `sprite` en cada Pokémon para apuntar a la URL correcta.

## Validación de Datos

Después de importar los datos, verifica:

1. **Tipos**: Todos los tipos existen en `TYPE_COLORS`
2. **Referencias**: Los nombres de movimientos, habilidades y Pokémon coinciden entre sí
3. **Estadísticas**: Los valores son numéricos y positivos
4. **Formato**: Todos los objetos siguen las interfaces TypeScript

## Testing

Ejecuta la aplicación localmente para probar:

```bash
npm run dev
```

Verifica:
- ✓ Todas las species se muestran correctamente
- ✓ Los filtros funcionan
- ✓ La búsqueda encuentra resultados
- ✓ Los detalles se muestran completos
- ✓ No hay errores en la consola

## Ejemplo de Conversión

Si tienes un Pokémon en este formato:
```json
{
  "num": 1,
  "species": "Bulbasaur",
  "baseStats": {"hp": 45, "atk": 49, "def": 49, "spa": 65, "spd": 65, "spe": 45}
}
```

Conviértelo a:
```typescript
{
  id: 1,
  name: "Bulbasaur",
  types: ["Grass", "Poison"],
  abilities: ["Overgrow", "Chlorophyll"],
  innates: ["Thick Fat"],
  baseStats: { hp: 45, atk: 49, def: 49, spa: 65, spd: 65, spe: 45 },
  sprite: "001",
  description: "...",
  // ... resto de campos
}
```

## Troubleshooting

### Error: "Type 'X' is not assignable to type 'Y'"
- Verifica que todos los campos obligatorios estén presentes
- Revisa que los tipos de datos coincidan (string, number, array, etc.)

### Los Pokémon no se muestran
- Verifica la consola del navegador por errores
- Asegúrate de que `POKEMON_DATA` sea un array válido
- Confirma que los IDs sean únicos

### Los sprites no aparecen
- Verifica que los archivos existan en `/public/sprites/`
- Confirma que el campo `sprite` tenga el valor correcto
- Revisa el componente `PokemonCard` para ver cómo se construye la URL

## Contacto y Soporte

Para más ayuda, consulta:
- Repositorio original: https://github.com/ForwardFeed/ER-nextdex
- Documentación de Elite Redux

---

**Nota**: Esta aplicación está diseñada para funcionar completamente offline una vez que los datos están embebidos. No requiere conexión a internet para funcionar.
