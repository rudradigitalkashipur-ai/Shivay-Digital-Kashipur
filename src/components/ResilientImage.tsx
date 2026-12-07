import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-neutral-100 via-white to-emerald-50 dark:from-[#161616] dark:via-[#0A0A0A] dark:to-[#112419] text-neutral-600 dark:text-[#A3A3A3] p-6 text-center border border-neutral-300 dark:border-[#454545] ${className}`}
      >
        <ImageOff className="w-6 h-6 text-emerald-700 dark:text-[#00E676] mb-2" aria-hidden="true" />
        <span className="font-display text-sm font-semibold text-[#0A0A0A] dark:text-[#F5F5F5]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
