import {useState} from 'react';
import {Sparkles} from 'lucide-react';

interface OptimizedImageProps {
  webpSrc: string;
  jpgSrc: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  eager?: boolean;
}

export function OptimizedImage({
  webpSrc,
  jpgSrc,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  eager = false,
}: OptimizedImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#f4e9ed] via-[#faf6f7] to-[#efe3e8] p-4 text-center text-[#8e2349] ${className}`}
      >
        <Sparkles className="h-5 w-5 opacity-70" aria-hidden="true" />
        <span className="font-display text-lg leading-snug text-[#1c191a]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <picture className="block w-full h-full">
      <source srcSet={webpSrc} type="image/webp" />
      <img
        src={jpgSrc}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </picture>
  );
}
