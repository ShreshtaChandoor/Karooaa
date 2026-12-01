import React, { useState } from 'react';
import { X, Clock, MapPin, Star, CheckCircle2, XCircle, Calendar, Sparkles, MessageSquare, ShieldCheck, ChevronDown, ChevronUp, Image, Send, Camera } from 'lucide-react';

export default function PackageDetailModal({ tour, onClose, onBookNow }) {
  const [activeDay, setActiveDay] = useState(1);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  if (!tour) return null;

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in"
      onClick={onClose}
    >
      
      {/* Modal Container */}
      <div 
        className="relative w-full max-w-4xl bg-[#101B2B] border border-white/15 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors border border-white/20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto flex-1">
          
          {/* Header Image Hero */}
          <div className="relative h-64 sm:h-80 w-full">
            <img
              src={tour.image}
              alt={tour.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101B2B] via-[#101B2B]/40 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-400 text-slate-950">
                  {tour.category} • {tour.badge}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-black/50 text-stone-200 border border-white/20 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  {tour.duration}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-black/50 text-amber-300 border border-white/20 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  {tour.rating} ({tour.reviewsCount} reviews)
                </span>
              </div>

              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white leading-tight">
                {tour.title}
              </h2>
              <p className="text-amber-200/90 text-xs sm:text-sm mt-1 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                {tour.route}
              </p>
            </div>
          </div>

          {/* Modal Content Sections */}
          <div className="p-6 sm:p-8 space-y-10">
            
            {/* Overview & Highlights */}
            <div>
              <h3 className="font-serif text-xl font-bold text-white mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                Tour Highlights
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {tour.highlights.map((hl, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-3 rounded-2xl bg-white/5 border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                    <span className="text-xs sm:text-sm text-stone-200">{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Destination-Wise Sightseeing Photo Gallery (Organized by Itinerary) */}
            {tour.sightseeingGallery && tour.sightseeingGallery.length > 0 && (
              <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                      <Camera className="w-5 h-5 text-amber-400" />
                      Sightseeing Places Photo Gallery
                    </h3>
                    <p className="text-xs text-stone-400 mt-0.5">
                      Actual destinations & landmarks you will visit, arranged according to your itinerary
                    </p>
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20 self-start sm:self-auto">
                    {tour.sightseeingGallery.length} Key Landmarks
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {tour.sightseeingGallery.map((spot, idx) => (
                    <div 
                      key={idx}
                      className="group rounded-2xl bg-[#142132] border border-white/10 overflow-hidden flex flex-col hover:border-amber-400/40 transition-all duration-300 shadow-md"
                    >
                      <div className="relative h-44 w-full overflow-hidden">
                        <img
                          src={spot.image}
                          alt={spot.place}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#142132] via-transparent to-black/40" />
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-400 text-slate-950 shadow">
                          Day {spot.day}
                        </span>
                      </div>
                      
                      <div className="p-3.5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-1 text-[11px] text-amber-300/90 font-medium mb-1">
                            <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                            <span className="truncate">{spot.location}</span>
                          </div>
                          <h4 className="font-serif text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                            {spot.place}
                          </h4>
                          <p className="text-xs text-stone-300 mt-1.5 leading-relaxed">
                            {spot.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Day-by-Day Interactive Itinerary */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-amber-400" />
                  Detailed Day-Wise Itinerary
                </h3>
                <span className="text-xs text-stone-400">
                  {tour.itinerary.length} Days Planned
                </span>
              </div>

              <div className="space-y-3">
                {tour.itinerary.map((day) => {
                  const isOpen = activeDay === day.day;
                  return (
                    <div
                      key={day.day}
                      className={`rounded-2xl border transition-all ${
                        isOpen
                          ? 'border-amber-400/50 bg-white/5'
                          : 'border-white/10 bg-white/[0.02] hover:bg-white/[0.05]'
                      }`}
                    >
                      <button
                        onClick={() => setActiveDay(isOpen ? null : day.day)}
                        className="w-full p-4 flex items-center justify-between text-left"
                      >
                        <div className="flex items-center gap-3">
                          <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                            isOpen
                              ? 'bg-amber-400 text-slate-950'
                              : 'bg-white/10 text-stone-300'
                          }`}>
                            D{day.day}
                          </span>
                          <span className="font-semibold text-sm sm:text-base text-white">
                            {day.title}
                          </span>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-amber-400 shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-stone-400 shrink-0" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="px-4 pb-4 pt-1 text-xs sm:text-sm text-stone-300 leading-relaxed border-t border-white/5 pl-14">
                          {day.desc}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Inclusions */}
              <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/20">
                <h4 className="text-sm font-bold uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  What's Included
                </h4>
                <ul className="space-y-2 text-xs text-stone-300">
                  {tour.inclusions.map((inc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Exclusions */}
              <div className="p-5 rounded-2xl bg-rose-950/20 border border-rose-500/20">
                <h4 className="text-sm font-bold uppercase tracking-wider text-rose-400 mb-3 flex items-center gap-2">
                  <XCircle className="w-4 h-4" />
                  What's Not Included
                </h4>
                <ul className="space-y-2 text-xs text-stone-300">
                  <li className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold">•</span>
                    <span>Airfares or Train tickets to and from originating city</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold">•</span>
                    <span>Personal expenses, laundry, alcohol, and monument camera fees</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold">•</span>
                    <span>Optional adventure sports not specified in the itinerary</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold">•</span>
                    <span>Travel Insurance (can be added on request)</span>
                  </li>
                </ul>
              </div>

            </div>

            {/* Himachal Trust Box */}
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-400/20 flex items-center gap-3.5">
              <ShieldCheck className="w-8 h-8 text-amber-400 shrink-0" />
              <div className="text-xs">
                <span className="font-bold text-amber-300 block">Karooaa Peace-of-Mind Guarantee:</span>
                <span className="text-stone-300">
                  Handcrafted from our Himachal headquarters with 24/7 on-call concierge assistance, verified sanitized vehicles, and 100% transparent pricing with zero surprise charges.
                </span>
              </div>
            </div>

          </div>

        </div>

        {/* Sticky Bottom Pricing & Send Inquiry Bar */}
        <div className="p-4 sm:p-6 bg-[#0B131E] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-stone-400 block">
              Package Investment
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-bold text-white">
                ₹{tour.price.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-stone-400 line-through">
                ₹{tour.originalPrice.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-stone-400">/ person</span>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href={`https://wa.me/919848070319?text=Hello%20Karooaa%20Team%2C%20I%20want%20to%20inquire%20about%20the%20${encodeURIComponent(tour.title)}`}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-3 rounded-full border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10 text-xs font-semibold flex items-center justify-center gap-2 transition-colors flex-1 sm:flex-none"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>

            <button
              onClick={() => {
                onClose();
                onBookNow(tour);
              }}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 text-xs sm:text-sm font-bold hover:brightness-110 shadow-lg shadow-amber-500/25 active:scale-95 transition-all flex items-center justify-center gap-2 flex-1 sm:flex-none text-center"
            >
              <Send className="w-4 h-4 text-slate-950" />
              <span>Send Inquiry</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
