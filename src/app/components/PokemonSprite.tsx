import { useState, useEffect } from 'react';
import { getPokemonSprite, PLACEHOLDER_SPRITE, SpriteType } from '../utils/sprites';

interface PokemonSpriteProps {
  pokemonId: number | string;
  name: string;
  type?: SpriteType;
  shiny?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export function PokemonSprite({ 
  pokemonId, 
  name, 
  type = 'normal',
  shiny = false,
  className = '',
  size = 'md' 
}: PokemonSpriteProps) {
  const [imgSrc, setImgSrc] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const spriteType = shiny ? 'shiny' : type;

  useEffect(() => {
    setIsLoading(true);
    setHasError(false);
    
    // Obtener URL del sprite
    const spriteUrl = getPokemonSprite(pokemonId, spriteType);
    setImgSrc(spriteUrl);
  }, [pokemonId, spriteType]);

  const handleError = () => {
    console.warn(`⚠️ Failed to load sprite for ${name} (#${pokemonId}), using placeholder`);
    setHasError(true);
    setImgSrc(PLACEHOLDER_SPRITE);
    setIsLoading(false);
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  // Tamaños de imagen
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32',
    xl: 'w-48 h-48'
  };

  return (
    <div className={`relative ${sizeClasses[size]} ${className}`}>
      {isLoading && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-700 rounded-full animate-pulse">
          <span className="text-2xl">⏳</span>
        </div>
      )}
      
      {imgSrc && (
        <img
          src={imgSrc}
          alt={`${name} sprite`}
          className={`w-full h-full object-contain ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300 pixelated`}
          onError={handleError}
          onLoad={handleLoad}
          loading="lazy"
        />
      )}
      
      {shiny && !hasError && (
        <div className="absolute top-0 right-0 bg-yellow-400 text-white text-xs px-1 rounded-bl">
          ✨
        </div>
      )}
    </div>
  );
}

// Componente para mostrar sprite con toggle shiny
export function PokemonSpriteWithShiny({ 
  pokemonId, 
  name,
  size = 'md',
  className = ''
}: Omit<PokemonSpriteProps, 'shiny' | 'type'>) {
  const [showShiny, setShowShiny] = useState(false);

  return (
    <div className="relative">
      <PokemonSprite
        pokemonId={pokemonId}
        name={name}
        shiny={showShiny}
        size={size}
        className={className}
      />
      
      <button
        onClick={() => setShowShiny(!showShiny)}
        className="absolute bottom-0 right-0 bg-yellow-400 hover:bg-yellow-500 text-white text-xs px-2 py-1 rounded-tl transition-colors"
        title={showShiny ? "Ver normal" : "Ver shiny"}
      >
        {showShiny ? '⭐' : '✨'}
      </button>
    </div>
  );
}
