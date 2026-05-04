# 🎮 Actualización de Datos - ER Next Dex Offline

Esta Pokédex offline utiliza datos del repositorio oficial de Elite Redux. Este documento explica cómo actualizar los datos cuando salga una nueva versión del juego.

## 📊 Versión Actual

**Elite Redux v2.65 beta**

Datos cargados:
- 1,906 Pokémon (sin incluir placeholder #0)
- 1,034 Habilidades
- 1,032 Movimientos
- 895 Entrenadores

## 🔄 Cómo Actualizar los Datos

### Opción 1: Actualización Automática (Recomendado)

Ejecuta el siguiente comando en la terminal:

```bash
pnpm run load-data
```

Esto descargará automáticamente la **última versión** disponible desde el repositorio ER-nextdex.

### Opción 2: Cambiar a una Versión Específica

1. Abre el archivo `scripts/download-and-extract-all.cjs`

2. Busca la línea que define `DATA_URL`:
   ```javascript
   const DATA_URL = 'https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/static/js/data/gameDataV2.65beta.json';
   ```

3. Cambia el nombre del archivo según la versión que quieras:
   - `gameDataV2.65beta.json` - Versión 2.65 beta (actual)
   - `gameDataV2.5.json` - Versión 2.5
   - `gameDataV2.2.json` - Versión 2.2  
   - `gameDataV2.1.json` - Versión 2.1
   - `gameDataVLatest.json` - Última versión estable
   - `gameDataVBeta2.1.json` - Beta 2.1
   - `gameDataVBeta2.0.json` - Beta 2.0

4. Guarda el archivo y ejecuta:
   ```bash
   pnpm run load-data
   ```

## 📁 ¿Qué Datos se Actualizan?

El comando `pnpm run load-data` actualiza automáticamente:

### 🎮 Pokémon (`src/app/data/pokemon.ts`)
- Nuevas especies y formas
- Mega evoluciones y formas regionales
- Estadísticas base actualizadas
- Habilidades normales e innatas
- Movimientos por nivel, TM, tutor y huevo
- Áreas de encuentro
- Evoluciones y métodos

### ⚡ Habilidades (`src/app/data/abilities.ts`)
- Nuevas habilidades normales
- Nuevas habilidades innatas (exclusivas de Elite Redux)
- Descripciones y efectos actualizados

### ⚔️ Movimientos (`src/app/data/moves.ts`)
- Nuevos movimientos
- Cambios de poder, precisión, PP
- Categorías (Physical/Special/Status)
- Efectos y descripciones actualizadas
- Tipos y prioridades

### 👤 Entrenadores (`src/app/data/trainers.ts`)
- Equipos de entrenadores actualizados
- Nuevos entrenadores
- EVs, IVs, naturalezas y movimientos
- Items equipados
- Ubicaciones

## ✅ Verificar la Actualización

Después de ejecutar `pnpm run load-data`:

1. **Revisa el output en la consola** - Verás un resumen como:
   ```
   ✅ EXTRACCIÓN COMPLETADA CON ÉXITO!
   
   📊 Resumen:
      - Pokémon: 1906
      - Habilidades: 1034
      - Movimientos: 1032
      - Entrenadores: 895
   ```

2. **Recarga la página en el navegador** - Los nuevos datos se cargarán automáticamente

3. **Abre la consola del navegador** (F12) - Verás un mensaje:
   ```
   ✅ DATOS DE ELITE REDUX CARGADOS (v2.65beta)
   ```

## 🔍 Detalles Técnicos

### Proceso de Extracción

El script `download-and-extract-all.cjs` realiza las siguientes operaciones:

1. **Descarga** el archivo JSON desde el repositorio ER-nextdex
2. **Extrae habilidades** - Mapea IDs a nombres y descripciones
3. **Extrae movimientos** - Convierte tipos, categorías y flags a nombres legibles
4. **Extrae Pokémon** - Procesa stats, tipos, habilidades, movimientos y ubicaciones
5. **Extrae entrenadores** - Mapea especies, habilidades, items y movimientos
6. **Genera archivos TypeScript** en `src/app/data/` con toda la información

### Exclusiones

- El Pokémon #0 (placeholder "??????????") se excluye automáticamente

### Mapeo de Datos

El script utiliza tablas de mapeo del JSON para convertir IDs a nombres:
- `typeT` - Nombres de tipos elementales
- `splitT` - Categorías de movimientos (Physical/Special/Status)
- `targetT` - Objetivos de movimientos
- `flagsT` - Flags de movimientos (Contact, Protect, etc.)
- `mapsT` - Nombres de mapas/ubicaciones
- `tclassT` - Clases de entrenadores
- `colT` - Colores de Pokémon

## 🎯 Sprites

Los sprites se cargan desde el repositorio oficial:
```
https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/static/sprites/{NAME}.png
```

El campo `sprite` de cada Pokémon contiene el nombre correcto del sprite:
- Pokémon normal: `CHARIZARD`
- Mega evolución: `CHARIZARD_MEGA_X`, `CHARIZARD_MEGA_Y`
- Formas especiales: `PIKACHU_ALOLA`, `OGERPON_HEARTHFLAME_MASK`

Para sprites shiny, se agrega el sufijo `_SHINY`:
```
https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/static/sprites/{NAME}_SHINY.png
```

## 🐛 Solución de Problemas

### Error: "ENOENT: no such file or directory"
**Causa:** Los archivos placeholder no existen.  
**Solución:** Los archivos se crean automáticamente al ejecutar `pnpm run load-data`.

### Error: "Cannot read property 'name' of undefined"
**Causa:** Datos corruptos o versión incompatible del JSON.  
**Solución:** Verifica que la URL en `download-and-extract-all.cjs` apunte a un archivo válido.

### Los sprites no cargan
**Causa:** El nombre del sprite no coincide con el archivo en el repositorio.  
**Solución:** Los sprites se corrigen automáticamente usando el campo `NAME` del JSON.

### Datos muy antiguos
**Causa:** Estás usando una versión vieja del JSON.  
**Solución:** Cambia a `gameDataV2.65beta.json` o `gameDataVLatest.json`.

## 📚 Recursos

- **Repositorio ER-nextdex:** https://github.com/ForwardFeed/ER-nextdex
- **Discord de Elite Redux:** Busca en el servidor de Pokémon ROM hacks
- **Documentación de datos:** Ver archivos en `static/js/data/` del repositorio

## 🔗 Enlaces Directos

Versiones disponibles del JSON:
- [v2.65 beta](https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/static/js/data/gameDataV2.65beta.json)
- [v2.5](https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/static/js/data/gameDataV2.5.json)
- [v2.2](https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/static/js/data/gameDataV2.2.json)
- [Latest](https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/static/js/data/gameDataVLatest.json)

---

**Última actualización de este documento:** 28 de abril de 2026  
**Versión de datos actual:** Elite Redux v2.65 beta
