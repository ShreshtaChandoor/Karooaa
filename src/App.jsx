import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DestinationCarousel from './components/DestinationCarousel';
import PackageCard from './components/PackageCard';
import PackageDetailModal from './components/PackageDetailModal';
import BookingModal from './components/BookingModal';
import CustomTripBuilder from './components/CustomTripBuilder';
import DestinationGuide from './components/DestinationGuide';
import AboutSection from './components/AboutSection';
import Testimonials from './components/Testimonials';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import { TOUR_PACKAGES } from './data/travelData';
import { Filter, SlidersHorizontal, Sparkles, Phone, MessageSquare, ArrowUpDown } from 'lucide-react';

export default function App() {
  // Navigation & Category states
  const [activeCategoryTab, setActiveCategoryTab] = useState('All');
  const [selectedDestinationFilter, setSelectedDestinationFilter] = useState('All');
  const [sortBy, setSortBy] = useState('featured'); // 'featured', 'price-low', 'price-high', 'rating'
  
  // Hero Search Criteria
  const [heroSearchFilter, setHeroSearchFilter] = useState(null);

  // Modals
  const [detailModalTour, setDetailModalTour] = useState(null);
  const [bookingModalTour, setBookingModalTour] = useState(null);

  // Handle Hero Search Trigger
  const handleHeroSearch = (filters) => {
    setHeroSearchFilter(filters);
    if (filters.category && filters.category !== 'All') {
      setActiveCategoryTab(filters.category);
    }
  };

  // Handle Destination Carousel Select
  const handleSelectDestinationFromCarousel = (destName) => {
    setSelectedDestinationFilter(destName);
    const el = document.getElementById('packages');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Filter and Sort Packages
  const filteredPackages = useMemo(() => {
    return TOUR_PACKAGES.filter((pkg) => {
      // Category filter (Karnataka, Goa, Combo, All)
      if (activeCategoryTab !== 'All' && pkg.category !== activeCategoryTab) {
        return false;
      }

      // Destination Carousel filter
      if (selectedDestinationFilter !== 'All') {
        const destLower = selectedDestinationFilter.toLowerCase();
        const destNorm = destLower.replace(/u$/, '');
        const inTitle = pkg.title.toLowerCase().includes(destNorm);
        const inRoute = pkg.route.toLowerCase().includes(destNorm);
        const inTag = pkg.tagline.toLowerCase().includes(destNorm);
        if (!inTitle && !inRoute && !inTag) {
          return false;
        }
      }

      // Hero search filters if applied
      if (heroSearchFilter) {
        if (heroSearchFilter.location !== 'All') {
          const locLower = heroSearchFilter.location.toLowerCase();
          const locNorm = locLower.replace(/u$/, '');
          const matchLoc = pkg.title.toLowerCase().includes(locNorm) ||
                           pkg.route.toLowerCase().includes(locNorm) ||
                           pkg.tagline.toLowerCase().includes(locNorm);
          if (!matchLoc) return false;
        }

        if (heroSearchFilter.duration !== 'All') {
          if (heroSearchFilter.duration === 'short' && pkg.daysCount > 5) return false;
          if (heroSearchFilter.duration === 'medium' && (pkg.daysCount < 6 || pkg.daysCount > 7)) return false;
          if (heroSearchFilter.duration === 'long' && pkg.daysCount < 8) return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // featured default
    });
  }, [activeCategoryTab, selectedDestinationFilter, heroSearchFilter, sortBy]);

  const handleOpenCustomTrip = () => {
    const el = document.getElementById('custom-planner');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B131E] text-stone-100 flex flex-col font-sans">
      
      {/* Top Navbar */}
      <Navbar
        onOpenCustomTrip={handleOpenCustomTrip}
        onSelectCategory={(cat) => {
          setActiveCategoryTab(cat);
          setSelectedDestinationFilter('All');
        }}
      />

      {/* Hero Section (Recreates Reference Image 1) */}
      <Hero
        onSearch={handleHeroSearch}
        activeCategoryTab={activeCategoryTab}
        setActiveCategoryTab={setActiveCategoryTab}
      />

      {/* Destination Showcase (Recreates Reference Image 2) */}
      <DestinationCarousel
        onSelectDestination={handleSelectDestinationFromCarousel}
      />

      {/* Curated Tour Packages Section */}
      <section id="packages" className="py-20 sm:py-28 relative bg-[#0B131E] overflow-hidden">
        
        {/* Ambient glow */}
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-300 text-xs font-semibold uppercase tracking-widest mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Handcrafted Journeys</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-wide">
                Bespoke Tour Packages
              </h2>
              <p className="mt-2 text-stone-300 text-sm max-w-xl">
                Every itinerary includes verified 4/5-star boutique stays, dedicated private chauffeurs, curated heritage walks, and 24/7 Himachal concierge care.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'All', label: 'All Packages' },
                { id: 'Karnataka', label: 'Karnataka' },
                { id: 'Goa', label: 'Goa' },
                { id: 'Combo', label: 'Kar + Goa Combo' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveCategoryTab(tab.id);
                    setSelectedDestinationFilter('All');
                    setHeroSearchFilter(null);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                    activeCategoryTab === tab.id && selectedDestinationFilter === 'All'
                      ? 'bg-amber-400 text-slate-950 font-bold shadow-lg shadow-amber-500/20'
                      : 'bg-white/5 border border-white/10 text-stone-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Active Filter Indicators & Sorting Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 mb-8 border-b border-white/10 gap-4 text-xs">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-stone-400">
                Showing <strong className="text-white">{filteredPackages.length}</strong> signature journeys
              </span>

              {selectedDestinationFilter !== 'All' && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/30">
                  <span>Destination: {selectedDestinationFilter}</span>
                  <button
                    onClick={() => setSelectedDestinationFilter('All')}
                    className="hover:text-white ml-1 font-bold"
                  >
                    ×
                  </button>
                </div>
              )}

              {heroSearchFilter && (
                <button
                  onClick={() => setHeroSearchFilter(null)}
                  className="text-stone-400 hover:text-amber-400 underline ml-2"
                >
                  Clear search filters
                </button>
              )}
            </div>

            {/* Sorting Dropdown */}
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <ArrowUpDown className="w-3.5 h-3.5 text-stone-400" />
              <span className="text-stone-400">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#142132] border border-white/15 rounded-xl px-3 py-1.5 text-xs text-stone-200 focus:outline-none focus:border-amber-400 cursor-pointer"
              >
                <option value="featured">Featured Curations</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Guest Rating</option>
              </select>
            </div>
          </div>

          {/* Packages Grid */}
          {filteredPackages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPackages.map((tour) => (
                <PackageCard
                  key={tour.id}
                  tour={tour}
                  onViewDetails={(t) => setDetailModalTour(t)}
                  onBookNow={(t) => setBookingModalTour(t)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-4 rounded-3xl bg-white/5 border border-white/10 max-w-lg mx-auto">
              <Sparkles className="w-8 h-8 text-amber-400 mx-auto mb-3" />
              <h3 className="font-serif text-xl font-bold text-white">No exact packages matched your filter</h3>
              <p className="text-xs text-stone-400 mt-2 mb-6">
                Don't worry! We can handcraft a custom itinerary for any destination or duration you desire.
              </p>
              <button
                onClick={() => {
                  setActiveCategoryTab('All');
                  setSelectedDestinationFilter('All');
                  setHeroSearchFilter(null);
                }}
                className="px-6 py-2.5 rounded-full bg-amber-400 text-slate-950 font-bold text-xs"
              >
                Reset All Filters
              </button>
            </div>
          )}

        </div>
      </section>

      {/* Destination Compendium & Highlights */}
      <DestinationGuide
        onSelectFilter={(cat) => {
          setActiveCategoryTab(cat);
          setSelectedDestinationFilter('All');
        }}
      />

      {/* Interactive Custom Trip Builder */}
      <CustomTripBuilder
        onOpenContact={() => {
          const el = document.getElementById('contact');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* The Karooaa Story: Himachal to South Coast */}
      <AboutSection />

      {/* Guest Testimonials */}
      <Testimonials />

      {/* FAQ Section */}
      <FAQSection />

      {/* Footer */}
      <Footer
        onSelectCategory={(cat) => {
          setActiveCategoryTab(cat);
          const el = document.getElementById('packages');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Modals */}
      {detailModalTour && (
        <PackageDetailModal
          tour={detailModalTour}
          onClose={() => setDetailModalTour(null)}
          onBookNow={(t) => {
            setDetailModalTour(null);
            setBookingModalTour(t);
          }}
        />
      )}

      {bookingModalTour && (
        <BookingModal
          tour={bookingModalTour}
          onClose={() => setBookingModalTour(null)}
        />
      )}

      {/* Floating WhatsApp Quick Action Button */}
      <aside aria-label="Quick contact" className="fixed bottom-6 right-6 z-40">
        <a
          href="https://wa.me/919816000000?text=Hello%20Karooaa%20Team%2C%20I%20would%20like%20to%20inquire%20about%20Karnataka%20and%20Goa%20tour%20packages."
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-2xl hover:scale-105 active:scale-95 transition-all"
        >
          <div className="relative">
            <MessageSquare className="w-5 h-5 fill-white" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-300 animate-ping" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400" />
          </div>
          <span className="text-xs font-bold tracking-wide hidden sm:inline">
            Himachal Concierge
          </span>
        </a>
      </aside>

    </div>
  );
}
