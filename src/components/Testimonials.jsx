import React from 'react';
import { TESTIMONIALS } from '../data/travelData';
import { Star, Quote, MapPin, Heart } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-[#09111C] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-300 text-xs font-semibold uppercase tracking-widest mb-3">
            <Heart className="w-3.5 h-3.5 fill-amber-300" />
            <span>Traveler Chronicles</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-wide">
            Loved by Travelers Across India
          </h2>
          <p className="mt-3 text-stone-300 text-sm sm:text-base">
            From Himachal locals venturing south to travelers from Mumbai, Delhi, and Chandigarh exploring Karnataka and Goa with Karooaa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-[#111C2B] border border-white/10 flex flex-col justify-between shadow-xl hover:border-amber-400/30 transition-all hover:scale-[1.02] duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-white/20" />
                </div>

                <p className="text-xs sm:text-sm text-stone-300 leading-relaxed italic">
                  "{t.comment}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-amber-400/40"
                />
                <div>
                  <h4 className="text-xs font-bold text-white">{t.name}</h4>
                  <span className="text-[10px] text-amber-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {t.city}
                  </span>
                  <span className="text-[9px] text-stone-400 block mt-0.5">{t.tour}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
