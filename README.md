# ⚡ Elite Redux Offline Dex

<div align="center">

**Una Pokédex offline completa para el ROM hack Elite Redux**

[![Elite Redux](https://img.shields.io/badge/Elite%20Redux-Pokémon%20Hack-red)](https://github.com/ForwardFeed/ER-nextdex)
[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8)](https://tailwindcss.com/)
[![Status](https://img.shields.io/badge/Status-✅%20Funcional-brightgreen)](./START_HERE.md)

[🚀 START HERE](./START_HERE.md) •
[📚 Documentación](#-documentación) •
[✨ Características](#-características) •
[🎮 Elite Redux](#-sobre-elite-redux)

</div>

---

## 📖 Tabla de Contenidos

- [Inicio Rápido](#-inicio-rápido)
- [¿Qué es esto?](#-qué-es-esto)
- [Características](#-características)
- [Estado del Proyecto](#-estado-del-proyecto)
- [Documentación](#-documentación)
- [Elite Redux](#-sobre-elite-redux)
- [Tecnologías](#-tecnologías)
- [Capturas](#-capturas)
- [Licencia](#-licencia)

---

## 🚀 Inicio Rápido

```bash
# 1. Clonar o descargar el proyecto
cd elite-redux-offline-dex

# 2. Instalar dependencias
npm install

# 3. Cargar TODOS los datos de Elite Redux (Pokémon, habilidades, movimientos)
npm run load-data

# 4. Ejecutar en desarrollo
npm run dev

# 5. Abrir en navegador
# http://localhost:5173
```

> ⚡ **Importante:** Ejecuta `npm run load-data` para descargar y extraer ~1000 Pokémon, ~307 habilidades y ~826 movimientos del repositorio oficial de Elite Redux.

📱 **¿Quieres instalarlo en tu teléfono?** Ve a la pestaña "📲 APK Instructions" en la app o lee [COMO_CARGAR_DATOS.md](./COMO_CARGAR_DATOS.md)

📖 **Guía detallada**: Ver [NEXT_STEPS.md](./NEXT_STEPS.md) para opciones avanzadas.

---

## 💡 ¿Qué es esto?

Una **Pokédex web completamente offline** para [Elite Redux](https://github.com/ForwardFeed/ER-nextdex), un popular ROM hack de Pokémon, con:

- ✅ **Datos REALES** del repositorio oficial de Elite Redux
- ✅ **Sistema de Innates** único del hack (3 habilidades siempre activas)
- ✅ **Habilidades exclusivas** como Chloroplast
- ✅ **Búsqueda y filtros** en tiempo real
- ✅ **Funciona 100% offline** sin internet

### Ejemplo: Bulbasaur en Elite Redux

```typescript
{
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

**En Elite Redux, Bulbasaur tiene 6 habilidades activas simultáneamente!**

---

## ✨ Características

### 🎮 Funcionalidades Principales

| Característica | Descripción |
|----------------|-------------|
| 🔍 **Búsqueda en Tiempo Real** | Busca Pokémon, habilidades, movimientos |
| 🏷️ **Filtros por Tipo** | Fire, Water, Grass, etc. |
| 📊 **Ordenamiento** | Por stats, nombre, ID de Pokédex |
| 📱 **Responsive** | Móvil, tablet, desktop |
| 🌙 **Modo Oscuro** | Compatible |
| ⚡ **Offline** | Funciona sin internet |

### 📂 Secciones

1. **Species** - Todos los Pokémon con stats, tipos, habilidades, innates, movimientos
2. **Abilities** - Lista completa con efectos detallados
3. **Moves** - Base de datos de movimientos
4. **Trainers** - Equipos de entrenadores

---

## 📊 Estado del Proyecto

### Datos Actuales

```
✅ Pokémon:      28 (7+ con datos REALES de Elite Redux)
✅ Habilidades:  37+ (10+ exclusivas de Elite Redux)
✅ Movimientos:  25
✅ Entrenadores: 9
```

### Pokémon Verificados con Datos Reales

- ✅ **Bulbasaur** → Ivysaur → Venusaur
- ✅ **Charmander** → Charmeleon → Charizard
- ✅ **Squirtle** (línea en progreso)

### Habilidades Exclusivas de Elite Redux

| Habilidad | Descripción |
|-----------|-------------|
| **Chloroplast** ⭐ | Potencia movimientos Grass, inmune a Leech Seed |
| **Pastel Veil** | Protege de envenenamiento |
| **Poison Absorb** | Absorbe ataques Poison |
| + 7 más | Ver documentación completa |

---

## 📚 Documentación

| Documento | Propósito | Tiempo |
|-----------|-----------|--------|
| **[QUICK_START.md](./QUICK_START.md)** | 🚀 Empezar en 3 pasos | 3 min |
| **[INDEX_DOCUMENTACION.md](./INDEX_DOCUMENTACION.md)** | 📚 Índice de toda la documentación | 2 min |
| **[RESUMEN_ACTUALIZACION.md](./RESUMEN_ACTUALIZACION.md)** | 📊 Qué se ha actualizado | 5 min |
| **[ELITE_REDUX_DATA_GUIDE.md](./ELITE_REDUX_DATA_GUIDE.md)** | 📖 Importar TODOS los datos (~1000 Pokémon) | 15 min |
| **[ELITE_REDUX_FEATURES.md](./ELITE_REDUX_FEATURES.md)** | 🌟 Features exclusivos del hack | 20 min |
| **[README_PROYECTO.md](./README_PROYECTO.md)** | 📘 Documentación completa | 15 min |
| **[CHANGELOG.md](./CHANGELOG.md)** | 📝 Registro de cambios | 10 min |

**¿No sabes por dónde empezar?**  
→ Lee [INDEX_DOCUMENTACION.md](./INDEX_DOCUMENTACION.md) para navegar fácilmente

---

## 🎮 Sobre Elite Redux

Elite Redux es un ROM hack de Pokémon Emerald que incluye:

### Sistema Único de Habilidades Dual

**Abilities (Normales)**
- 1-3 por Pokémon
- Se puede cambiar con Ability Capsule
- Solo 1 activa a la vez

**Innates (Exclusivo de Elite Redux) ⭐**
- 1-3 por Pokémon
- **TODAS activas SIEMPRE**
- No se pueden cambiar
- Potencian significativamente al Pokémon

### Más Features

- 🆕 Habilidades exclusivas (Chloroplast, etc.)
- 💪 Stats base modificadas para mejor balance
- ⚔️ Movimientos personalizados
- 🎯 Dificultad Elite/Hell para veteranos
- 🗺️ Mapa expandido con nuevas áreas

📖 **Más info**: [ELITE_REDUX_FEATURES.md](./ELITE_REDUX_FEATURES.md)

---

## 🔄 Importar Datos Completos (Opcional)

### ¿Quieres los ~1000 Pokémon completos?

### Opción 1: Solo Habilidades y Movimientos (Rápido)

```bash
# 1. Descargar datos oficiales de Elite Redux
node scripts/download-er-data.js

# 2. Extraer habilidades y movimientos
node scripts/extract-all-data.js

# Ya tienes 307+ habilidades y 826+ movimientos!
```

### Opción 2: Todo Incluido (Pokémon + Habilidades + Movimientos)

```bash
# 1. Descargar datos oficiales de Elite Redux
node scripts/download-er-data.js

# 2. Extraer TODO (Pokémon, habilidades, movimientos)
node scripts/extract-all-data.js
node scripts/import-elite-redux-data.js

# 3. ¡Listo! Ahora tienes ~1000 Pokémon completos
```

📖 **Guía paso a paso completa**: [INSTALL_COMPLETE_DATA.md](./INSTALL_COMPLETE_DATA.md)

---

## 🛠️ Tecnologías

| Tecnología | Uso |
|------------|-----|
| **React 18** | Framework de UI |
| **TypeScript** | Type safety |
| **Tailwind CSS v4** | Estilos modernos |
| **Vite** | Build tool rápido |
| **Lucide React** | Iconos |

---

## 📸 Capturas

### Interfaz Principal
- Búsqueda en tiempo real
- Filtros por tipo
- Vista de tarjetas responsive

### Detalle de Pokémon
- Stats base visualizadas
- Abilities + Innates separados
- Evoluciones y localizaciones
- Movimientos por nivel, TM, tutor, huevo

### Secciones
- Species (Pokémon)
- Abilities (Habilidades)
- Moves (Movimientos)
- Trainers (Entrenadores)

---

## 🗂️ Estructura del Proyecto

```
elite-redux-offline-dex/
├── src/app/
│   ├── components/          # Componentes React
│   ├── data/
│   │   └── mockData.ts     # ⭐ Datos actuales (7+ Pokémon verificados)
│   └── App.tsx             # Componente principal
├── scripts/
│   └── import-elite-redux-data.js  # 🔄 Importación automática
├── QUICK_START.md          # 🚀 Inicio rápido
├── ELITE_REDUX_DATA_GUIDE.md  # 📖 Guía de importación
├── ELITE_REDUX_FEATURES.md    # 🌟 Features del hack
└── INDEX_DOCUMENTACION.md     # 📚 Índice de docs
```

---

## 🎯 Casos de Uso

### Para Jugadores de Elite Redux
- Consulta stats y habilidades mientras juegas
- Planifica tu equipo con datos precisos
- Descubre las Innates de cada Pokémon
- Busca movimientos y TMs

### Para Desarrolladores
- Código TypeScript bien tipado
- Componentes reutilizables
- Script de importación automatizado
- Documentación exhaustiva

### Para la Comunidad
- Alternativa offline a la web oficial
- Datos verificados del repositorio
- Código abierto para contribuir

---

## 🤝 Contribuir

¡Las contribuciones son bienvenidas!

1. **Fork** el proyecto
2. **Crea** una branch (`git checkout -b feature/amazing`)
3. **Commit** tus cambios (`git commit -m 'Add amazing feature'`)
4. **Push** (`git push origin feature/amazing`)
5. **Abre** un Pull Request

---

## 🐛 Reportar Problemas

Si encuentras un bug o dato incorrecto:

1. Verifica con `gameDataVVanilla.json` oficial
2. Busca en Issues existentes
3. Crea un nuevo Issue con:
   - Descripción del problema
   - Pasos para reproducir
   - Capturas de pantalla
   - Datos esperados vs actuales

---

## 📄 Licencia

Este proyecto es de código abierto para uso **personal y educativo**.

**Importante**:
- Elite Redux es un ROM hack fan-made
- Pokémon © Nintendo/Game Freak/The Pokémon Company
- No afiliado ni respaldado por las entidades anteriores
- No distribuir ROMs

---

## 🙏 Créditos

- **Elite Redux Team** - Por el increíble ROM hack
- **ForwardFeed** - [ER-nextdex](https://github.com/ForwardFeed/ER-nextdex) repositorio original
- **Comunidad ROM Hacking** - Por su pasión y creatividad

---

## 🔗 Enlaces

| Recurso | URL |
|---------|-----|
| Repositorio ER-nextdex | https://github.com/ForwardFeed/ER-nextdex |
| Datos Oficiales | https://raw.githubusercontent.com/.../gameDataVVanilla.json |
| Comunidad ROM Hacks | r/PokemonROMhacks |

---

<div align="center">

**⚡ Elite Redux Offline Dex ⚡**

Hecho con ❤️ para la comunidad de Elite Redux

[🚀 Empezar](./QUICK_START.md) • [📚 Docs](./INDEX_DOCUMENTACION.md) • [🌟 Features](./ELITE_REDUX_FEATURES.md)

---

📅 **Actualizado**: ${new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}

</div>