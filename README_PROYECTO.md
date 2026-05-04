# Elite Redux NextDex - Versión Offline

Una Pokédex web completamente offline para el juego Elite Redux (hack de Pokémon), basada en el repositorio [ER-nextdex](https://github.com/ForwardFeed/ER-nextdex).

---

## 🚀 **[INICIO RÁPIDO](./QUICK_START.md)** ← ¡Empieza aquí!

---

## 🎮 Características

- ✅ **Completamente Offline**: Funciona sin conexión a internet
- 🎨 **Diseño Moderno**: Interfaz limpia y responsive con Tailwind CSS
- 🔍 **Búsqueda en Tiempo Real**: Busca Pokémon, habilidades, movimientos y entrenadores
- 🏷️ **Filtros por Tipo**: Filtra contenido por tipos elementales
- 📊 **Ordenamiento Flexible**: Ordena Pokémon por stats, nombre o Pokédex #
- 📱 **Responsive**: Funciona en desktop, tablet y móvil
- 🌙 **Modo Oscuro**: Soporte para tema oscuro

## 📂 Estructura de la Aplicación

### Secciones Principales

1. **Species (Especies)** 🎮
   - Visualización de todas las especies de Pokémon
   - Detalles completos: stats, tipos, habilidades, movimientos, evoluciones
   - Filtros por tipo y ordenamiento por stats
   - Total: 28 Pokémon de muestra (listo para expandir)

2. **Abilities (Habilidades)** ⚡
   - Lista de todas las habilidades con descripciones
   - Efectos detallados de cada habilidad
   - Total: 30 habilidades de muestra

3. **Moves (Movimientos)** ⚔️
   - Base de datos de movimientos con todas sus propiedades
   - Filtros por tipo
   - Información: poder, precisión, PP, prioridad, categoría
   - Total: 25 movimientos de muestra

4. **Trainers (Entrenadores)** 👤
   - Equipos completos de entrenadores
   - Información de batalla: niveles, items, moves
   - Dificultad: Normal, Elite, Hell
   - Total: 9 entrenadores incluyendo campeones

## 🚀 Instalación y Uso

### Requisitos Previos
- Node.js 16+ instalado
- npm o yarn

### Instalación

```bash
# Clonar o descargar el proyecto
cd elite-redux-nextdex

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Compilar para producción
npm run build
```

### Acceso
Abre tu navegador en `http://localhost:5173` (o el puerto que indique Vite)

## 📊 Estado Actual de los Datos

### ⚡ **ACTUALIZACIÓN - Datos Reales de Elite Redux**

Los datos ahora incluyen información **real del repositorio oficial de Elite Redux**:

#### Bulbasaur (Ejemplo Verificado)
- **Abilities**: Chloroplast, Pastel Veil, Chlorophyll
- **Innates**: Overgrow, Thick Fat, Poison Absorb
- **Nota**: Chloroplast es una habilidad exclusiva de Elite Redux

Para importar **TODOS** los datos reales del juego, consulta: **[`ELITE_REDUX_DATA_GUIDE.md`](./ELITE_REDUX_DATA_GUIDE.md)**

### Pokémon Incluidos (28)

**Gen 1:**
- Bulbasaur, Ivysaur, Venusaur
- Charmander, Charmeleon, Charizard
- Squirtle, Wartortle, Blastoise
- Caterpie
- Pikachu, Raichu
- Gengar
- Gyarados
- Lapras
- Eevee, Vaporeon, Jolteon, Flareon
- Snorlax
- Mewtwo

**Gen 2:**
- Lugia

**Gen 3:**
- Blaziken

**Gen 4:**
- Gardevoir
- Garchomp
- Lucario

**Gen 5+:**
- Greninja
- Sylveon
- Rayquaza

### Habilidades: 30+
Incluye habilidades populares como Overgrow, Blaze, Torrent, Protean, Multiscale, Speed Boost, etc.

**NUEVO**: Habilidades exclusivas de Elite Redux:
- **Chloroplast**: Habilidad especial de tipo Grass única de Elite Redux
- **Pastel Veil**: Protege contra envenenamiento
- **Poison Absorb**: Absorbe movimientos de tipo Poison

Consulta `ELITE_REDUX_DATA_GUIDE.md` para más información sobre las habilidades únicas del hack.

### Movimientos: 25
Movimientos variados de diferentes tipos y categorías (Physical, Special, Status)

### Entrenadores: 9
- Líderes de Gimnasio: Brock, Misty, Lt. Surge, Erika, Sabrina, Blaine
- Campeones: Blue, Cynthia, Red

## 🔧 Tecnologías Utilizadas

- **React 18**: Framework de UI
- **TypeScript**: Type safety
- **Tailwind CSS v4**: Estilos modernos
- **Vite**: Build tool y dev server
- **Lucide React**: Iconos

## 📝 Cómo Reemplazar con Datos Reales

⚠️ **IMPORTANTE**: Los datos actuales incluyen ejemplos reales de Elite Redux (como Bulbasaur con sus habilidades correctas).

Para importar **TODOS** los ~1000 Pokémon, habilidades y datos completos del juego:

1. **Consulta [`ELITE_REDUX_DATA_GUIDE.md`](./ELITE_REDUX_DATA_GUIDE.md)** - Guía completa y detallada
2. **Descarga el archivo JSON** del repositorio oficial (1.3 MB)
3. **Ejecuta el script de conversión** incluido en la guía
4. **Reemplaza los datos** en `/src/app/data/mockData.ts`

También puedes consultar [`DATA_IMPORT_GUIDE.md`](./DATA_IMPORT_GUIDE.md) para instrucciones generales sobre la estructura de datos.

### Resumen Rápido:

1. Los datos están en `/src/app/data/mockData.ts`
2. Reemplaza los arrays con tus datos reales
3. Asegúrate de seguir las interfaces TypeScript
4. Los sprites van en `/public/sprites/`

## 🎨 Componentes Principales

### PokemonCard
Tarjeta de vista previa de Pokémon con imagen, tipos y stats básicos

### PokemonDetail
Modal con información completa: stats, habilidades, movimientos, evoluciones, localizaciones

### AbilityCard
Tarjeta de habilidad con descripción corta

### MoveCard
Tarjeta de movimiento con tipo, categoría y poder

### TrainerCard
Tarjeta de entrenador con equipo y dificultad

## 🔮 Funcionalidades Futuras (Sugerencias)

- [ ] Comparador de Pokémon
- [ ] Calculadora de daño
- [ ] Exportar/Importar equipos
- [ ] Notas personalizadas
- [ ] Favoritos
- [ ] Tabla de efectividad interactiva
- [ ] Búsqueda avanzada con múltiples filtros
- [ ] Gráficos de estadísticas
- [ ] Información de movimientos de huevo/crianza

## 📱 Responsive Design

La aplicación se adapta perfectamente a:
- 📱 Móviles (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)
- 🖥️ Large screens (1280px+)

## 🎮 Uso de la Aplicación

### Navegación
Usa la barra lateral izquierda para cambiar entre secciones:
- Species, Abilities, Moves, Trainers

### Búsqueda
La barra de búsqueda superior busca en tiempo real en la sección actual

### Filtros
- Haz clic en el icono de filtro (🔽) para filtrar por tipo
- Los filtros se aplican a Species y Moves

### Ordenamiento (Solo Species)
- Haz clic en "Sort" para ordenar por:
  - Pokédex # (ID)
  - Nombre (A-Z)
  - Base Stat Total
  - Stats individuales (HP, ATK, DEF, SPA, SPD, SPE)
- Cambia entre Ascending ↑ y Descending ↓

### Detalles
Haz clic en cualquier tarjeta para ver información detallada en un modal

## 🐛 Debugging

Si encuentras problemas:

1. **Revisa la consola del navegador** (F12)
2. **Verifica que todos los datos estén en el formato correcto**
3. **Asegúrate de que las dependencias estén instaladas**: `npm install`
4. **Limpia la caché**: `npm run build` y recarga

## 📄 Licencia

Este proyecto es de código abierto para uso personal y educativo. 

**Importante**: 
- Elite Redux es un ROM hack de Pokémon
- Pokémon es propiedad de Nintendo/Game Freak/The Pokémon Company
- Este proyecto no está afiliado ni respaldado por las entidades anteriores

## 🙏 Créditos

- **Elite Redux Team**: Por el increíble ROM hack
- **ForwardFeed**: Por el repositorio original [ER-nextdex](https://github.com/ForwardFeed/ER-nextdex)
- **Comunidad de Pokémon ROM Hacking**: Por su pasión y creatividad

## 💬 Contacto y Contribuciones

Si deseas contribuir o reportar problemas:
1. Crea un issue
2. Envía un pull request
3. Comparte sugerencias

---

**¡Disfruta explorando el mundo de Elite Redux! ⚡🎮**
