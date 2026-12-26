import { memo, useEffect, useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  eager?: boolean;
}

export const ResilientImage = memo(function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  eager = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#FAF7F2] p-3 text-center ${className}`}
      >
        <div className="mb-1.5 flex h-10 w-10 items-center justify-center rounded-full bg-[#FEF3C7] text-[#C41E2E]">
          <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
        </div>
        <span className="line-clamp-2 text-[11px] font-bold text-[#18110F]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : 'low'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
});
