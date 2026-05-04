#!/usr/bin/env node

/**
 * Script para descargar datos oficiales de Elite Redux
 * y extraer información de movimientos, habilidades y sprites
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

const GAME_DATA_URL = 'https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/out/gameDataVVanilla.json';
const OUTPUT_FILE = path.join(__dirname, '../gameDataVVanilla.json');

console.log('🔄 Descargando datos de Elite Redux...\n');
console.log(`📥 Fuente: ${GAME_DATA_URL}`);
console.log(`💾 Destino: ${OUTPUT_FILE}\n`);

const file = fs.createWriteStream(OUTPUT_FILE);

https.get(GAME_DATA_URL, (response) => {
  if (response.statusCode !== 200) {
    console.error(`❌ Error: Código de estado ${response.statusCode}`);
    process.exit(1);
  }

  let totalBytes = 0;
  const totalSize = parseInt(response.headers['content-length'], 10);

  response.on('data', (chunk) => {
    totalBytes += chunk.length;
    const progress = ((totalBytes / totalSize) * 100).toFixed(1);
    process.stdout.write(`\r📊 Descargando: ${progress}% (${(totalBytes / 1024 / 1024).toFixed(2)} MB)`);
  });

  response.pipe(file);

  file.on('finish', () => {
    file.close();
    console.log('\n\n✅ ¡Descarga completada!\n');
    console.log('📊 Estadísticas:');
    console.log(`   Tamaño: ${(totalBytes / 1024 / 1024).toFixed(2)} MB`);
    console.log(`   Archivo: ${OUTPUT_FILE}\n`);
    
    // Intentar leer y mostrar resumen
    try {
      const data = JSON.parse(fs.readFileSync(OUTPUT_FILE, 'utf-8'));
      console.log('📦 Contenido del archivo:');
      console.log(`   - Pokémon: ${data.species ? data.species.length : 'N/A'}`);
      console.log(`   - Habilidades: ${data.abilities ? data.abilities.length : 'N/A'}`);
      console.log(`   - Movimientos: ${data.moves ? data.moves.length : 'N/A'}`);
      console.log(`   - Tipos: ${data.types ? data.types.length : 'N/A'}`);
      console.log(`   - Items: ${data.items ? data.items.length : 'N/A'}\n`);
      
      console.log('🚀 Próximo paso:');
      console.log('   node scripts/extract-all-data.js\n');
    } catch (e) {
      console.error('⚠️  No se pudo leer el contenido del archivo');
    }
  });
}).on('error', (err) => {
  fs.unlink(OUTPUT_FILE, () => {});
  console.error(`\n❌ Error en la descarga: ${err.message}`);
  process.exit(1);
});
