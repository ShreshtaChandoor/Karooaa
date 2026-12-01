import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Globe, ChevronDown, Send } from 'lucide-react';
import KarooaaLogo, { HampiKalamkariMark } from './KaroaaLogo';

export default function Navbar({ onOpenCustomTrip, onSelectCategory }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currency, setCurrency] = useState('INR');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0B131E]/95 backdrop-blur-md py-3.5 border-b border-white/10 shadow-2xl' 
          : 'bg-gradient-to-b from-black/70 via-black/30 to-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Left: Clean Brand Logo & Name (Cleaner, Simpler, More Modern) */}
            <div className="flex items-center gap-6">
              <a href="#" aria-label="Karooaa Home">
                <KarooaaLogo showSubtitle={true} />
              </a>

              {/* Desktop Nav Links */}
              <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold tracking-wider uppercase text-stone-300 ml-4 border-l border-white/15 pl-6">
                <a href="#destinations" className="hover:text-amber-400 transition-colors">Destinations</a>
                <button 
                  onClick={() => {
                    onSelectCategory?.('Karnataka');
                    const el = document.getElementById('packages');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }} 
                  className="hover:text-amber-400 transition-colors cursor-pointer uppercase text-xs font-semibold tracking-wider"
                >
                  Karnataka
                </button>
                <button 
                  onClick={() => {
                    onSelectCategory?.('Goa');
                    const el = document.getElementById('packages');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }} 
                  className="hover:text-amber-400 transition-colors cursor-pointer uppercase text-xs font-semibold tracking-wider"
                >
                  Goa
                </button>
                <a href="#custom-planner" className="hover:text-amber-400 transition-colors">Custom Craft</a>
                <a href="#about" className="hover:text-amber-400 transition-colors">Our Story</a>
              </nav>
            </div>

            {/* Right: Currency / Concierge & Send Inquiry CTA */}
            <div className="flex items-center gap-3 sm:gap-4">
              
              {/* Currency Selector Pill */}
              <div className="hidden sm:flex items-center bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-xs text-stone-300">
                <Globe className="w-3.5 h-3.5 mr-1.5 text-amber-400" />
                <button 
                  onClick={() => setCurrency(currency === 'INR' ? 'USD' : 'INR')}
                  className="font-medium hover:text-white flex items-center gap-1"
                >
                  <span>{currency}</span>
                  <ChevronDown className="w-3 h-3 text-stone-400" />
                </button>
              </div>

              {/* Concierge Desk Call Button */}
              <a 
                href="https://wa.me/919816000000?text=Hi%20Karooaa%20Team%2C%20I%20am%20interested%20in%20planning%20a%20Karnataka%20or%20Goa%20tour"
                target="_blank"
                rel="noreferrer"
                className="hidden md:flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full border border-amber-400/30 text-amber-300 bg-amber-400/10 hover:bg-amber-400/20 transition-all"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Concierge Desk</span>
              </a>

              {/* Send Inquiry CTA Button */}
              <button
                onClick={onOpenCustomTrip}
                className="flex items-center gap-2 text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-slate-950 hover:brightness-110 shadow-lg shadow-amber-500/20 active:scale-95 transition-all"
              >
                <Send className="w-3.5 h-3.5 text-slate-950" />
                <span>Send Inquiry</span>
              </button>

              {/* Mobile Menu Hamburger */}
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden flex items-center justify-center w-9 h-9 rounded-full border border-white/15 bg-white/5 backdrop-blur-md text-stone-200 hover:text-white transition-all"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5 text-amber-400" /> : <Menu className="w-5 h-5" />}
              </button>

            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/85 backdrop-blur-xl lg:hidden flex flex-col pt-24 px-6 animate-fade-in">
          <div className="space-y-6 text-center my-auto">
            <div className="w-16 h-16 rounded-full bg-[#0B131E] border border-amber-400/30 mx-auto flex items-center justify-center mb-2 p-1">
              <HampiKalamkariMark className="w-full h-full" />
            </div>
            <h3 className="font-serif text-2xl text-white font-bold tracking-[0.22em]">KAROOAA</h3>
            <p className="text-xs text-amber-300/80 tracking-widest uppercase">HIMACHAL TO SOUTH SHORES</p>

            <nav className="flex flex-col gap-3 text-base font-medium text-stone-200">
              <a 
                href="#hero" 
                onClick={() => setMobileMenuOpen(false)} 
                className="hover:text-amber-400 py-2 border-b border-white/10"
              >
                Home
              </a>
              <a 
                href="#destinations" 
                onClick={() => setMobileMenuOpen(false)} 
                className="hover:text-amber-400 py-2 border-b border-white/10"
              >
                Explore Destinations
              </a>
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSelectCategory?.('Karnataka');
                  const el = document.getElementById('packages');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }} 
                className="hover:text-amber-400 py-2 border-b border-white/10 text-center w-full"
              >
                Karnataka Heritage & Mist
              </button>
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSelectCategory?.('Goa');
                  const el = document.getElementById('packages');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }} 
                className="hover:text-amber-400 py-2 border-b border-white/10 text-center w-full"
              >
                Goa Coastal & Luxury Escapes
              </button>
              <a 
                href="#custom-planner" 
                onClick={() => setMobileMenuOpen(false)} 
                className="hover:text-amber-400 py-2 border-b border-white/10"
              >
                Custom Tour Builder
              </a>
              <a 
                href="#about" 
                onClick={() => setMobileMenuOpen(false)} 
                className="hover:text-amber-400 py-2 border-b border-white/10"
              >
                Our Story
              </a>
              <a 
                href="#testimonials" 
                onClick={() => setMobileMenuOpen(false)} 
                className="hover:text-amber-400 py-2"
              >
                Traveler Reviews
              </a>
            </nav>

            <div className="pt-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCustomTrip();
                }}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-bold shadow-lg text-sm"
              >
                Send Inquiry
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
