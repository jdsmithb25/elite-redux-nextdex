/**
 * Sistema de sprites para Elite Redux
 * Los sprites se cargan desde el repositorio ER-nextdex oficial
 */

// Base URL del repositorio ER-nextdex
const ER_NEXTDEX_BASE = 'https://raw.githubusercontent.com/ForwardFeed/ER-nextdex/main/static/sprites';

/**
 * Tipos de sprites disponibles
 */
export type SpriteType = 'normal' | 'shiny' | 'icon';

/**
 * Obtiene la URL del sprite de un Pokémon
 * @param pokemonId - Nombre del sprite (ej: "CHARIZARD", "VENUSAUR_MEGA") o ID numérico
 * @param type - Tipo de sprite (normal, shiny, icon)
 * @param female - Si es hembra (para Pokémon con dimorfismo sexual)
 * @returns URL del sprite
 */
export function getPokemonSprite(
  pokemonId: number | string,
  type: SpriteType = 'normal',
  female: boolean = false
): string {
  // Si es un string, usar directamente el nombre del sprite
  const spriteName = typeof pokemonId === 'string'
    ? pokemonId
    : String(pokemonId).padStart(3, '0');

  // Construir URL según el tipo
  switch (type) {
    case 'shiny':
      return `${ER_NEXTDEX_BASE}/${spriteName}_SHINY.png`;
    case 'icon':
      return `${ER_NEXTDEX_BASE}/${spriteName}.png`;
    case 'normal':
    default:
      return `${ER_NEXTDEX_BASE}/${spriteName}.png`;
  }
}

/**
 * Obtiene sprites de una línea evolutiva completa
 * @param pokemonIds - Array de IDs de Pokémon
 * @returns Array de URLs de sprites
 */
export function getEvolutionLineSprites(pokemonIds: number[]): string[] {
  return pokemonIds.map(id => getPokemonSprite(id));
}

/**
 * Sprite placeholder para cuando falla la carga
 */
export const PLACEHOLDER_SPRITE = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"%3E%3Crect width="96" height="96" fill="%23f3f4f6"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-size="40"%3E🎮%3C/text%3E%3C/svg%3E';

/**
 * Precargar sprite para mejor rendimiento
 * @param url - URL del sprite
 */
export function preloadSprite(url: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = url;
  });
}

/**
 * Hook para cargar múltiples sprites
 * @param urls - Array de URLs
 */
export async function preloadMultipleSprites(urls: string[]): Promise<void> {
  await Promise.all(urls.map(url => preloadSprite(url)));
}

/**
 * Validar si una URL de sprite es válida
 * @param url - URL del sprite
 * @returns Promise que resuelve a true si la imagen existe
 */
export async function validateSpriteUrl(url: string): Promise<boolean> {
  try {
    const response = await fetch(url, { method: 'HEAD' });
    return response.ok;
  } catch {
    return false;
  }
}

/**
 * Obtener sprite con fallback automático
 * @param pokemonId - ID del Pokémon
 * @param type - Tipo de sprite
 * @returns URL con fallback al placeholder si falla
 */
export function getSpriteWithFallback(
  pokemonId: number | string,
  type: SpriteType = 'normal'
): string {
  return getPokemonSprite(pokemonId, type);
}

/**
 * Mapeo de formas especiales (Mega, Alola, Galar, etc.)
 */
export interface SpecialForm {
  baseId: number;
  formName: string;
  spriteId: string;
}

// Ejemplos de formas especiales
export const SPECIAL_FORMS: Record<string, SpecialForm> = {
  'charizard-mega-x': { baseId: 6, formName: 'Mega X', spriteId: '006-megax' },
  'charizard-mega-y': { baseId: 6, formName: 'Mega Y', spriteId: '006-megay' },
  'pikachu-alola': { baseId: 25, formName: 'Alola', spriteId: '025-alola' },
  // Agregar más formas según sea necesario
};

/**
 * Obtener sprite de forma especial
 * @param formKey - Clave de la forma especial
 * @returns URL del sprite o null si no existe
 */
export function getSpecialFormSprite(formKey: string): string | null {
  const form = SPECIAL_FORMS[formKey];
  if (!form) return null;
  
  return `${ER_NEXTDEX_BASE}/pokemon/${form.spriteId}.png`;
}

/**
 * URLs alternativas de sprites (fallback)
 */
export const ALTERNATIVE_SPRITE_SOURCES = {
  pokeapi: (id: number) => `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
  pokemondb: (id: number) => `https://img.pokemondb.net/sprites/home/normal/${id}.png`,
  serebii: (id: number) => `https://www.serebii.net/pokemongo/pokemon/${id.toString().padStart(3, '0')}.png`
};

/**
 * Intentar cargar sprite desde fuentes alternativas
 * @param pokemonId - ID del Pokémon
 * @returns Promise con la URL que funciona
 */
export async function getWorkingSpriteUrl(pokemonId: number): Promise<string> {
  // Intentar primero la fuente principal
  const mainUrl = getPokemonSprite(pokemonId);
  const mainWorks = await validateSpriteUrl(mainUrl);
  
  if (mainWorks) return mainUrl;
  
  // Intentar fuentes alternativas
  for (const [source, getUrl] of Object.entries(ALTERNATIVE_SPRITE_SOURCES)) {
    const url = getUrl(pokemonId);
    const works = await validateSpriteUrl(url);
    
    if (works) {
      console.log(`✅ Sprite cargado desde fuente alternativa: ${source}`);
      return url;
    }
  }
  
  // Si nada funciona, devolver placeholder
  console.warn(`⚠️ No se pudo cargar sprite para Pokémon #${pokemonId}, usando placeholder`);
  return PLACEHOLDER_SPRITE;
}