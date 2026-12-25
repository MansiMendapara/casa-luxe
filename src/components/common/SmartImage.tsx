import { useState } from 'react';
import { cn } from '@/lib/cn';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  aspectClass?: string;
  priority?: boolean;
}

export function SmartImage({
  src,
  alt,
  className,
  containerClassName,
  aspectClass = 'aspect-[4/3]',
  priority = false,
}: SmartImageProps) {
  const [errored, setErrored] = useState(false);

  return (
    <div className={cn('relative overflow-hidden bg-sand/25', aspectClass, containerClassName)}>
      {errored ? (
        <div className="flex h-full w-full items-center justify-center bg-sand/30 p-6 text-center">
          <span className="font-serif text-sm tracking-wide text-charcoal/60">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setErrored(true)}
          className={cn('h-full w-full object-cover transition-transform duration-700', className)}
        />
      )}
    </div>
  );
}
