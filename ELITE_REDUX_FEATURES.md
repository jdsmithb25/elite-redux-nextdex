# Características Exclusivas de Elite Redux

Este documento describe las características únicas del ROM hack Elite Redux que diferencia esta Pokédex de una Pokédex vanilla.

## 🌟 Sistema de Habilidades Dual

Elite Redux implementa un sistema revolucionario de habilidades que NO existe en Pokémon vanilla:

### Abilities (Habilidades Normales)
- **Cantidad**: Hasta 3 por Pokémon
- **Modificables**: Sí, con Ability Capsule
- **Función**: Similar al sistema vanilla, pero con más opciones

**Ejemplo - Bulbasaur:**
```
1. Chloroplast (Exclusiva de Elite Redux)
2. Pastel Veil
3. Chlorophyll
```

### Innates (Habilidades Innatas) ⭐ EXCLUSIVO DE ELITE REDUX
- **Cantidad**: Hasta 3 por Pokémon
- **Modificables**: NO, siempre activas
- **Función**: Habilidades pasivas permanentes que potencian al Pokémon
- **Balance**: Compensa stats base más bajas o añade versatilidad

**Ejemplo - Bulbasaur:**
```
1. Overgrow
2. Thick Fat
3. Poison Absorb
```

### ¿Por qué es importante?

En Elite Redux, **todos los Pokémon tienen 6 habilidades activas simultáneamente**:
- 3 Abilities (1 activa según elección)
- 3 Innates (TODAS activas SIEMPRE)

Esto significa que Bulbasaur puede tener:
- **Chloroplast** (ability elegida)
- **+ Overgrow** (innate - siempre activa)
- **+ Thick Fat** (innate - siempre activa)
- **+ Poison Absorb** (innate - siempre activa)

## 🆕 Habilidades Exclusivas de Elite Redux

Estas habilidades NO existen en Pokémon vanilla y fueron creadas específicamente para Elite Redux:

### 1. Chloroplast
- **Tipo**: Grass
- **Efecto**: Potencia movimientos de tipo Grass e inmunidad a Leech Seed
- **Pokémon**: Línea de Bulbasaur y otros Grass-types
- **Estrategia**: Convierte a Grass-types en amenazas ofensivas más fuertes

### 2. [Más habilidades por descubrir]
Descarga el archivo `gameDataVVanilla.json` para ver todas las habilidades exclusivas.

## 💪 Stats Base Modificadas

Elite Redux modifica las stats base de muchos Pokémon para mejorar el balance:

### Ejemplos de Cambios Comunes:
- **Pokémon Débiles**: Reciben boost de stats y mejores innates
- **Pokémon Fuertes**: Pueden recibir ajustes para balance
- **Evoluciones**: Más accesibles o con requisitos alternativos

### Verificación de Stats
⚠️ **IMPORTANTE**: Siempre usa los datos del archivo oficial `gameDataVVanilla.json` para obtener las stats correctas. Los datos vanilla NO son precisos para Elite Redux.

## ⚔️ Movimientos Personalizados

Elite Redux incluye:
- Movimientos completamente nuevos
- Movimientos vanilla modificados (poder, precisión, efectos)
- Distribución alterada de learnsets

### Cambios en Learnsets:
- **Level Up**: Muchos Pokémon aprenden movimientos más temprano
- **TM/HM**: Distribución expandida
- **Tutor**: Más opciones de movimientos tutor
- **Egg Moves**: Nuevas combinaciones para breeding

## 🎮 Diferencias en Evoluciones

### Métodos Alternativos:
- Algunas evoluciones por intercambio ahora usan ítems
- Evoluciones basadas en amistad pueden tener requisitos alterados
- Mega Evoluciones accesibles

### Ejemplo:
```typescript
// Vanilla Pokémon
evolution: { method: "Trade" }

// Elite Redux
evolution: { method: "Use Link Cable" }
```

## 🏆 Dificultad Ajustada

Elite Redux es conocido por ser más difícil que vanilla:

### Entrenadores Mejorados:
- **IVs más altos**: La mayoría tienen IVs perfectos o cercanos
- **EVs entrenados**: Los entrenadores importantes tienen EVs optimizados
- **Mejores ítems**: Held items estratégicos
- **IA mejorada**: Decisiones más inteligentes

### Dificultades Disponibles:
1. **Normal**: Experiencia equilibrada
2. **Elite**: Para jugadores experimentados
3. **Hell**: Máximo desafío (requiere estrategia avanzada)

## 📊 Tipos y Tabla de Efectividad

Elite Redux puede incluir:
- Balance alterado de tipos
- Nuevas interacciones de tipos
- Cambios en inmunidades/resistencias

⚠️ Verifica siempre la tabla de efectividad específica de Elite Redux.

## 🎨 Características Visuales

### Sprites:
- Sprites personalizados para algunos Pokémon
- Shiny palettes alteradas
- Animaciones mejoradas

### Ubicación de Sprites:
Los sprites oficiales están en:
```
https://github.com/ForwardFeed/ER-nextdex/tree/main/static/sprites
```

## 🗺️ Localizaciones

Elite Redux tiene un mapa modificado con:
- Nuevas rutas
- Distribución alterada de Pokémon salvajes
- Encuentros especiales
- Eventos únicos

## 🔧 Datos Técnicos

### Formato de Datos Internos:

```typescript
// Nombres internos usan prefijos
SPECIES_BULBASAUR    // Pokémon
ABILITY_CHLOROPLAST  // Habilidades
MOVE_VINE_WHIP       // Movimientos
ITEM_POTION          // Ítems
```

### IDs Únicos:
- Cada Pokémon tiene un ID único (Pokédex Nacional)
- Las formas alternativas tienen IDs separados
- Mega Evoluciones y formas Primal tienen sus propios IDs

## 📱 Compatibilidad

### Plataformas:
- GBA (ROM hack de Pokémon Emerald)
- Emuladores compatibles con Emerald
- Dispositivos Android/iOS con emuladores

### Requisitos:
- ROM base: Pokémon Emerald (versión específica)
- Parches: Aplicar parches de Elite Redux
- Saves: Compatible con versiones anteriores (con advertencias)

## 🔄 Actualizaciones

Elite Redux recibe actualizaciones periódicas:

### Qué puede cambiar entre versiones:
- ✅ Stats base
- ✅ Learnsets
- ✅ Habilidades disponibles
- ✅ Distribución de encuentros
- ✅ Balance de dificultad

### Mantener Datos Actualizados:
1. Descarga la última versión de `gameDataVVanilla.json`
2. Ejecuta el script de importación
3. Verifica cambios en el changelog del juego

## 🎯 Estrategia Competitiva

### Teambuilding en Elite Redux:

1. **Aprovecha Innates**:
   - Cada Pokémon tiene 3 innates activos
   - Busca sinergias entre abilities e innates

2. **Considera Coverage**:
   - Los learnsets expandidos permiten mejor coverage
   - Muchos Pokémon pueden aprender movimientos fuera de su tipo

3. **EVs Optimizados**:
   - Los entrenadores Elite/Hell tienen EVs perfectos
   - Tu equipo necesita EVs competitivos

4. **Items Estratégicos**:
   - Mega Stones disponibles
   - Items de batalla ampliados

## 📚 Recursos Adicionales

### Comunidad:
- **Discord de Elite Redux**: [Buscar en comunidad]
- **Subreddit**: r/PokemonROMhacks
- **Documentación Oficial**: Repositorio ER-nextdex

### Herramientas:
- **ER Nextdex Web**: https://er-nextdex.com (sitio original online)
- **Damage Calculator**: Adaptado para stats de Elite Redux
- **Team Builder**: Compatible con datos de Elite Redux

## ⚠️ Advertencias Importantes

### Spoilers:
Este proyecto puede contener spoilers sobre:
- Pokémon disponibles
- Equipos de entrenadores
- Eventos especiales
- Localizaciones secretas

### Legalidad:
- Elite Redux es un ROM hack fan-made
- No está afiliado con Nintendo/Game Freak
- Uso solo para fines educativos/personales
- No distribuir ROMs parcheados

## 🔍 Verificación de Datos

### Cómo verificar si un dato es correcto:

1. **Descarga el archivo oficial**:
   ```bash
   wget https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/out/gameDataVVanilla.json
   ```

2. **Busca el Pokémon**:
   ```bash
   cat gameDataVVanilla.json | jq '.species[] | select(.name=="Bulbasaur")'
   ```

3. **Compara con tu Pokédex offline**

### Reportar Datos Incorrectos:
Si encuentras diferencias entre esta Pokédex y el archivo oficial:
1. Verifica que usas la última versión de gameDataVVanilla.json
2. Reporta la discrepancia con capturas/ejemplos
3. Especifica la versión de Elite Redux

## 💡 Tips para Desarrolladores

### Al importar datos:
```javascript
// ✅ CORRECTO - Usar datos de Elite Redux
const bulbasaur = {
  abilities: ["Chloroplast", "Pastel Veil", "Chlorophyll"],
  innates: ["Overgrow", "Thick Fat", "Poison Absorb"]
};

// ❌ INCORRECTO - Usar datos vanilla
const bulbasaur = {
  abilities: ["Overgrow", "Chlorophyll"],
  innates: [] // Elite Redux SIEMPRE tiene innates
};
```

### Validación:
- Siempre verificar que cada Pokémon tenga al menos 1 innate
- Las abilities pueden variar (1-3)
- Las stats base pueden ser diferentes a vanilla

---

**Última Actualización**: Basado en el repositorio ER-nextdex commit 7ef48d220

**Fuente Oficial**: https://github.com/ForwardFeed/ER-nextdex
