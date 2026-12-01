import React from 'react';
import { Clock, MapPin, Star, CheckCircle, ArrowRight, Sparkles, Send } from 'lucide-react';

export default function PackageCard({ tour, onViewDetails, onBookNow }) {
  return (
    <div className="group rounded-3xl bg-[#142132] border border-white/10 hover:border-amber-400/40 transition-all duration-300 overflow-hidden flex flex-col shadow-xl hover:shadow-2xl hover:shadow-amber-500/10">
      
      {/* Top Image Banner */}
      <div className="relative h-64 sm:h-72 w-full overflow-hidden">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        
        {/* Dark subtle gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#142132] via-transparent to-black/40" />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-400 text-slate-950 shadow-md">
            {tour.badge}
          </span>
          
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-amber-300 text-xs font-semibold border border-white/15">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{tour.rating}</span>
            <span className="text-stone-400 text-[10px]">({tour.reviewsCount})</span>
          </div>
        </div>

        {/* Duration pill overlay */}
        <div className="absolute bottom-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs font-medium text-stone-200">
          <Clock className="w-3.5 h-3.5 text-amber-400" />
          <span>{tour.duration}</span>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Route path */}
          <div className="flex items-center gap-1.5 text-xs text-amber-400/90 font-medium mb-2.5">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{tour.route}</span>
          </div>

          <h3 className="font-serif text-xl sm:text-2xl font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-2">
            {tour.title}
          </h3>

          <p className="text-xs sm:text-sm text-stone-300 mt-2 line-clamp-2 leading-relaxed">
            {tour.tagline}
          </p>

          {/* Quick Inclusions Preview */}
          <div className="mt-4 space-y-1.5 border-t border-white/10 pt-4">
            {tour.inclusions.slice(0, 3).map((inc, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-stone-300">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span className="line-clamp-1">{inc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Price & Action Buttons */}
        <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-stone-400 uppercase tracking-wider">Starting From</span>
            </div>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="text-2xl font-bold text-white">
                ₹{tour.price.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-stone-400 line-through">
                ₹{tour.originalPrice.toLocaleString('en-IN')}
              </span>
              <span className="text-[10px] text-stone-400">/ person</span>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => onViewDetails(tour)}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-full border border-white/20 text-xs font-semibold text-stone-200 hover:text-white hover:border-amber-400/50 hover:bg-white/5 transition-all text-center"
            >
              Itinerary & Sightseeing
            </button>
            <button
              onClick={() => onBookNow(tour)}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 text-xs font-bold hover:brightness-110 shadow-lg shadow-amber-500/20 active:scale-95 transition-all flex items-center justify-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send Inquiry</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
