# 🎯 LÉEME PRIMERO - Guía Rápida

## 🚀 Empezar en 3 Pasos

```bash
# 1. Instalar dependencias
npm install

# 2. Cargar TODOS los datos (Pokémon, habilidades, movimientos)
npm run load-data

# 3. Ejecutar la app
npm run dev
```

**¡Listo!** Abre http://localhost:5173

---

## 📱 Convertir a APK para Android

### Opción 1: PWA (⚡ Más Fácil)

1. Abre la app en Chrome Android
2. Menú (⋮) → "Instalar aplicación"
3. ¡Listo!

### Opción 2: Ver instrucciones completas

Ve a la pestaña **"📲 APK Instructions"** dentro de la app para:
- PWA (instalación instantánea)
- Capacitor (APK nativo)
- PWA Builder (herramienta online)

---

## 📊 ¿Qué incluye?

Después de ejecutar `npm run load-data`:

| Categoría | Cantidad | Fuente |
|-----------|----------|--------|
| **Pokémon** | ~1000+ | ER-nextdex oficial |
| **Habilidades** | ~307+ | ER-nextdex oficial |
| **Movimientos** | ~826+ | ER-nextdex oficial |

**IMPORTANTE:** 
- ✅ Solo usa datos del repositorio oficial ER-nextdex
- ❌ NO usa PokeAPI
- ✅ Incluye sistema de **Innates** (exclusivo de Elite Redux)
- ✅ Incluye ubicaciones de cada Pokémon

---

## 📚 Más Información

- **[COMO_CARGAR_DATOS.md](./COMO_CARGAR_DATOS.md)** - Guía completa de carga de datos y APK
- **[ACTUALIZACION_FINAL.md](./ACTUALIZACION_FINAL.md)** - Resumen de lo implementado
- **[INDEX_DOCUMENTACION.md](./INDEX_DOCUMENTACION.md)** - Índice de toda la documentación
- **[README.md](./README.md)** - Documentación principal del proyecto

---

## ⚡ Sistema de Innates

Elite Redux tiene habilidades especiales llamadas **Innates**:

```
🔵 Abilities Normales        vs        🌟 Innates
- 1-3 por Pokémon                     - 1-3 por Pokémon
- Solo 1 activa                       - TODAS activas SIEMPRE
- Se puede cambiar                    - No se pueden cambiar
```

**Ejemplo: Bulbasaur**
- **Abilities:** Chloroplast | Pastel Veil | Chlorophyll (elige 1)
- **Innates:** Overgrow + Thick Fat + Poison Absorb (las 3 activas)

= **4 habilidades activas simultáneamente!**

---

## 🔧 Solución Rápida de Problemas

### Error al ejecutar `npm run load-data`

```bash
# Descargar manualmente
curl -o gameDataVVanilla.json https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/out/gameDataVVanilla.json

# Ejecutar de nuevo
npm run load-data
```

### Los datos no aparecen en la app

Actualiza las importaciones en `src/app/App.tsx`:

```typescript
// Cambiar
import { POKEMON_DATA, ABILITIES_DATA, MOVES_DATA } from "./data/mockData";

// Por
import { POKEMON_DATA } from "./data/pokemon";
import { ABILITIES_DATA } from "./data/abilities";
import { MOVES_DATA } from "./data/moves";
```

---

## 🎯 Flujo de Trabajo

```
┌─────────────────────────────────────────────────┐
│  1. npm install                                 │
│     └─> Instala dependencias                   │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│  2. npm run load-data                          │
│     ├─> Descarga gameDataVVanilla.json         │
│     ├─> Extrae ~1000 Pokémon                   │
│     ├─> Extrae ~307 habilidades                │
│     └─> Extrae ~826 movimientos                │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│  3. Archivos generados:                        │
│     ├─> src/app/data/pokemon.ts                │
│     ├─> src/app/data/abilities.ts              │
│     └─> src/app/data/moves.ts                  │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│  4. npm run dev                                │
│     └─> Abre http://localhost:5173             │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│  5. Usar la app                                │
│     ├─> 🎮 Species: Ver Pokémon                │
│     ├─> ⚡ Abilities: Ver habilidades           │
│     ├─> ⚔️ Moves: Ver movimientos               │
│     └─> 📲 APK Instructions: Convertir a APK   │
└─────────────────────────────────────────────────┘
```

---

## 🌐 Offline

- ✅ Primera carga: Requiere internet (descarga sprites)
- ✅ Después: 100% offline, no requiere internet
- ✅ Todos los datos están embebidos en la app
- ✅ Los sprites se cachean automáticamente

---

## 📲 Instalar en Android

**3 métodos disponibles en la pestaña "📲 APK Instructions":**

1. **PWA** (Recomendado)
   - Instalación desde Chrome Android
   - 2 clics, instantáneo
   - Actualizaciones automáticas

2. **Capacitor** (Para Desarrolladores)
   - APK nativo completo
   - Requiere Android Studio
   - Máximo control

3. **PWA Builder** (Online)
   - Herramienta automática
   - No requiere instalar software
   - APK firmado listo

---

## 🎉 ¡Todo Listo!

**Tu Pokédex offline de Elite Redux incluye:**

✅ ~1000 Pokémon con ubicaciones  
✅ ~307 Habilidades completas  
✅ ~826 Movimientos detallados  
✅ Sistema de Innates único  
✅ Funciona 100% offline  
✅ Instrucciones de APK integradas  

**🚀 ¡A dominar Elite Redux!**

---

📅 **Actualizado:** ${new Date().toLocaleDateString('es-ES', { 
  year: 'numeric', 
  month: 'long', 
  day: 'numeric' 
})}

🔗 **Repositorio oficial:** https://github.com/ForwardFeed/ER-nextdex
