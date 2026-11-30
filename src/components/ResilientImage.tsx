import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-slate-100 border border-slate-200 p-8 text-center ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="text-slate-400 mb-3"
        >
          <circle
            cx="18"
            cy="18"
            r="15"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M7 22L18 11L29 22"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M18 11V29" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <p className="font-serif text-base text-slate-700">{fallbackTitle}</p>
        <p className="text-xs text-slate-500 mt-1">Ger Mongolia Archive</p>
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
