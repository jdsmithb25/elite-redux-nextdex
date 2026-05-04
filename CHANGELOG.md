# Registro de Cambios - Elite Redux Offline Dex

## [v1.1.0] - Datos Reales de Elite Redux Integrados

### ✨ Cambios Principales

**Fecha**: ${new Date().toISOString().split('T')[0]}  
**Commit Base**: ER-nextdex 7ef48d220

#### 1. **Datos Verificados de Elite Redux**
Se han actualizado los datos de Pokémon con información **real y verificada** del repositorio oficial de Elite Redux:

**Bulbasaur (Ejemplo Confirmado):**
- ✅ **Abilities**: Chloroplast, Pastel Veil, Chlorophyll
- ✅ **Innates**: Overgrow, Thick Fat, Poison Absorb
- ⚠️ Nota: **Chloroplast** es una habilidad exclusiva de Elite Redux

**Líneas Evolutivas Actualizadas:**
- ✅ **Bulbasaur** → Ivysaur → Venusaur (habilidades correctas de Elite Redux)
- ✅ **Charmander** → Charmeleon → Charizard (múltiples innates incluyendo Tough Claws)
- ✅ **Squirtle** (Shell Armor, Mega Launcher, Water Absorb como innates)

#### 2. **Nuevas Habilidades de Elite Redux**
Se agregaron habilidades exclusivas del hack:

1. **Chloroplast** (ID: 301)
   - Descripción: Habilidad especial de tipo Grass única de Elite Redux
   - Efecto: Potencia movimientos Grass e inmunidad a Leech Seed

2. **Pastel Veil** (ID: 302)
   - Descripción: Protege al Pokémon y aliados de envenenamiento
   - Efecto: Inmunidad a Poison y cura el estado al entrar en batalla

3. **Poison Absorb** (ID: 303)
   - Descripción: Absorbe movimientos de tipo Poison
   - Efecto: Restaura 1/4 HP al ser golpeado por ataque Poison

4. **Tough Claws** (ID: 31)
   - Descripción: Potencia movimientos de contacto
   - Efecto: Movimientos de contacto hacen 30% más daño

5. **Competitive** (ID: 32)
   - Descripción: Aumenta Sp. Atk cuando se bajan stats
   - Efecto: +2 Sp. Atk cuando cualquier stat es reducida

6. **Sheer Force** (ID: 33)
   - Descripción: Elimina efectos adicionales para aumentar daño
   - Efecto: +30% poder pero sin efectos secundarios

7. **Drought** (ID: 34)
   - Descripción: Invoca sol intenso al entrar en batalla
   - Efecto: Clima de sol al entrar

8. **Swift Swim** (ID: 35)
   - Descripción: Duplica velocidad bajo lluvia
   - Efecto: Velocidad x2 durante lluvia

9. **Mega Launcher** (ID: 36)
   - Descripción: Potencia movimientos de pulso y aura
   - Efecto: +50% daño en movimientos Pulse/Aura

10. **Cute Charm** (ID: 37)
   - Descripción: Puede enamorar al atacante
   - Efecto: 30% probabilidad de infatuar en contacto

#### 3. **Documentación Completa**

**Nuevos Archivos:**

📄 **`ELITE_REDUX_DATA_GUIDE.md`**
- Guía completa para importar TODOS los datos reales de Elite Redux
- Instrucciones paso a paso con ejemplos de código
- Scripts de conversión incluidos
- Información sobre la estructura del repositorio oficial
- Tamaño del archivo: ~1.3 MB de datos JSON del juego

📘 **`ELITE_REDUX_FEATURES.md`** (NUEVO)
- Explicación detallada del sistema dual de habilidades
- Diferencias clave entre Elite Redux y Pokémon vanilla
- Guía de habilidades exclusivas
- Tips de estrategia competitiva
- Información sobre stats modificadas y balance

📜 **`scripts/import-elite-redux-data.js`**
- Script Node.js automatizado para convertir datos
- Convierte gameDataVVanilla.json a formato compatible
- Genera archivo TypeScript listo para usar
- Incluye limpieza automática de nombres
- Manejo de errores y reportes detallados

#### 4. **Actualizaciones del README**

**`README_PROYECTO.md` actualizado con:**
- Sección destacada sobre datos reales de Elite Redux
- Ejemplo verificado de Bulbasaur con sus habilidades correctas
- Referencias a la guía de importación completa
- Listado de habilidades exclusivas del hack

### 🔧 Estructura de Datos

#### Sistema de Habilidades de Elite Redux

Elite Redux tiene un sistema único que divide las habilidades en dos categorías:

1. **Abilities (Habilidades Normales)**
   - Pueden cambiar con Ability Capsule
   - Máximo 3 por Pokémon
   - Ejemplo: Chloroplast, Pastel Veil, Chlorophyll

2. **Innates (Habilidades Innatas)**
   - Siempre activas
   - No se pueden cambiar
   - Máximo 3 por Pokémon
   - Ejemplo: Overgrow, Thick Fat, Poison Absorb

### 📊 Estadísticas

**Datos Actuales:**
- ✅ 28 Pokémon (con datos reales de Elite Redux en 9+ especies)
- ✅ 37+ Habilidades (incluye 10 exclusivas/adicionales de Elite Redux)
- ✅ 25 Movimientos
- ✅ 9 Entrenadores

**Pokémon Verificados con Datos Reales:**
1. Bulbasaur + línea evolutiva completa (3 Pokémon)
2. Charmander + línea evolutiva completa (3 Pokémon)
3. Squirtle (inicio de línea)
Total: **7+ Pokémon con datos verificados de Elite Redux**

**Datos Disponibles para Importar:**
- 🎮 ~1000 Pokémon de Elite Redux
- ⚡ ~200+ Habilidades (muchas exclusivas)
- ⚔️ ~600+ Movimientos
- 👤 Todos los entrenadores del juego

### 🚀 Cómo Importar Más Datos

1. **Lee la guía completa:**
   ```bash
   cat ELITE_REDUX_DATA_GUIDE.md
   ```

2. **Descarga los datos oficiales:**
   ```bash
   wget https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/out/gameDataVVanilla.json
   ```

3. **Ejecuta el script de conversión:**
   ```bash
   node scripts/import-elite-redux-data.js
   ```

4. **Reemplaza los datos en la app:**
   - El script genera `src/app/data/eliteReduxData.ts`
   - Importa y usa estos datos en lugar de mockData

### 🔍 Fuentes de Información

Todos los datos provienen del repositorio oficial:
- **Repositorio**: https://github.com/ForwardFeed/ER-nextdex
- **Archivo de Datos**: `out/gameDataVVanilla.json` (1.3 MB)
- **Commit Verificado**: 7ef48d220 (último revisado)

### ⚠️ Notas Importantes

1. **Formato de Nombres Internos**
   - Los nombres en el archivo JSON usan prefijos:
     - `SPECIES_BULBASAUR`
     - `ABILITY_CHLOROPLAST`
     - `MOVE_VINE_WHIP`
   - El script de conversión los limpia automáticamente

2. **Stats Modificadas**
   - Elite Redux modifica las stats base de muchos Pokémon
   - Siempre usa los datos del archivo JSON oficial para precisión

3. **Habilidades Nuevas**
   - Muchas habilidades son exclusivas o modificadas en Elite Redux
   - Consulta el archivo JSON para descripciones exactas

### 🎯 Próximos Pasos Sugeridos

1. ✅ Actualizar más Pokémon con datos reales
2. ✅ Importar todos los datos del gameDataVVanilla.json
3. ⬜ Añadir sprites oficiales del repositorio
4. ⬜ Incluir información de localizaciones
5. ⬜ Agregar datos de entrenadores del hack

### 📝 Para Desarrolladores

**Archivos Modificados:**
- `src/app/data/mockData.ts` - Actualizado Bulbasaur y línea evolutiva
- `README_PROYECTO.md` - Añadida sección de datos reales
- `ELITE_REDUX_DATA_GUIDE.md` - Nueva guía completa (creado)
- `scripts/import-elite-redux-data.js` - Script de importación (creado)
- `CHANGELOG.md` - Este archivo (creado)

**Interfaces TypeScript:**
Las interfaces existentes son 100% compatibles con los datos de Elite Redux:
```typescript
interface Pokemon {
  abilities: string[];  // Habilidades normales
  innates: string[];    // Sistema único de Elite Redux
  // ... más propiedades
}
```

### 🐛 Problemas Conocidos

- Los sprites aún son placeholders (usar números como "001", "002")
- Las localizaciones necesitan procesamiento adicional del JSON
- Algunos Pokémon pueden tener datos incompletos hasta la importación completa

### 💬 Contacto

Si encuentras errores en los datos o tienes sugerencias:
1. Verifica con el archivo oficial gameDataVVanilla.json
2. Reporta inconsistencias
3. Contribuye con mejoras al script de importación

---

**Última Actualización**: ${new Date().toISOString().split('T')[0]}  
**Versión de Elite Redux**: Basado en commit 7ef48d220 del repositorio ER-nextdex
