# 🚀 Inicio Rápido - Elite Redux Offline Dex

## ¿Qué es esto?

Una **Pokédex offline completa** para el ROM hack **Elite Redux**, con datos reales verificados del repositorio oficial.

## ✨ Estado Actual

### ✅ Completado
- **Aplicación funcional** con búsqueda, filtros y detalles completos
- **Datos verificados** de Elite Redux para los iniciales (Bulbasaur, Charmander, Squirtle y líneas)
- **Sistema de Innates** correctamente implementado (exclusivo de Elite Redux)
- **Habilidades nuevas** como Chloroplast, Pastel Veil, etc.
- **Script de importación** listo para importar TODOS los datos

### 📊 Datos Incluidos
| Categoría | Cantidad | Estado |
|-----------|----------|--------|
| Pokémon | 28 | 7+ con datos reales de Elite Redux |
| Habilidades | 37+ | 10+ exclusivas/adicionales de Elite Redux |
| Movimientos | 25 | Datos de muestra |
| Entrenadores | 9 | Datos de muestra |

## 🎮 Uso Inmediato

### 1. Instalar dependencias
```bash
npm install
```

### 2. Ejecutar la aplicación
```bash
npm run dev
```

### 3. Abrir en el navegador
```
http://localhost:5173
```

## 🔍 Ejemplo de Datos Reales

### Bulbasaur en Elite Redux:
```typescript
{
  name: "Bulbasaur",
  abilities: [
    "Chloroplast",    // ⭐ NUEVA - Exclusiva de Elite Redux
    "Pastel Veil",
    "Chlorophyll"
  ],
  innates: [          // ⭐ Sistema único de Elite Redux
    "Overgrow",       // Siempre activa
    "Thick Fat",      // Siempre activa
    "Poison Absorb"   // Siempre activa
  ]
}
```

**Importante**: En Elite Redux, Bulbasaur tiene **6 habilidades activas**:
- 1 Ability elegida (ej: Chloroplast)
- 3 Innates (TODAS activas simultáneamente)

## 📚 Documentación

| Archivo | Descripción |
|---------|-------------|
| **ELITE_REDUX_DATA_GUIDE.md** | 📖 Guía completa para importar TODOS los datos |
| **ELITE_REDUX_FEATURES.md** | 🌟 Características exclusivas del hack |
| **README_PROYECTO.md** | 📘 README principal del proyecto |
| **CHANGELOG.md** | 📝 Registro de cambios |
| **DATA_IMPORT_GUIDE.md** | 🔧 Guía técnica de estructura de datos |

## ⚡ Importar Datos Completos (Opcional)

Si quieres los **~1000 Pokémon completos** de Elite Redux:

### Paso 1: Descargar datos oficiales
```bash
wget https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/out/gameDataVVanilla.json
```

### Paso 2: Ejecutar script de conversión
```bash
node scripts/import-elite-redux-data.js
```

### Paso 3: Usar los datos generados
```typescript
// El script genera: src/app/data/eliteReduxData.ts
import { ELITE_REDUX_POKEMON } from './data/eliteReduxData';
```

📖 **Guía detallada**: Ver `ELITE_REDUX_DATA_GUIDE.md`

## 🎯 Características Principales

### Navegación
- 🎮 **Species** - Todos los Pokémon con stats, habilidades, movimientos
- ⚡ **Abilities** - Lista completa de habilidades con efectos
- ⚔️ **Moves** - Base de datos de movimientos
- 👤 **Trainers** - Equipos de entrenadores

### Funcionalidades
- 🔍 **Búsqueda en tiempo real** - Busca mientras escribes
- 🏷️ **Filtros por tipo** - Fire, Water, Grass, etc.
- 📊 **Ordenamiento flexible** - Por stats, nombre, ID
- 📱 **Responsive** - Funciona en móvil, tablet y desktop
- 🌙 **Modo oscuro** - Compatible

## ⚠️ Diferencias con Pokémon Vanilla

Elite Redux NO es Pokémon estándar:

| Aspecto | Vanilla | Elite Redux |
|---------|---------|-------------|
| Habilidades por Pokémon | 1-2 | 3 Abilities + 3 Innates |
| Sistema de Innates | ❌ No existe | ✅ 3 habilidades siempre activas |
| Habilidades nuevas | ❌ Solo oficiales | ✅ Chloroplast, etc. |
| Stats base | Oficiales | ⚠️ Modificadas para balance |
| Dificultad | Normal | Elite/Hell modes |

## 🔧 Archivos Clave

```
elite-redux-nextdex/
├── src/app/data/
│   └── mockData.ts              # ⭐ Datos actuales (7+ con datos reales)
├── scripts/
│   └── import-elite-redux-data.js  # 🔄 Script de importación
├── ELITE_REDUX_DATA_GUIDE.md    # 📖 Guía de importación
├── ELITE_REDUX_FEATURES.md      # 🌟 Features del hack
└── README_PROYECTO.md           # 📘 Documentación principal
```

## 💡 Tips Rápidos

### Para Jugadores
1. **Busca tu Pokémon favorito** en la pestaña Species
2. **Revisa sus Innates** - Son exclusivos de Elite Redux
3. **Compara stats** - Pueden ser diferentes a vanilla
4. **Planea tu equipo** - Usa los filtros por tipo

### Para Desarrolladores
1. **Lee `mockData.ts`** para ver la estructura de datos
2. **Ejecuta el script** para importar datos completos
3. **Revisa `ELITE_REDUX_FEATURES.md`** para entender las diferencias
4. **Consulta TypeScript interfaces** para tipos correctos

## 🐛 Problemas Comunes

### La app no inicia
```bash
# Reinstalar dependencias
rm -rf node_modules
npm install
npm run dev
```

### No veo mis cambios
```bash
# Limpiar cache
npm run build
# Recargar navegador con Ctrl+Shift+R
```

### Datos incorrectos
⚠️ Recuerda: Elite Redux modifica stats y habilidades. Siempre verifica con `gameDataVVanilla.json` oficial.

## 📞 Soporte

### ¿Dudas sobre...?
- **Uso de la app**: Ver `README_PROYECTO.md`
- **Importar datos**: Ver `ELITE_REDUX_DATA_GUIDE.md`
- **Features de Elite Redux**: Ver `ELITE_REDUX_FEATURES.md`
- **Estructura de datos**: Ver `DATA_IMPORT_GUIDE.md`

### Reportar Problemas
1. Verifica que usas la versión correcta del JSON
2. Revisa la documentación relevante
3. Incluye capturas de pantalla
4. Especifica qué Pokémon/dato está incorrecto

## 🎉 ¡Listo para Empezar!

```bash
# 1. Instalar
npm install

# 2. Ejecutar
npm run dev

# 3. Abrir navegador
# http://localhost:5173

# 4. ¡Explorar Elite Redux!
```

## 🔗 Enlaces Útiles

- **Repositorio Original**: https://github.com/ForwardFeed/ER-nextdex
- **Elite Redux**: Buscar en comunidad de ROM hacks
- **Datos Oficiales**: `out/gameDataVVanilla.json` en el repositorio

---

**¿Preguntas?** Consulta la documentación completa en `ELITE_REDUX_DATA_GUIDE.md`

**¿Quieres contribuir?** ¡Los pull requests son bienvenidos!

🎮 **¡Disfruta explorando Elite Redux!** ⚡
