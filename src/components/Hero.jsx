import React, { useState, useEffect } from 'react';
import { HERO_SLIDES } from '../data/travelData';
import { Search, MapPin, Compass, Calendar, Users, Sparkles, ChevronRight, ArrowDown } from 'lucide-react';

export default function Hero({ onSearch, activeCategoryTab, setActiveCategoryTab }) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Search Bar Form State
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedDuration, setSelectedDuration] = useState('All');
  const [selectedTravelers, setSelectedTravelers] = useState('2');

  const currentSlide = HERO_SLIDES[activeSlideIndex];

  // Auto-advance slides every 7 seconds if user hasn't paused
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const handleThumbnailClick = (index) => {
    setIsAutoPlaying(false);
    setActiveSlideIndex(index);
  };

  const handleExecuteSearch = (e) => {
    e.preventDefault();
    onSearch({
      location: selectedLocation,
      type: selectedType,
      duration: selectedDuration,
      travelers: selectedTravelers,
      category: activeCategoryTab
    });
    const el = document.getElementById('packages');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-[100vh] sm:min-h-[105vh] flex flex-col justify-between pt-24 pb-12 sm:pb-16 overflow-hidden">
      {/* Background Image with smooth cross-fade */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === activeSlideIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
          }`}
          style={{ transition: 'opacity 1.2s ease-in-out, transform 8s ease-out' }}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center"
          />
          {/* Multi-layered cinematic overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B131E] via-[#0B131E]/40 to-black/50" />
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/20 to-black/70" />
        </div>
      ))}

      {/* Hero Core Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto text-center flex flex-col items-center justify-center pt-8 sm:pt-14">
        
        {/* Top Destination Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-4 animate-fade-in shadow-lg">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
          <span className="text-[10px] sm:text-xs font-semibold tracking-[0.25em] uppercase text-stone-200">
            {currentSlide.stateBadge} • {currentSlide.state}
          </span>
        </div>

        {/* Big Cinematic Display Title (Inspired by "ICELAND" in Image 1) */}
        <h1 className="font-serif text-5xl sm:text-7xl md:text-9xl lg:text-[10rem] font-bold tracking-[0.12em] uppercase text-white/95 select-none drop-shadow-2xl transition-all duration-700 leading-none">
          {currentSlide.title}
        </h1>

        {/* Subtitle with elegant serif styling (Inspired by "Eystrahorn mountains" in Image 1) */}
        <p className="font-serif italic text-lg sm:text-2xl md:text-3xl text-amber-100/90 max-w-3xl mt-2 sm:mt-4 drop-shadow font-normal transition-all duration-700">
          {currentSlide.subtitle}
        </p>

        {/* Three Sparkle Stars (Inspired by ✦ ✦ ✦ in Image 1) */}
        <div className="flex items-center justify-center gap-4 text-amber-300/80 my-3 sm:my-4 text-xs sm:text-sm">
          <span>✦</span>
          <span className="text-base sm:text-lg text-amber-400">✦</span>
          <span>✦</span>
        </div>

        {/* Curator Note Badge */}
        <p className="max-w-xl text-xs sm:text-sm text-stone-300 font-light leading-relaxed hidden sm:block bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
          <span className="text-amber-400 font-medium">Curator's Touch:</span> {currentSlide.curatorNote}
        </p>

        {/* Left Side: Floating Vertical Thumbnails (Inspired by Left Thumbnails in Image 1) */}
        <div className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-3.5 z-20">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => handleThumbnailClick(idx)}
              className={`group relative w-12 sm:w-16 h-16 sm:h-20 rounded-2xl overflow-hidden border-2 transition-all duration-300 shadow-xl ${
                idx === activeSlideIndex
                  ? 'border-amber-400 scale-110 shadow-amber-500/30'
                  : 'border-white/30 opacity-70 hover:opacity-100 hover:border-white'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/30" />
              <div className="absolute bottom-1 left-1 right-1 text-center">
                <span className="block text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-white truncate drop-shadow">
                  {slide.title}
                </span>
              </div>
            </button>
          ))}
          <div className="text-left mt-2 pl-1">
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-amber-300/90 block">
              FIND YOUR
            </span>
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-white block">
              JOURNEY
            </span>
          </div>
        </div>

        {/* Right Side: Rotating Stamp Seal (Inspired by the circular badge in Image 1) */}
        <div className="absolute right-4 sm:right-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center z-20 pointer-events-none">
          <div className="relative w-28 h-28 flex items-center justify-center">
            {/* Rotating SVG circular text */}
            <svg className="w-full h-full rotating-badge" viewBox="0 0 100 100">
              <path
                id="circlePath"
                d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                fill="none"
              />
              <text className="text-[9.5px] uppercase tracking-[0.18em] fill-amber-200/90 font-medium">
                <textPath href="#circlePath" startOffset="0%">
                  • KAROOAA CRAFTED • KARNATAKA • GOA •
                </textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-amber-400/30 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-amber-400" />
              </div>
            </div>
          </div>
          <span className="text-[10px] tracking-widest uppercase text-stone-300/70 mt-1 font-mono">
            {currentSlide.coordinates}
          </span>
        </div>

      </div>

      {/* Bottom Floating Interactive Search Glass Card (Inspired by the floating bar in Image 1) */}
      <div className="relative z-30 max-w-5xl mx-auto px-4 sm:px-6 w-full mt-6 sm:mt-10">
        
        {/* Curved Tabs on top of the search bar */}
        <div className="flex justify-center sm:justify-start -mb-px pl-2 sm:pl-6">
          <div className="inline-flex bg-white/10 backdrop-blur-md p-1 rounded-t-2xl border-t border-x border-white/20 gap-1">
            {[
              { id: 'All', label: 'All Journeys' },
              { id: 'Karnataka', label: 'Karnataka Heritage' },
              { id: 'Goa', label: 'Goa Beaches' },
              { id: 'Combo', label: 'Himachal Connect Combos' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategoryTab(tab.id)}
                className={`px-3 sm:px-5 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold tracking-wide transition-all ${
                  activeCategoryTab === tab.id
                    ? 'bg-white text-slate-950 shadow-md'
                    : 'text-stone-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* The White / Glass Floating Search Bar */}
        <form
          onSubmit={handleExecuteSearch}
          className="bg-white/95 backdrop-blur-xl text-slate-900 rounded-3xl sm:rounded-full p-3 sm:p-2.5 shadow-2xl border border-white/40 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-1"
        >
          {/* Field 1: Destination / Location */}
          <div className="flex-1 flex items-center px-4 py-2 sm:py-1 rounded-2xl hover:bg-stone-100/80 transition-colors cursor-pointer group">
            <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center mr-3 text-amber-700 shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="text-left flex-1 min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-stone-500">
                Location
              </span>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none cursor-pointer truncate"
              >
                <option value="All">All Popular Destinations</option>
                <option value="Hampi">Hampi (Vijayanagara Ruins)</option>
                <option value="Coorg">Coorg (Coffee & Mist)</option>
                <option value="South Goa">South Goa (Palolem & Agonda)</option>
                <option value="North Goa">North Goa (Vagator & Morjim)</option>
                <option value="Gokarna">Gokarna (Om Beach & Cliffs)</option>
                <option value="Kabini">Kabini & Nagarhole Safari</option>
                <option value="Chikmagalur">Chikmagaluru (Peaks & Estates)</option>
                <option value="Dudhsagar">Dudhsagar (Falls & Jungle)</option>
              </select>
            </div>
          </div>

          <div className="hidden sm:block w-px h-8 bg-stone-200" />

          {/* Field 2: Experience Type */}
          <div className="flex-1 flex items-center px-4 py-2 sm:py-1 rounded-2xl hover:bg-stone-100/80 transition-colors cursor-pointer group">
            <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center mr-3 text-emerald-700 shrink-0">
              <Compass className="w-4 h-4" />
            </div>
            <div className="text-left flex-1 min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-stone-500">
                Type
              </span>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none cursor-pointer truncate"
              >
                <option value="All">All Experience Styles</option>
                <option value="Heritage">Heritage & Temples</option>
                <option value="Luxury Beach">Luxury Beach Villas</option>
                <option value="Coffee">Coffee Estate & Rainforest</option>
                <option value="Wildlife">Wildlife & River Safari</option>
                <option value="Honeymoon">Romantic & Honeymoon</option>
              </select>
            </div>
          </div>

          <div className="hidden sm:block w-px h-8 bg-stone-200" />

          {/* Field 3: Duration / When */}
          <div className="flex-1 flex items-center px-4 py-2 sm:py-1 rounded-2xl hover:bg-stone-100/80 transition-colors cursor-pointer group">
            <div className="w-8 h-8 rounded-full bg-sky-50 flex items-center justify-center mr-3 text-sky-700 shrink-0">
              <Calendar className="w-4 h-4" />
            </div>
            <div className="text-left flex-1 min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-stone-500">
                Duration
              </span>
              <select
                value={selectedDuration}
                onChange={(e) => setSelectedDuration(e.target.value)}
                className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none cursor-pointer truncate"
              >
                <option value="All">Flexible Duration</option>
                <option value="short">4 - 5 Days</option>
                <option value="medium">6 - 7 Days</option>
                <option value="long">8+ Days (Grand Circuit)</option>
              </select>
            </div>
          </div>

          <div className="hidden sm:block w-px h-8 bg-stone-200" />

          {/* Field 4: Travelers */}
          <div className="flex-1 flex items-center px-4 py-2 sm:py-1 rounded-2xl hover:bg-stone-100/80 transition-colors cursor-pointer group">
            <div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center mr-3 text-purple-700 shrink-0">
              <Users className="w-4 h-4" />
            </div>
            <div className="text-left flex-1 min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-stone-500">
                Travelers
              </span>
              <select
                value={selectedTravelers}
                onChange={(e) => setSelectedTravelers(e.target.value)}
                className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none cursor-pointer truncate"
              >
                <option value="1">1 Solo Explorer</option>
                <option value="2">2 Couples / Friends</option>
                <option value="family">3-5 Family Group</option>
                <option value="group">6+ Big Group</option>
              </select>
            </div>
          </div>

          {/* Action Button: Navy/Charcoal pill with search icon (Inspired by Image 1) */}
          <button
            type="submit"
            className="w-full sm:w-14 sm:h-14 py-3 sm:py-0 rounded-2xl sm:rounded-full bg-[#162436] hover:bg-[#0B131E] text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95 shrink-0"
            title="Search Packages"
          >
            <Search className="w-5 h-5 text-amber-300" />
            <span className="sm:hidden ml-2 text-sm font-semibold">Find Packages</span>
          </button>
        </form>

      </div>

      {/* Floating Scroll Indicator */}
      <div className="flex justify-center mt-6 z-20">
        <a 
          href="#destinations" 
          className="text-stone-400 hover:text-amber-400 flex flex-col items-center gap-1 text-[11px] uppercase tracking-widest animate-bounce"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
}
