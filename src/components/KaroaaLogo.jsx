import React from 'react';

export function HampiKalamkariMark({ className = 'w-10 h-10' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Kalamkari outer double-ring & bead border */}
      <circle cx="32" cy="32" r="30" stroke="#C5A880" strokeWidth="1.4" />
      <circle cx="32" cy="32" r="27" stroke="#FBBF24" strokeWidth="0.75" strokeDasharray="2 2.2" />

      {/* Subtle Kalamkari lotus-arch halo behind gopuram */}
      <path
        d="M14 44 C14 27, 22 14, 32 10 C42 14, 50 27, 50 44"
        stroke="#C5A880"
        strokeWidth="0.9"
        strokeOpacity="0.6"
      />
      {/* Kalamkari decorative dots along inner arch */}
      <circle cx="17" cy="31" r="0.9" fill="#FBBF24" />
      <circle cx="21" cy="21" r="0.9" fill="#FBBF24" />
      <circle cx="43" cy="21" r="0.9" fill="#FBBF24" />
      <circle cx="47" cy="31" r="0.9" fill="#FBBF24" />

      {/* Hampi Temple Kalasha (finial) */}
      <line x1="32" y1="8.5" x2="32" y2="12.5" stroke="#FBBF24" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="32" cy="13.5" r="1.3" fill="#FBBF24" />

      {/* Hampi Gopuram (Stepped Dravidian Spire Tiers - Kalamkari linework) */}
      <path d="M27.5 18 H36.5 L34.5 15 H29.5 Z" stroke="#FDE68A" strokeWidth="1.2" fill="#C5A880" fillOpacity="0.18" strokeLinejoin="round" />
      <path d="M24.5 23 H39.5 L37.2 18 H26.8 Z" stroke="#FBBF24" strokeWidth="1.2" fill="#C5A880" fillOpacity="0.15" strokeLinejoin="round" />
      <path d="M21.5 28.5 H42.5 L40 23 H24 Z" stroke="#FDE68A" strokeWidth="1.2" fill="#C5A880" fillOpacity="0.18" strokeLinejoin="round" />
      <path d="M18.5 34.5 H45.5 L43 28.5 H21 Z" stroke="#FBBF24" strokeWidth="1.2" fill="#C5A880" fillOpacity="0.12" strokeLinejoin="round" />

      {/* Fine vertical Kalamkari ribs on tiers */}
      <line x1="32" y1="15" x2="32" y2="34.5" stroke="#FDE68A" strokeWidth="0.8" strokeOpacity="0.7" />
      <line x1="28.5" y1="18" x2="27" y2="34.5" stroke="#C5A880" strokeWidth="0.7" strokeOpacity="0.65" />
      <line x1="35.5" y1="18" x2="37" y2="34.5" stroke="#C5A880" strokeWidth="0.7" strokeOpacity="0.65" />

      {/* Temple Mandapa Base & Pillared Sanctum */}
      <rect x="16" y="34.5" width="32" height="11.5" stroke="#FBBF24" strokeWidth="1.25" fill="#0B131E" fillOpacity="0.6" />
      {/* Carved Pillars */}
      <line x1="20.5" y1="34.5" x2="20.5" y2="46" stroke="#C5A880" strokeWidth="1.2" />
      <line x1="25.5" y1="34.5" x2="25.5" y2="46" stroke="#C5A880" strokeWidth="1.2" />
      <line x1="38.5" y1="34.5" x2="38.5" y2="46" stroke="#C5A880" strokeWidth="1.2" />
      <line x1="43.5" y1="34.5" x2="43.5" y2="46" stroke="#C5A880" strokeWidth="1.2" />

      {/* Central Sanctum Archway */}
      <path d="M29 46 V39.5 C29 37.5, 35 37.5, 35 39.5 V46" stroke="#FDE68A" strokeWidth="1.25" fill="#FBBF24" fillOpacity="0.15" />

      {/* Stepped Plinth */}
      <line x1="13" y1="46.5" x2="51" y2="46.5" stroke="#FBBF24" strokeWidth="1.3" strokeLinecap="round" />

      {/* Kalamkari Lotus Petals Base */}
      <path
        d="M20 50.5 C23 48, 26 48, 28 50.5 C30 47.5, 34 47.5, 36 50.5 C38 48, 41 48, 44 50.5"
        stroke="#C5A880"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25 53.5 C28 51.5, 36 51.5, 39 53.5"
        stroke="#FBBF24"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function KarooaaLogo({ showSubtitle = true, size = 'md' }) {
  const iconSize = size === 'lg' ? 'w-12 h-12' : 'w-10 h-10 sm:w-11 sm:h-11';
  const textSize = size === 'lg' ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl';

  return (
    <div className="flex items-center gap-3 group">
      <div className="relative shrink-0 rounded-full bg-[#0B131E]/90 p-0.5 shadow-md shadow-amber-500/15 group-hover:scale-105 transition-transform duration-300">
        <HampiKalamkariMark className={iconSize} />
      </div>
      <div className="flex flex-col text-left">
        <span className={`font-serif ${textSize} font-bold tracking-[0.22em] text-white uppercase group-hover:text-amber-300 transition-colors leading-none`}>
          KAROOAA
        </span>
        {showSubtitle && (
          <span className="text-[8px] sm:text-[9px] font-sans font-medium tracking-[0.26em] text-amber-300/80 uppercase mt-1">
            Himachal • Karnataka • Goa
          </span>
        )}
      </div>
    </div>
  );
}
