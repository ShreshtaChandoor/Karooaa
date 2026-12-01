import React from 'react';
import { Mountain, Palmtree, Compass, ShieldCheck, Heart, Award, Sparkles, PhoneCall } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 relative bg-[#0e1726] overflow-hidden">
      
      {/* Decorative ambient gradients */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-sky-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md">
              
              {/* Primary Image: Himachal Mountains meeting Southern Coast */}
              <div className="rounded-3xl overflow-hidden border border-white/20 shadow-2xl relative h-96 sm:h-[460px]">
                <img
                  src="https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=800&q=80"
                  alt="Himachal Valley Inspiration"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-amber-400 text-xs font-bold uppercase tracking-widest block">
                    Headquartered in Himachal Pradesh
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mt-1">
                    Mountain Hospitality Meets South Indian Splendor
                  </h3>
                </div>
              </div>

              {/* Overlapping Floating Secondary Badge */}
              <div className="absolute -bottom-6 -right-4 sm:-right-8 bg-[#162539]/95 backdrop-blur-xl border border-white/20 p-4 sm:p-5 rounded-2xl shadow-2xl max-w-[240px]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
                    <Heart className="w-5 h-5 fill-slate-950" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">12,000+ Journeys</span>
                    <span className="text-[10px] text-amber-300">4.95 ★ Verified Ratings</span>
                  </div>
                </div>
                <p className="text-[11px] text-stone-300 leading-snug">
                  "The most genuine travel team in India. True Pahadi honesty."
                </p>
              </div>

              {/* Rotating seal pill */}
              <div className="absolute -top-4 -left-4 sm:-left-6 bg-amber-400 text-slate-950 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wider shadow-lg flex items-center gap-2">
                <Mountain className="w-4 h-4" />
                <span>Born in Himachal</span>
              </div>

            </div>
          </div>

          {/* Right Column: Story & 4 Pillars */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-300 text-xs font-semibold uppercase tracking-widest">
              <Compass className="w-3.5 h-3.5" />
              <span>The Karooaa Story</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-wide leading-tight">
              Why a Himachal Travel Boutique Fell in Love with Karnataka & Goa
            </h2>

            <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
              Growing up amidst the majestic cedar forests and snow peaks of Himachal Pradesh, our founders learned early that true travel is about heartfelt connection, stillness, and genuine warmth.
            </p>

            <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
              When we first journeyed to Karnataka’s boulder-strewn kingdoms of <strong className="text-white">Hampi</strong>, the mist-laden coffee highlands of <strong className="text-white">Coorg</strong>, and the sun-kissed, secluded Portuguese bays of <strong className="text-white">Goa</strong>, we were captivated. We realized that Indian travelers deserve an authentic, zero-rush way to experience these southern wonders—free of tourist traps, crowded buses, and cookie-cutter itineraries.
            </p>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-amber-400/30 transition-all">
                <div className="w-8 h-8 rounded-xl bg-amber-400/10 text-amber-300 flex items-center justify-center mb-2.5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-sm text-white">Pahadi Trust & Transparency</h4>
                <p className="text-xs text-stone-400 mt-1 leading-normal">
                  Strictly zero hidden charges, zero forced shopping stops, and 100% verified boutique stays.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-amber-400/30 transition-all">
                <div className="w-8 h-8 rounded-xl bg-emerald-400/10 text-emerald-300 flex items-center justify-center mb-2.5">
                  <Palmtree className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-sm text-white">Secret Southern Hideaways</h4>
                <p className="text-xs text-stone-400 mt-1 leading-normal">
                  Private beach gazebos, hidden coffee estate trails, and sunset catamaran charters away from noisy crowds.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-amber-400/30 transition-all">
                <div className="w-8 h-8 rounded-xl bg-sky-400/10 text-sky-300 flex items-center justify-center mb-2.5">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-sm text-white">24/7 Dedicated Concierge</h4>
                <p className="text-xs text-stone-400 mt-1 leading-normal">
                  A personal travel curator from our Himachal HQ stays with you on WhatsApp from flight takeoff to landing back home.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-amber-400/30 transition-all">
                <div className="w-8 h-8 rounded-xl bg-purple-400/10 text-purple-300 flex items-center justify-center mb-2.5">
                  <Award className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-sm text-white">Executive Private Fleets</h4>
                <p className="text-xs text-stone-400 mt-1 leading-normal">
                  Immaculate private AC Innova Crystas & sedans with courteous, multilingual local chauffeurs.
                </p>
              </div>

            </div>

            {/* Quick stats banner */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="font-serif text-2xl font-bold text-amber-300 block">10+ Years</span>
                <span className="text-[11px] text-stone-400 uppercase tracking-wider">Curating Journeys</span>
              </div>
              <div className="h-8 w-px bg-white/10 hidden sm:block" />
              <div>
                <span className="font-serif text-2xl font-bold text-white block">98.8%</span>
                <span className="text-[11px] text-stone-400 uppercase tracking-wider">Happy Travelers</span>
              </div>
              <div className="h-8 w-px bg-white/10 hidden sm:block" />
              <div>
                <span className="font-serif text-2xl font-bold text-amber-300 block">100%</span>
                <span className="text-[11px] text-stone-400 uppercase tracking-wider">Tailor-Made</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
