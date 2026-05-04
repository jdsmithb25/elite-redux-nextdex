# 🚀 Cómo Cargar TODOS los Datos de Elite Redux

## 📋 Instrucciones Rápidas

### Paso 1: Ejecutar el Script de Carga

```bash
npm run load-data
```

Este comando único hace todo automáticamente:
- ✅ Descarga `gameDataVVanilla.json` desde el repositorio oficial
- ✅ Extrae TODOS los Pokémon (~1000+) con sus ubicaciones, habilidades e innates
- ✅ Extrae TODAS las habilidades (~307+)
- ✅ Extrae TODOS los movimientos (~826+)
- ✅ Genera archivos TypeScript listos para usar

### Paso 2: Archivos Generados

Después de ejecutar el script, encontrarás estos nuevos archivos en `src/app/data/`:

- 📄 `pokemon.ts` - Todos los Pokémon con datos completos
- 📄 `abilities.ts` - Todas las habilidades
- 📄 `moves.ts` - Todos los movimientos

### Paso 3: Usar los Datos en la Aplicación

Los datos ya están listos para usar. La aplicación se actualizará automáticamente para mostrar:
- 🎮 **Todos los Pokémon** con sus stats, tipos, habilidades e innates
- ⚡ **Todas las habilidades** con descripciones completas
- ⚔️ **Todos los movimientos** con stats y efectos

---

## 📖 Información Detallada

### ¿De dónde vienen los datos?

**Fuente Oficial:** https://github.com/ForwardFeed/ER-nextdex

Todos los datos provienen **exclusivamente** del repositorio oficial de Elite Redux:
- ✅ NO usa PokeAPI
- ✅ NO usa datos de otras fuentes
- ✅ Solo usa el archivo oficial `gameDataVVanilla.json`

### Estructura de Datos

#### Pokémon
```typescript
{
  id: number;           // Número de Pokédex
  name: string;         // Nombre del Pokémon
  types: string[];      // Tipos elementales
  abilities: string[];  // Habilidades normales
  innates: string[];    // Habilidades innatas (exclusivas de Elite Redux)
  baseStats: {...};     // HP, Atk, Def, SpA, SpD, Spe
  locations: string[];  // Dónde encontrar el Pokémon
  moves: {...};         // Movimientos por nivel, TM, tutor, egg
  // ... más datos
}
```

#### Habilidades
```typescript
{
  id: number;
  name: string;
  description: string;
  effect: string;
}
```

#### Movimientos
```typescript
{
  id: number;
  name: string;
  type: string;
  category: "Physical" | "Special" | "Status";
  power: number;
  accuracy: number;
  pp: number;
  priority: number;
  description: string;
  // ... más datos
}
```

---

## 🔧 Solución de Problemas

### Error: "No se puede descargar el archivo"

**Causa:** Problemas de conexión a internet

**Solución:**
```bash
# Descargar manualmente
curl -o gameDataVVanilla.json https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/out/gameDataVVanilla.json

# Luego ejecutar el script de nuevo
npm run load-data
```

### Error: "Cannot find module"

**Causa:** Los archivos no se generaron correctamente

**Solución:**
```bash
# Verificar que el archivo JSON existe
ls gameDataVVanilla.json

# Ejecutar el script de nuevo
npm run load-data
```

### Los datos no aparecen en la app

**Causa:** La app está usando los datos antiguos de `mockData.ts`

**Solución:** Los nuevos archivos se generan como `pokemon.ts`, `abilities.ts` y `moves.ts`. Para usarlos, actualiza las importaciones en `App.tsx`:

```typescript
// Cambiar de:
import { POKEMON_DATA, ABILITIES_DATA, MOVES_DATA } from "./data/mockData";

// A:
import { POKEMON_DATA } from "./data/pokemon";
import { ABILITIES_DATA } from "./data/abilities";
import { MOVES_DATA } from "./data/moves";
```

---

## 📲 Convertir a APK para Android

### Opción 1: PWA (Recomendado - Más Fácil)

1. Abre la aplicación en Chrome Android
2. Menú (⋮) → "Instalar aplicación"
3. ¡Listo! La app aparecerá en tu pantalla de inicio

### Opción 2: APK con Capacitor (Para Desarrolladores)

```bash
# Instalar Capacitor
npm install @capacitor/core @capacitor/cli @capacitor/android

# Inicializar
npx cap init

# Compilar app web
npm run build

# Agregar Android
npx cap add android

# Sincronizar
npx cap sync

# Abrir en Android Studio
npx cap open android

# En Android Studio:
# Build → Build Bundle(s) / APK(s) → Build APK(s)
```

El APK se guardará en: `android/app/build/outputs/apk/debug/app-debug.apk`

### Opción 3: PWA Builder (Más Fácil que Capacitor)

1. Visita https://www.pwabuilder.com/
2. Ingresa la URL de tu app (debe ser HTTPS)
3. Haz clic en "Build"
4. Descarga el paquete Android
5. ¡Listo! Tienes tu APK

**Más información:** Ve a la pestaña "📲 APK Instructions" en la aplicación para instrucciones detalladas paso a paso.

---

## ✅ Verificación

Después de ejecutar `npm run load-data`, verifica que todo funcionó:

```bash
# Verificar archivos generados
ls -lh src/app/data/

# Deberías ver:
# pokemon.ts     (~XXX KB)
# abilities.ts   (~200 KB)
# moves.ts       (~500 KB)
# mockData.ts    (archivo original)
```

---

## 📊 Estadísticas Esperadas

Después de cargar los datos:

| Categoría | Cantidad | Tamaño Archivo |
|-----------|----------|----------------|
| **Pokémon** | ~1000+ | Variable |
| **Habilidades** | ~307+ | ~200 KB |
| **Movimientos** | ~826+ | ~500 KB |

---

## 🎯 Características Especiales de Elite Redux

### Sistema de Innates

Elite Redux tiene un sistema único de **habilidades innatas** (Innates) que NO existe en Pokémon vanilla:

- ✨ Cada Pokémon puede tener habilidades normales + innates
- 💪 Los innates son habilidades pasivas adicionales
- 🔥 Hacen el juego más estratégico y profundo

**Ejemplo:**
```
Bulbasaur:
  Abilities: Chloroplast, Pastel Veil, Chlorophyll
  Innates: Overgrow, Thick Fat, Poison Absorb
```

### Datos Exclusivos

Esta Pokédex incluye:
- ✅ Stats base modificados de Elite Redux
- ✅ Habilidades exclusivas del hack
- ✅ Movimientos únicos de Elite Redux
- ✅ Ubicaciones específicas del hack
- ✅ Evoluciones modificadas

---

## 🌐 Funcionamiento Offline

### Primera Carga
- Requiere internet para descargar sprites de Pokémon
- Los sprites se cachean automáticamente

### Después de la Primera Carga
- ✅ 100% offline
- ✅ No requiere internet
- ✅ Todos los datos están embebidos en la app
- ✅ Los sprites están en caché

---

## 🤝 Contribuir

Si encuentras errores en los datos:
1. Reporta el issue en el repositorio original: https://github.com/ForwardFeed/ER-nextdex
2. Los datos se actualizan automáticamente cuando ejecutas `npm run load-data`

---

## 📚 Documentación Adicional

- `ELITE_REDUX_DATA_GUIDE.md` - Guía detallada de estructura de datos
- `INSTALL_COMPLETE_DATA.md` - Guía paso a paso completa
- `DATA_IMPORT_GUIDE.md` - Guía técnica de importación

---

## 🎉 ¡Listo!

Después de seguir estas instrucciones, tendrás una Pokédex offline completa con:
- 🎮 Todos los Pokémon de Elite Redux
- ⚡ Todas las habilidades
- ⚔️ Todos los movimientos
- 📲 Opción de instalar como APK en Android

**¡Disfruta tu aventura en Elite Redux!** 🚀
