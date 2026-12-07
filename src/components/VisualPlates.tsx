import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface PhotoFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
  fallbackBg?: string;
}

export function PhotoFrame({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  fallbackTitle,
  fallbackBg = 'bg-neutral-900 text-neutral-300',
}: PhotoFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 p-6 text-center ${fallbackBg} ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-6 h-6 opacity-50" />
        <span className="text-xs tracking-wide opacity-80">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={imgClassName}
      />
    </div>
  );
}

/**
 * Bespoke architectural / atelier / culinary / athletic SVG study plates
 * used for secondary catalog slots beyond the 6 photographic assets.
 */
export function JewelleryVectorPlate({
  variant,
  title,
  carat,
}: {
  variant: 'solitaire' | 'collar' | 'cuff' | 'emerald' | 'signet';
  title: string;
  carat: string;
}) {
  return (
    <div className="relative w-full h-full bg-[#111013] flex items-center justify-center p-6 overflow-hidden select-none">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 45%, rgba(212,175,55,0.22), transparent 65%)',
        }}
      />
      <svg
        viewBox="0 0 240 180"
        className="w-44 h-36 relative z-10"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="16"
          y="16"
          width="208"
          height="148"
          stroke="#D4AF37"
          strokeOpacity="0.22"
          strokeWidth="0.75"
        />
        {variant === 'solitaire' && (
          <g stroke="#D4AF37" strokeWidth="1.2">
            <ellipse cx="120" cy="108" rx="42" ry="18" strokeOpacity="0.85" />
            <ellipse cx="120" cy="108" rx="34" ry="13" strokeOpacity="0.35" />
            <polygon points="120,42 138,60 128,82 112,82 102,60" fill="#D4AF37" fillOpacity="0.08" />
            <polyline points="102,60 138,60" strokeOpacity="0.6" />
            <polyline points="120,42 120,82" strokeOpacity="0.45" />
            <polyline points="110,51 120,60 130,51" strokeOpacity="0.6" />
          </g>
        )}
        {variant === 'collar' && (
          <g stroke="#D4AF37" strokeWidth="1.2">
            <path d="M58 54 C 72 122, 168 122, 182 54" strokeOpacity="0.9" />
            <path d="M68 58 C 82 112, 158 112, 172 58" strokeOpacity="0.35" />
            <polygon points="120,104 128,118 120,134 112,118" fill="#D4AF37" fillOpacity="0.14" />
            <circle cx="94" cy="96" r="2.5" fill="#D4AF37" />
            <circle cx="146" cy="96" r="2.5" fill="#D4AF37" />
          </g>
        )}
        {variant === 'cuff' && (
          <g stroke="#D4AF37" strokeWidth="1.3">
            <path d="M74 64 C 52 84, 58 118, 92 126 C 128 134, 176 122, 176 92 C 176 68, 146 56, 118 58" />
            <path d="M84 74 C 70 86, 72 108, 96 114 C 124 120, 158 112, 158 92" strokeOpacity="0.35" />
            <circle cx="76" cy="64" r="4" fill="#D4AF37" fillOpacity="0.25" />
            <circle cx="118" cy="58" r="4" fill="#D4AF37" fillOpacity="0.25" />
          </g>
        )}
        {variant === 'emerald' && (
          <g stroke="#D4AF37" strokeWidth="1.2">
            <rect x="96" y="48" width="48" height="68" rx="2" fill="#D4AF37" fillOpacity="0.08" />
            <rect x="104" y="56" width="32" height="52" strokeOpacity="0.55" />
            <line x1="96" y1="48" x2="104" y2="56" strokeOpacity="0.5" />
            <line x1="144" y1="48" x2="136" y2="56" strokeOpacity="0.5" />
            <line x1="96" y1="116" x2="104" y2="108" strokeOpacity="0.5" />
            <line x1="144" y1="116" x2="136" y2="108" strokeOpacity="0.5" />
            <line x1="120" y1="28" x2="120" y2="48" strokeOpacity="0.7" />
          </g>
        )}
        {variant === 'signet' && (
          <g stroke="#D4AF37" strokeWidth="1.2">
            <ellipse cx="120" cy="94" rx="44" ry="30" />
            <ellipse cx="120" cy="74" rx="22" ry="13" fill="#D4AF37" fillOpacity="0.12" />
            <path d="M112 74 L120 66 L128 74 L120 82 Z" strokeOpacity="0.8" />
          </g>
        )}
      </svg>
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] tracking-[0.18em] uppercase text-[#C8A96A]/75">
        <span>{title}</span>
        <span className="tabular-nums">{carat}</span>
      </div>
    </div>
  );
}

export function ArchitecturalPlate({
  code,
  type,
  elevationLabel,
}: {
  code: string;
  type: 'penthouse' | 'courtyard' | 'pavilion' | 'townhouse' | 'alpine';
  elevationLabel: string;
}) {
  return (
    <div className="relative w-full h-full bg-[#ECE9E1] text-[#141413] flex flex-col justify-between p-5 select-none overflow-hidden">
      <div className="flex items-center justify-between text-[10px] font-mono tracking-wider text-[#6A655D]">
        <span>PLATE {code}</span>
        <span>SCALE 1:200</span>
      </div>

      <svg viewBox="0 0 280 150" className="w-full h-36 my-auto" fill="none" aria-hidden="true">
        {/* Architectural grid lines */}
        <line x1="10" y1="130" x2="270" y2="130" stroke="#141413" strokeWidth="1" strokeOpacity="0.25" />
        <line x1="20" y1="20" x2="20" y2="135" stroke="#8C6D46" strokeWidth="0.6" strokeDasharray="3 3" />
        <line x1="260" y1="20" x2="260" y2="135" stroke="#8C6D46" strokeWidth="0.6" strokeDasharray="3 3" />

        {type === 'penthouse' && (
          <g stroke="#141413" strokeWidth="1.2">
            <rect x="44" y="42" width="192" height="88" fill="#F7F6F2" />
            <rect x="60" y="24" width="144" height="18" fill="#E3DEC8" fillOpacity="0.4" />
            <line x1="44" y1="86" x2="236" y2="86" strokeOpacity="0.4" />
            <line x1="108" y1="42" x2="108" y2="130" strokeOpacity="0.3" />
            <line x1="172" y1="42" x2="172" y2="130" strokeOpacity="0.3" />
            <rect x="204" y="28" width="32" height="14" stroke="#8C6D46" />
          </g>
        )}
        {type === 'courtyard' && (
          <g stroke="#141413" strokeWidth="1.2">
            <rect x="34" y="54" width="70" height="76" fill="#F7F6F2" />
            <rect x="176" y="54" width="70" height="76" fill="#F7F6F2" />
            <rect x="104" y="88" width="72" height="42" fill="#E3DEC8" fillOpacity="0.45" />
            <line x1="104" y1="68" x2="176" y2="68" stroke="#8C6D46" strokeWidth="1.5" />
            <circle cx="140" cy="108" r="10" stroke="#8C6D46" strokeOpacity="0.6" />
          </g>
        )}
        {type === 'pavilion' && (
          <g stroke="#141413" strokeWidth="1.2">
            <path d="M36 62 L244 48 L244 130 L36 130 Z" fill="#F7F6F2" />
            <line x1="24" y1="62" x2="256" y2="46" strokeWidth="2" />
            <line x1="90" y1="58" x2="90" y2="130" strokeOpacity="0.35" />
            <line x1="148" y1="54" x2="148" y2="130" strokeOpacity="0.35" />
            <line x1="200" y1="51" x2="200" y2="130" strokeOpacity="0.35" />
            <rect x="52" y="124" width="176" height="6" fill="#8C6D46" fillOpacity="0.35" stroke="none" />
          </g>
        )}
        {type === 'townhouse' && (
          <g stroke="#141413" strokeWidth="1.2">
            <rect x="78" y="24" width="124" height="106" fill="#F7F6F2" />
            <line x1="78" y1="58" x2="202" y2="58" strokeOpacity="0.4" />
            <line x1="78" y1="94" x2="202" y2="94" strokeOpacity="0.4" />
            <rect x="96" y="34" width="22" height="18" stroke="#8C6D46" />
            <rect x="162" y="34" width="22" height="18" stroke="#8C6D46" />
            <rect x="96" y="68" width="22" height="18" stroke="#8C6D46" />
            <rect x="162" y="68" width="22" height="18" stroke="#8C6D46" />
            <rect x="128" y="102" width="24" height="28" fill="#8C6D46" fillOpacity="0.2" />
          </g>
        )}
        {type === 'alpine' && (
          <g stroke="#141413" strokeWidth="1.2">
            <polygon points="48,92 140,34 232,92 232,130 48,130" fill="#F7F6F2" />
            <polygon points="84,94 140,56 196,94" stroke="#8C6D46" fill="none" />
            <line x1="48" y1="92" x2="232" y2="92" strokeOpacity="0.5" />
            <line x1="140" y1="34" x2="140" y2="130" strokeOpacity="0.2" />
          </g>
        )}
      </svg>

      <div className="flex items-center justify-between text-[11px] font-mono text-[#57524B] border-t border-[#141413]/15 pt-2.5">
        <span>{elevationLabel}</span>
        <span>ARCH. MONOGRAPH</span>
      </div>
    </div>
  );
}
