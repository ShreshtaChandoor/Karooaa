import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, ShieldCheck, Heart } from 'lucide-react';
import KarooaaLogo from './KaroaaLogo';
import { supabase } from '../lib/supabase';

export default function Footer({ onSelectCategory }) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribeError, setSubscribeError] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    setIsSubscribing(true);
    setSubscribeError('');

    const { error } = await supabase
      .from('newsletter_subscribers')
      .insert([{ email: newsletterEmail.trim().toLowerCase() }]);

    setIsSubscribing(false);

    if (error && error.code !== '23505') {
      console.error('Error subscribing to newsletter:', error);
      setSubscribeError('Could not subscribe right now. Please try again.');
      return;
    }

    setSubscribed(true);
  };

  return (
    <footer className="bg-[#070D15] text-stone-300 border-t border-white/10 pt-16 pb-12 relative overflow-hidden">
      
      {/* Top Newsletter / Secret Deals Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#111E2E] to-[#152538] border border-white/15 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="max-w-xl text-center md:text-left">
            <span className="text-xs uppercase tracking-widest text-amber-400 font-bold block mb-1">
              Private Travel Journal & Secret Tariffs
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Join the Karooaa Insider Circle
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 mt-2">
              Receive handpicked seasonal flight alerts, unlisted private pool villa deals, and ₹2,500 off your inaugural Karnataka or Goa booking.
            </p>
          </div>

          <div className="w-full md:w-auto">
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md w-full">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="bg-black/40 border border-white/20 rounded-full px-5 py-3 text-xs sm:text-sm text-white placeholder-stone-400 focus:outline-none focus:border-amber-400 w-full sm:w-72"
                />
                <button
                  type="submit"
                  disabled={isSubscribing}
                  className="px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm transition-all shrink-0 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span>{isSubscribing ? 'Joining...' : 'Subscribe'}</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            ) : (
              <div className="px-6 py-3 rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs font-semibold text-center">
                ✓ Welcome! We've sent your ₹2,500 coupon code to {newsletterEmail}
              </div>
            )}
            {subscribeError && (
              <p className="text-rose-400 text-xs mt-2 text-center sm:text-left">{subscribeError}</p>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <KarooaaLogo showSubtitle={false} />
            
            <p className="text-xs text-stone-400 max-w-sm leading-relaxed">
              Curated by travel artisans rooted in Himachal Pradesh, specializing in private, bespoke holiday experiences across Karnataka’s heritage ruins and Goa’s golden coastlines.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a href="#" aria-label="Instagram" className="w-8 h-8 rounded-full bg-white/5 hover:bg-amber-400 hover:text-slate-950 border border-white/10 flex items-center justify-center text-stone-300 transition-colors">
                <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="#" aria-label="Facebook" className="w-8 h-8 rounded-full bg-white/5 hover:bg-amber-400 hover:text-slate-950 border border-white/10 flex items-center justify-center text-stone-300 transition-colors">
                <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.582 9 4.615V8z"/></svg>
              </a>
              <a href="#" aria-label="Twitter" className="w-8 h-8 rounded-full bg-white/5 hover:bg-amber-400 hover:text-slate-950 border border-white/10 flex items-center justify-center text-stone-300 transition-colors">
                <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>

            <div className="pt-2 text-[11px] text-amber-300/80 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Government Recognized Travel Boutique • 100% Verified Partners</span>
            </div>
          </div>

          {/* Karnataka Destinations */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Karnataka Wonders
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Hampi UNESCO Ruins</a></li>
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Coorg Coffee Highlands</a></li>
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Gokarna Om Beach & Cliffs</a></li>
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Kabini River & Tiger Safaris</a></li>
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Chikmagalur Peaks</a></li>
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Mysore Amba Vilas Palace</a></li>
            </ul>
          </div>

          {/* Goa Coastal Gems */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Goa Experiences
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">South Goa Serene Bays</a></li>
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Fontainhas Latin Quarters</a></li>
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">North Goa Sunset Lounges</a></li>
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Dudhsagar Cascading Falls</a></li>
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Private Yacht & Catamaran</a></li>
              <li><a href="#destinations" className="hover:text-amber-400 transition-colors">Organic Spice Plantations</a></li>
            </ul>
          </div>

          {/* Contact & Presence */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Offices & Concierge
            </h4>
            <ul className="space-y-3 text-xs text-stone-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span><strong className="text-white block">Himachal Headquarters:</strong> The Mall Road, Shimla / Dharamshala, HP</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span><strong className="text-white block">South Experience Hubs:</strong> Indiranagar (Bengaluru) & Panaji (Goa)</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <a href="tel:+919816000000" className="hover:text-white transition-colors">+91 98160 00000 (24/7 Desk)</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <a href="mailto:concierge@karooaa.com" className="hover:text-white transition-colors">concierge@karooaa.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-400 gap-4">
          <p>© {new Date().getFullYear()} Karooaa Journeys Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Terms of Booking</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Cancellation & Refund Policy</a>
          </div>
          <div className="flex items-center gap-1 text-stone-400">
            <span>Crafted with</span>
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
            <span>from Himachal for Indian Travelers</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
