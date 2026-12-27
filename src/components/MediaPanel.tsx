import {useState} from 'react';
import {FilmGrain} from './FilmGrain';

interface MediaPanelProps {
  src: string;
  alt: string;
  fallbackText: string;
  grainId: string;
  className?: string;
  imgClassName?: string;
  variant?: 'portrait' | 'work' | 'avatar';
}

export function MediaPanel({
  src,
  alt,
  fallbackText,
  grainId,
  className = '',
  imgClassName = '',
  variant = 'work',
}: MediaPanelProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'missing'>('loading');

  const textClass =
    variant === 'avatar'
      ? 'text-[42px] sm:text-[48px] tracking-[0.02em]'
      : variant === 'portrait'
        ? 'text-[130px] sm:text-[180px] lg:text-[210px] leading-none tracking-[-0.02em]'
        : 'text-[116px] sm:text-[156px] lg:text-[190px] leading-none tracking-[-0.03em]';

  const gradientClass =
    variant === 'portrait'
      ? 'bg-gradient-to-br from-[#1C2B3A] via-[#0F6B6B] to-[#D9A441]/85'
      : variant === 'avatar'
        ? 'bg-gradient-to-br from-[#1C2B3A] via-[#0F6B6B] to-[#D9A441]/90'
        : 'bg-gradient-to-tr from-[#1C2B3A] via-[#0F6B6B]/95 to-[#D9A441]/80';

  return (
    <div className={`relative overflow-hidden ${gradientClass} ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 82% 18%, rgba(217, 164, 65, 0.28), transparent 52%), radial-gradient(circle at 18% 85%, rgba(28, 43, 58, 0.45), transparent 58%)',
        }}
      />
      <FilmGrain id={grainId} opacity={0.07} />

      <div
        aria-hidden={status === 'loaded'}
        className={`absolute inset-0 flex items-center justify-center select-none transition-opacity duration-300 ${
          status === 'loaded' ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <span className={`font-serif outline-serif ${textClass}`}>{fallbackText}</span>
      </div>

      {status !== 'missing' && (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('missing')}
          className={`relative z-10 h-full w-full object-cover transition-opacity duration-500 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}

interface BrandLogoProps {
  onInk: boolean;
  businessName: string;
}

export function BrandLogo({onInk, businessName}: BrandLogoProps) {
  const [logoStatus, setLogoStatus] = useState<'loading' | 'loaded' | 'missing'>('loading');

  return (
    <span
      className={`inline-flex items-center justify-center transition-colors duration-300 ${
        onInk ? 'rounded-xl bg-[#F6F1E7] px-3.5 py-2' : 'py-1'
      }`}
    >
      {logoStatus !== 'missing' && (
        <img
          src="/logo.png"
          alt={businessName}
          referrerPolicy="no-referrer"
          onLoad={() => setLogoStatus('loaded')}
          onError={() => setLogoStatus('missing')}
          className={`h-6 w-auto object-contain mix-blend-multiply sm:h-7 ${
            logoStatus === 'loaded' ? 'block' : 'hidden'
          }`}
        />
      )}
      {logoStatus !== 'loaded' && (
        <span className="inline-flex items-center gap-2 whitespace-nowrap font-serif text-[26px] leading-none tracking-[-0.01em] text-[#1C2B3A]">
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            className="shrink-0"
          >
            <rect x="3" y="3" width="18" height="18" rx="4" stroke="#1C2B3A" strokeWidth="1.6" />
            <path d="M7.5 15.5L11 12L13.5 14.5L16.5 8.5" stroke="#0F6B6B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="16.5" cy="8.5" r="1.8" fill="#D9A441" />
          </svg>
          <span>{businessName}</span>
        </span>
      )}
    </span>
  );
}
