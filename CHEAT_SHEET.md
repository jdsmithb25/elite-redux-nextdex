# ⚡ Cheat Sheet - Comandos Rápidos

## 🚀 Comandos Principales

```bash
# Instalar
npm install

# Cargar TODOS los datos (Pokémon, habilidades, movimientos)
npm run load-data

# Ejecutar app
npm run dev

# Compilar para producción
npm run build
```

---

## 📂 Archivos Importantes

```
📦 Proyecto
├── 📄 START_AQUI.md              ← EMPEZAR AQUÍ
├── 📄 COMO_CARGAR_DATOS.md       ← Guía completa de datos + APK
├── 📄 ACTUALIZACION_FINAL.md     ← Resumen de lo implementado
│
├── 📁 scripts/
│   └── 📄 download-and-extract-all.cjs  ← Script de carga de datos
│
├── 📁 src/app/
│   ├── 📄 App.tsx                ← Componente principal
│   ├── 📁 components/
│   │   ├── 📄 ApkInstructions.tsx  ← Instrucciones de APK
│   │   ├── 📄 PokemonCard.tsx
│   │   ├── 📄 PokemonDetail.tsx
│   │   └── ...
│   └── 📁 data/
│       ├── 📄 mockData.ts        ← Datos de ejemplo (28 Pokémon)
│       ├── 📄 pokemon.ts         ← ~1000 Pokémon (generado)
│       ├── 📄 abilities.ts       ← ~307 habilidades (generado)
│       └── 📄 moves.ts           ← ~826 movimientos (generado)
```

---

## 🎯 Flujo de Trabajo

### Primera Vez

```bash
npm install           # 1. Instalar dependencias
npm run load-data     # 2. Cargar datos completos
npm run dev           # 3. Ejecutar app
```

### Desarrollo Diario

```bash
npm run dev           # Ejecutar y listo
```

---

## 📋 Qué hace `npm run load-data`

```
1. Descarga gameDataVVanilla.json desde GitHub
   ↓
2. Extrae ~1000 Pokémon
   ↓
3. Extrae ~307 habilidades
   ↓
4. Extrae ~826 movimientos
   ↓
5. Genera archivos TypeScript:
   - src/app/data/pokemon.ts
   - src/app/data/abilities.ts
   - src/app/data/moves.ts
```

**Tiempo:** 2-3 minutos

---

## 🔍 Estructura de Datos

### Pokémon

```typescript
{
  id: 1,
  name: "Bulbasaur",
  types: ["Grass", "Poison"],
  abilities: ["Chloroplast", "Pastel Veil", "Chlorophyll"],
  innates: ["Overgrow", "Thick Fat", "Poison Absorb"],
  baseStats: { hp: 45, atk: 49, def: 49, spa: 65, spd: 65, spe: 45 },
  locations: ["Starter Pokémon", "Route 101"],
  moves: {
    levelUp: [{ level: 1, move: "Tackle" }, ...],
    tm: ["Toxic", "Venoshock", ...],
    tutor: ["Seed Bomb", ...],
    egg: ["Skull Bash", ...]
  }
}
```

### Habilidad

```typescript
{
  id: 1,
  name: "Chloroplast",
  description: "Boosts Grass-type moves and makes immune to Leech Seed.",
  effect: "Boosts Grass-type moves and makes immune to Leech Seed."
}
```

### Movimiento

```typescript
{
  id: 1,
  name: "Tackle",
  type: "Normal",
  category: "Physical",
  power: 40,
  accuracy: 100,
  pp: 35,
  priority: 0,
  description: "A physical attack in which the user charges..."
}
```

---

## 📱 Convertir a APK

### PWA (Más Fácil)

```
1. Abre la app en Chrome Android
2. Menú (⋮) → "Instalar aplicación"
3. ¡Listo!
```

### Capacitor (Para Desarrolladores)

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init
npm run build
npx cap add android
npx cap sync
npx cap open android
# En Android Studio: Build → Build APK
```

### PWA Builder (Online)

```
1. Ir a https://www.pwabuilder.com/
2. Ingresar URL de tu app
3. Descargar APK
```

**Más detalles:** Pestaña "📲 APK Instructions" en la app

---

## 🔧 Solución Rápida

### Error: Download failed

```bash
curl -o gameDataVVanilla.json https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/out/gameDataVVanilla.json
npm run load-data
```

### Datos no aparecen

En `src/app/App.tsx`:

```typescript
// Cambiar
import { POKEMON_DATA } from "./data/mockData";

// Por
import { POKEMON_DATA } from "./data/pokemon";
import { ABILITIES_DATA } from "./data/abilities";
import { MOVES_DATA } from "./data/moves";
```

### Sprites no cargan

- Verificar conexión a internet
- Recargar página (F5)
- Sprites tienen fallback automático

---

## 📊 Pestañas de la App

| Pestaña | Contenido |
|---------|-----------|
| 🎮 **Species** | Pokémon con búsqueda, filtros, ordenamiento |
| ⚡ **Abilities** | Habilidades con descripciones |
| ⚔️ **Moves** | Movimientos con stats |
| 👤 **Trainers** | Equipos de entrenadores |
| 📲 **APK Instructions** | Guía para convertir a APK |

---

## 🎯 Sistema de Innates

```
Abilities (Normales)          Innates (Elite Redux)
┌────────────────────┐       ┌────────────────────┐
│ 1-3 por Pokémon    │       │ 1-3 por Pokémon    │
│ Solo 1 activa      │       │ TODAS activas      │
│ Se puede cambiar   │       │ No se cambian      │
└────────────────────┘       └────────────────────┘
```

**Resultado:** ¡Hasta 4 habilidades activas simultáneamente!

---

## 🌐 URLs Útiles

| Recurso | URL |
|---------|-----|
| **Repositorio ER-nextdex** | https://github.com/ForwardFeed/ER-nextdex |
| **Datos JSON** | https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/out/gameDataVVanilla.json |
| **PWA Builder** | https://www.pwabuilder.com/ |
| **Capacitor Docs** | https://capacitorjs.com/docs |

---

## 📚 Documentación

| Archivo | Propósito |
|---------|-----------|
| **START_AQUI.md** | Guía rápida inicial |
| **COMO_CARGAR_DATOS.md** | Cargar datos + APK |
| **ACTUALIZACION_FINAL.md** | Resumen implementación |
| **INDEX_DOCUMENTACION.md** | Índice completo |
| **README.md** | Documentación principal |

---

## ✅ Checklist

### Primera Vez
- [ ] `npm install`
- [ ] `npm run load-data`
- [ ] `npm run dev`
- [ ] Verificar pestañas funcionan
- [ ] Buscar un Pokémon
- [ ] Ver instrucciones de APK

### Usar Datos Completos
- [ ] Ejecutar `npm run load-data`
- [ ] Verificar archivos generados en `src/app/data/`
- [ ] Actualizar importaciones en `App.tsx` (opcional)
- [ ] Verificar ~1000 Pokémon aparecen

### Convertir a APK
- [ ] Elegir método (PWA/Capacitor/PWA Builder)
- [ ] Seguir instrucciones en pestaña "📲 APK Instructions"
- [ ] Probar APK en Android

---

## 🎉 Resumen

```
✅ ~1000 Pokémon con ubicaciones e innates
✅ ~307 Habilidades de Elite Redux
✅ ~826 Movimientos completos
✅ Funciona 100% offline
✅ Instrucciones de APK integradas
✅ Solo datos de ER-nextdex oficial
```

**Comando mágico:** `npm run load-data`

**🚀 ¡Listo para dominar Elite Redux!**

---

📅 ${new Date().toLocaleDateString('es-ES', { 
  year: 'numeric', 
  month: 'long', 
  day: 'numeric' 
})}
