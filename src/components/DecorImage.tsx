import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface DecorImageProps {
  src: string;
  alt: string;
  title: string;
  categoryLabel: string;
  className?: string;
  priority?: boolean;
}

export function DecorImage({
  src,
  alt,
  title,
  categoryLabel,
  className = '',
  priority = false,
}: DecorImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FFF4EA] via-[#FBD5C9] to-[#F7C2D2] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#9E1B52]/35 bg-[#9E1B52]/12 text-[#871647]">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="text-xs font-medium text-[#871647]">{categoryLabel}</span>
        <span className="mt-1 font-display text-lg font-semibold text-[#2A0B18]">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
