import React, { useState } from 'react';
import { DESTINATION_HIGHLIGHTS } from '../data/travelData';
import { Star, MapPin, Sparkles, ArrowRight, Compass, ShieldCheck } from 'lucide-react';

export default function DestinationCarousel({ onSelectDestination }) {
  const [activeDestIndex, setActiveDestIndex] = useState(0);
  const activeDest = DESTINATION_HIGHLIGHTS[activeDestIndex];

  return (
    <section id="destinations" className="py-20 sm:py-28 relative overflow-hidden bg-[#0e1724]">
      {/* Subtle background ambient lights */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-300 text-xs font-semibold tracking-widest uppercase mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>Signature Regions</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-wide">
            Iconic Karnataka & Golden Goa
          </h2>
          <p className="mt-4 text-stone-300 text-sm sm:text-base leading-relaxed">
            Curated by our Himachal team who traveled every cliff, temple ruin, and seaside cove to design intimate, crowd-free experiences for discerning travelers.
          </p>
        </div>

        {/* Featured Spotlight Card (Inspired by Image 2 Hero spotlight with circular accent badge) */}
        <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-slate-900/80 mb-12">
          <div className="relative h-[380px] sm:h-[480px] w-full">
            <img
              src={activeDest.image}
              alt={activeDest.name}
              className="w-full h-full object-cover object-center transition-all duration-700 filter brightness-90"
            />
            {/* Cinematic Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B131E] via-[#0B131E]/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

            {/* Content overlaid on image */}
            <div className="absolute inset-0 p-6 sm:p-12 flex flex-col justify-between">
              
              {/* Top Badges */}
              <div className="flex items-center justify-between">
                <span className="px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-amber-300 uppercase tracking-widest">
                  {activeDest.region} • {activeDest.badge}
                </span>

                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/15 text-amber-400 text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{activeDest.rating}</span>
                  <span className="text-stone-400 font-normal">({activeDest.reviews} reviews)</span>
                </div>
              </div>

              {/* Center/Bottom Title with Circular Accent Badge (Inspired by Japanese seal in Image 2) */}
              <div className="max-w-2xl relative">
                {/* Decorative circular accent behind title */}
                <div className="absolute -top-10 -left-6 w-32 h-32 rounded-full bg-gradient-to-br from-amber-500/20 to-rose-500/10 blur-xl pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-amber-400/90 font-semibold mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{activeDest.subtitle}</span>
                  </div>
                  
                  <h3 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white uppercase tracking-wider">
                    {activeDest.name}
                  </h3>

                  {/* Highlights tags */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {activeDest.highlights.map((h, i) => (
                      <span key={i} className="text-xs px-3 py-1 rounded-lg bg-white/10 backdrop-blur-md text-stone-200 border border-white/10">
                        ✓ {h}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-6 text-xs text-stone-300">
                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase tracking-wider">Ideal For</span>
                      <span className="font-medium text-white">{activeDest.idealFor}</span>
                    </div>
                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase tracking-wider">Best Season</span>
                      <span className="font-medium text-amber-300">{activeDest.bestTime}</span>
                    </div>
                  </div>

                  {/* Explore Packages Button */}
                  <div className="mt-6">
                    <button
                      onClick={() => onSelectDestination(activeDest.name)}
                      className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-bold text-sm hover:brightness-110 shadow-lg shadow-amber-500/20 active:scale-95 transition-all group"
                    >
                      <span>Explore {activeDest.name} Packages</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Circular Thumbnail Selector (Directly Inspired by Image 2 bottom circular icons) */}
        <div className="flex flex-col items-center">
          <p className="text-xs uppercase tracking-widest text-stone-400 mb-4 font-semibold">
            Select a Destination to Spotlight
          </p>

          <div className="flex items-center justify-start sm:justify-center gap-4 sm:gap-6 w-full overflow-x-auto pb-4 pt-1 px-2 no-scrollbar">
            {DESTINATION_HIGHLIGHTS.map((dest, idx) => (
              <button
                key={dest.id}
                onClick={() => setActiveDestIndex(idx)}
                className={`group flex flex-col items-center gap-2 focus:outline-none transition-all duration-300 shrink-0 ${
                  idx === activeDestIndex ? 'scale-110' : 'opacity-70 hover:opacity-100 hover:scale-105'
                }`}
              >
                {/* Circular image frame with border badge */}
                <div className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-full p-1 transition-all ${
                  idx === activeDestIndex
                    ? 'ring-4 ring-amber-400 ring-offset-2 ring-offset-[#0e1724]'
                    : 'border border-white/20 hover:border-amber-400/50'
                }`}>
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover rounded-full"
                  />
                  {idx === activeDestIndex && (
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center text-[10px] font-bold shadow">
                      ★
                    </div>
                  )}
                </div>

                <div className="text-center">
                  <span className={`block text-xs font-bold tracking-wider ${
                    idx === activeDestIndex ? 'text-amber-300' : 'text-stone-300'
                  }`}>
                    {dest.name}
                  </span>
                  <span className="block text-[9px] uppercase tracking-wider text-stone-400">
                    {dest.region}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
