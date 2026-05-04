# 📥 Guía Completa: Instalar Todos los Datos de Elite Redux

Esta guía te mostrará cómo importar **TODOS** los datos de Elite Redux: Pokémon, habilidades, movimientos y sprites.

## 🎯 Objetivo

Transformar esta aplicación de 28 Pokémon de muestra a **~1000 Pokémon completos** con:
- ✅ Sprites reales desde el repositorio oficial
- ✅ Todas las habilidades de Elite Redux (~300+)
- ✅ Todos los movimientos (~800+)
- ✅ Datos verificados del archivo oficial

---

## 📋 Prerrequisitos

```bash
# Node.js instalado (v14+)
node --version

# npm instalado
npm --version

# Conexión a internet (solo para descargar datos)
```

---

## 🚀 Paso 1: Descargar Datos Oficiales

### Opción A: Script Automático (Recomendado)

```bash
# Ejecutar script de descarga
node scripts/download-er-data.js
```

**Salida esperada:**
```
🔄 Descargando datos de Elite Redux...
📥 Fuente: https://raw.githubusercontent.com/.../gameDataVVanilla.json
💾 Destino: /ruta/gameDataVVanilla.json

📊 Descargando: 100% (1.34 MB)

✅ ¡Descarga completada!

📦 Contenido del archivo:
   - Pokémon: 1025
   - Habilidades: 307
   - Movimientos: 826
   - Tipos: 18
   - Items: 1500+
```

### Opción B: Descarga Manual

```bash
# Descargar con wget
wget https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/out/gameDataVVanilla.json

# O con curl
curl -o gameDataVVanilla.json https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/out/gameDataVVanilla.json
```

---

## ⚡ Paso 2: Extraer Habilidades y Movimientos

```bash
# Ejecutar script de extracción
node scripts/extract-all-data.js
```

**Este script genera:**
1. `src/app/data/abilities.ts` - ~307 habilidades
2. `src/app/data/moves.ts` - ~826 movimientos

**Salida esperada:**
```
🔄 Extrayendo datos de Elite Redux...

⚡ Procesando habilidades...
   ✅ 307 habilidades extraídas

⚔️  Procesando movimientos...
   ✅ 826 movimientos extraídos

📝 Generando archivo de habilidades...
   ✅ src/app/data/abilities.ts

📝 Generando archivo de movimientos...
   ✅ src/app/data/moves.ts

📊 Resumen de extracción:
   - Habilidades: 307
   - Movimientos: 826
   - Archivos generados: 2

✨ Top 10 Habilidades:
   1. Stench
   2. Drizzle
   3. Speed Boost
   ...

⚔️  Top 10 Movimientos:
   1. Pound (Normal, Physical, 40 power)
   2. Karate Chop (Fighting, Physical, 50 power)
   ...
```

---

## 🎮 Paso 3: Verificar Sprites

Los sprites se cargan automáticamente desde PokeAPI (fuente confiable):

```
Base URL: https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon
```

### Estructura de sprites:
```
sprites/
├── pokemon/     # Sprites normales
│   ├── 1.png    # Bulbasaur
│   ├── 2.png    # Ivysaur
│   └── ...
└── shiny/       # Sprites shiny
    ├── 1.png
    └── ...
```

**No requiere descarga manual** - Los sprites se cargan bajo demanda desde GitHub.

**Fuentes de sprites:**
1. **Principal**: PokeAPI (más confiable, siempre disponible)
2. **Alternativa**: ER-nextdex (para formas especiales si están disponibles)
3. **Fallback**: Placeholder emoji si todo falla

---

## 🔄 Paso 4: Actualizar la Aplicación

### 4.1 Verificar archivos generados

```bash
ls -lh src/app/data/

# Deberías ver:
# abilities.ts  (~200 KB)
# moves.ts      (~500 KB)
# mockData.ts   (existente)
```

### 4.2 Actualizar mockData.ts para usar datos completos

Abre `src/app/data/mockData.ts` y añade al inicio:

```typescript
// Importar habilidades y movimientos completos
import { ABILITIES_DATA } from './abilities';
import { MOVES_DATA } from './moves';

// Exportar para uso en la app
export { ABILITIES_DATA, MOVES_DATA };
```

### 4.3 Actualizar App.tsx

Abre `src/app/App.tsx` y modifica las importaciones:

```typescript
// ANTES
import {
  POKEMON_DATA,
  ABILITIES_DATA,  // Datos de muestra
  MOVES_DATA,      // Datos de muestra
  // ...
} from "./data/mockData";

// AHORA
import {
  POKEMON_DATA,
  // ...
} from "./data/mockData";

// Importar datos completos
import { ABILITIES_DATA } from "./data/abilities";
import { MOVES_DATA } from "./data/moves";
```

---

## 🎉 Paso 5: Probar la Aplicación

```bash
# Iniciar servidor de desarrollo
npm run dev
```

### Verificar:

1. **Habilidades**: 
   - Ve a la pestaña "Abilities"
   - Deberías ver ~307 habilidades
   - Busca "Chloroplast" (exclusiva de Elite Redux)

2. **Movimientos**:
   - Ve a la pestaña "Moves"
   - Deberías ver ~826 movimientos
   - Busca y filtra por tipo

3. **Sprites**:
   - Ve a la pestaña "Species"
   - Haz clic en Bulbasaur
   - Deberías ver el sprite real
   - Haz clic en ✨ para ver el shiny

---

## 📊 Resumen de Datos Cargados

Después de completar todos los pasos:

| Categoría | Cantidad | Fuente |
|-----------|----------|--------|
| **Pokémon** | 28 | Datos de muestra (mockData.ts) |
| **Habilidades** | 307+ | ✅ Datos oficiales de Elite Redux |
| **Movimientos** | 826+ | ✅ Datos oficiales de Elite Redux |
| **Sprites** | ~1000+ | ✅ Repositorio oficial (carga dinámica) |

---

## 🔮 Paso Opcional: Importar TODOS los Pokémon

Si quieres los ~1000 Pokémon completos:

```bash
# Ejecutar script de importación completa
node scripts/import-elite-redux-data.js
```

Este script:
- Lee `gameDataVVanilla.json`
- Convierte ~1000 Pokémon a formato TypeScript
- Genera `src/app/data/eliteReduxData.ts`

Luego actualiza `mockData.ts`:

```typescript
import { ELITE_REDUX_POKEMON } from './eliteReduxData';

// Reemplazar POKEMON_DATA
export const POKEMON_DATA = ELITE_REDUX_POKEMON;
```

📖 **Guía detallada**: Ver `ELITE_REDUX_DATA_GUIDE.md`

---

## 🐛 Solución de Problemas

### Error: "gameDataVVanilla.json no encontrado"

```bash
# Verificar que el archivo existe
ls gameDataVVanilla.json

# Si no existe, ejecutar:
node scripts/download-er-data.js
```

### Error: "Cannot find module 'abilities'"

```bash
# Verificar que se generaron los archivos
ls src/app/data/abilities.ts
ls src/app/data/moves.ts

# Si no existen:
node scripts/extract-all-data.js
```

### Sprites no cargan

**Causa**: El navegador no puede acceder a GitHub

**Soluciones**:
1. Verificar conexión a internet
2. Abrir DevTools (F12) → Console → ver errores
3. Los sprites tienen fallback automático a placeholder

**Solución alternativa** - Descargar sprites localmente:

```bash
# Crear directorio
mkdir -p public/sprites/pokemon

# Descargar sprites (ejemplo con wget)
for i in {1..151}; do
  id=$(printf "%03d" $i)
  wget "https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/static/sprites/pokemon/${id}.png" \
    -O "public/sprites/pokemon/${id}.png"
done
```

Luego actualizar `src/app/utils/sprites.ts`:

```typescript
// Usar sprites locales
const SPRITE_BASE_URL = '/sprites';
```

### Aplicación lenta con muchos datos

**Optimizaciones**:

1. **Paginación**: Limitar Pokémon mostrados por página
2. **Lazy loading**: Cargar datos bajo demanda
3. **Virtualización**: Usar react-window para listas grandes

---

## 📈 Estadísticas de Rendimiento

### Tamaños de archivo:

| Archivo | Tamaño | Tiempo de carga |
|---------|--------|-----------------|
| gameDataVVanilla.json | ~1.3 MB | 1-2 segundos |
| abilities.ts | ~200 KB | < 100ms |
| moves.ts | ~500 KB | < 200ms |
| Sprite individual | ~2-10 KB | < 50ms |

### Memoria en navegador:

| Estado | RAM Usada |
|--------|-----------|
| Solo UI | ~30 MB |
| + 307 abilities | ~35 MB |
| + 826 moves | ~42 MB |
| + 1000 Pokémon | ~80 MB |

---

## ✅ Checklist Final

- [ ] gameDataVVanilla.json descargado (1.3 MB)
- [ ] abilities.ts generado (~307 habilidades)
- [ ] moves.ts generado (~826 movimientos)
- [ ] mockData.ts actualizado con importaciones
- [ ] App.tsx actualizado con importaciones
- [ ] Aplicación ejecutándose (`npm run dev`)
- [ ] Sprites cargando correctamente
- [ ] Habilidades visibles en pestaña Abilities
- [ ] Movimientos visibles en pestaña Moves

---

## 🎯 Próximos Pasos

Después de tener todos los datos cargados:

1. **Personalizar UI**: Ajustar colores, diseño
2. **Añadir filtros avanzados**: Por stats, habilidades, generación
3. **Implementar búsqueda mejorada**: Búsqueda fuzzy, sugerencias
4. **Añadir comparador**: Comparar 2+ Pokémon lado a lado
5. **Exportar equipos**: Guardar y compartir equipos

---

## 📞 Soporte

### ¿Problemas?

1. Revisar consola del navegador (F12)
2. Verificar que todos los scripts se ejecutaron
3. Comprobar estructura de archivos

### Reportar Issues

Incluir:
- Paso donde falla
- Mensaje de error completo
- Versión de Node.js (`node --version`)
- Sistema operativo

---

## 🎉 ¡Felicitaciones!

Si completaste todos los pasos, ahora tienes:

✅ **307+ habilidades** de Elite Redux  
✅ **826+ movimientos** completos  
✅ **Sprites oficiales** con soporte shiny  
✅ **Sistema de carga optimizado**  

🚀 **Tu Pokédex offline está lista para dominar Elite Redux!**

---

📅 Última actualización: ${new Date().toLocaleDateString('es-ES')}  
📖 Más información: Ver `ELITE_REDUX_DATA_GUIDE.md`