import React, { useState } from 'react';
import { Sparkles, Compass, Check, ArrowRight, ShieldCheck, HeartHandshake, PhoneCall } from 'lucide-react';
import confetti from 'canvas-confetti';
import { supabase } from '../lib/supabase';

export default function CustomTripBuilder({ onOpenContact }) {
  const [step, setStep] = useState(1);
  const [selectedDestinations, setSelectedDestinations] = useState(['Hampi', 'Coorg', 'South Goa']);
  const [selectedStyle, setSelectedStyle] = useState('Heritage & Boutique Stays');
  const [selectedDuration, setSelectedDuration] = useState('6 - 8 Days');
  const [travelPace, setTravelPace] = useState('Balanced Leisure');
  const [submitted, setSubmitted] = useState(false);

  // Form input
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const destinationsList = [
    { name: 'Hampi', state: 'Karnataka', type: 'UNESCO Ruins & River' },
    { name: 'Coorg', state: 'Karnataka', type: 'Misty Coffee Plantations' },
    { name: 'South Goa', state: 'Goa', type: 'Quiet Beaches & Portuguese Villas' },
    { name: 'North Goa', state: 'Goa', type: 'Cliffs, Nightlife & Beach Clubs' },
    { name: 'Gokarna', state: 'Karnataka', type: 'Sacred Temples & Cliff Treks' },
    { name: 'Kabini', state: 'Karnataka', type: 'Tiger & Leopard Safaris' },
    { name: 'Chikmagalur', state: 'Karnataka', type: 'Western Ghats Peaks' },
    { name: 'Dudhsagar', state: 'Goa', type: 'Jungle Waterfalls & Spice Farms' }
  ];

  const stayStyles = [
    { title: 'Heritage Palaces & Mansions', desc: 'Indo-Portuguese estates & royal royal courtyards' },
    { title: 'Luxury Beachfront Cottages', desc: 'Crescent sands with ocean waves steps away' },
    { title: 'Private Plantation Bungalows', desc: 'Hidden amidst 100-acre coffee & pepper estates' },
    { title: 'Ultra-Luxury Private Pool Villas', desc: 'Dedicated butler, plunge pool & chef service' }
  ];

  const handleToggleDestination = (destName) => {
    if (selectedDestinations.includes(destName)) {
      if (selectedDestinations.length > 1) {
        setSelectedDestinations(selectedDestinations.filter(d => d !== destName));
      }
    } else {
      setSelectedDestinations([...selectedDestinations, destName]);
    }
  };

  const handleFinishCustomPlan = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    const { error } = await supabase.from('custom_trip_inquiries').insert([
      {
        destinations: selectedDestinations,
        stay_style: selectedStyle,
        duration: selectedDuration,
        travel_pace: travelPace,
        guest_name: name.trim(),
        guest_phone: phone.trim(),
        notes: notes.trim() || null,
      },
    ]);

    setIsSubmitting(false);

    if (error) {
      console.error('Error saving custom trip inquiry:', error);
      setSubmitError('Could not save your custom trip request. Please try again.');
      return;
    }

    setSubmitted(true);
    try {
      confetti({ particleCount: 90, spread: 60 });
    } catch (err) {}
  };

  return (
    <section id="custom-planner" className="py-20 sm:py-28 relative bg-[#09101A] overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-300 text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Trip Studio</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-wide">
            Design Your Bespoke Itinerary
          </h2>
          <p className="mt-3 text-stone-300 text-sm sm:text-base">
            Can't find an exact fit? Customize your dream Karnataka & Goa circuit. Our Himachal travel artisans will curate day-wise routes, secret hideouts, and private chauffeurs.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-2 sm:gap-4 mb-8">
          {[
            { num: 1, label: 'Destinations' },
            { num: 2, label: 'Stay & Style' },
            { num: 3, label: 'Review & Request' }
          ].map((s) => (
            <button
              key={s.num}
              onClick={() => setStep(s.num)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                step === s.num
                  ? 'bg-amber-400 text-slate-950 shadow-lg'
                  : step > s.num
                  ? 'bg-white/10 text-stone-200 border border-white/20'
                  : 'bg-white/5 text-stone-400'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-black/20 flex items-center justify-center text-[10px] font-bold">
                {step > s.num ? '✓' : s.num}
              </span>
              <span className="hidden sm:inline">{s.label}</span>
            </button>
          ))}
        </div>

        {/* Container */}
        <div className="rounded-3xl bg-[#111C2B] border border-white/15 p-6 sm:p-10 shadow-2xl">
          
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-white">
                    Step 1: Choose Your Preferred Destinations
                  </h3>
                  <p className="text-xs text-stone-400 mt-0.5">
                    Select one or combine multiple gems across Karnataka & Goa
                  </p>
                </div>
                <span className="text-xs text-amber-300 font-semibold bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
                  {selectedDestinations.length} Selected
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {destinationsList.map((d) => {
                  const isSelected = selectedDestinations.includes(d.name);
                  return (
                    <button
                      type="button"
                      key={d.name}
                      onClick={() => handleToggleDestination(d.name)}
                      className={`p-4 rounded-2xl text-left border transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'border-amber-400 bg-amber-400/10 shadow-md shadow-amber-400/10'
                          : 'border-white/10 bg-white/5 hover:bg-white/[0.08] hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-2">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-amber-400/90">
                          {d.state}
                        </span>
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                          isSelected ? 'bg-amber-400 text-slate-950 font-bold' : 'border border-white/30 text-transparent'
                        }`}>
                          ✓
                        </div>
                      </div>

                      <h4 className="font-serif text-lg font-bold text-white">{d.name}</h4>
                      <p className="text-[11px] text-stone-400 mt-1 line-clamp-1">{d.type}</p>
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end pt-4">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-bold text-xs flex items-center gap-2 hover:brightness-110 shadow-lg"
                >
                  <span>Continue to Stay Preferences</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h3 className="text-lg sm:text-xl font-serif font-bold text-white">
                  Step 2: Choose Your Stay Style & Pace
                </h3>
                <p className="text-xs text-stone-400 mt-0.5">
                  We hand-verify every partner property to guarantee pristine hygiene & heritage charm
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {stayStyles.map((style) => {
                  const isSelected = selectedStyle === style.title;
                  return (
                    <button
                      type="button"
                      key={style.title}
                      onClick={() => setSelectedStyle(style.title)}
                      className={`p-4 rounded-2xl text-left border transition-all ${
                        isSelected
                          ? 'border-amber-400 bg-amber-400/10'
                          : 'border-white/10 bg-white/5 hover:bg-white/[0.08]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold text-sm text-white">{style.title}</h4>
                        {isSelected && <Check className="w-4 h-4 text-amber-400" />}
                      </div>
                      <p className="text-xs text-stone-400">{style.desc}</p>
                    </button>
                  );
                })}
              </div>

              {/* Trip Pace and Duration Selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-2">
                    Ideal Duration
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['4 - 5 Days', '6 - 8 Days', '9 - 12 Days'].map((dur) => (
                      <button
                        type="button"
                        key={dur}
                        onClick={() => setSelectedDuration(dur)}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold border text-center transition-all ${
                          selectedDuration === dur
                            ? 'border-amber-400 bg-amber-400 text-slate-950 font-bold'
                            : 'border-white/10 bg-white/5 text-stone-300 hover:bg-white/10'
                        }`}
                      >
                        {dur}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-2">
                    Travel Pace
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Balanced Leisure', 'Action Packed'].map((pace) => (
                      <button
                        type="button"
                        key={pace}
                        onClick={() => setTravelPace(pace)}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold border text-center transition-all ${
                          travelPace === pace
                            ? 'border-amber-400 bg-amber-400 text-slate-950 font-bold'
                            : 'border-white/10 bg-white/5 text-stone-300 hover:bg-white/10'
                        }`}
                      >
                        {pace}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4">
                <button
                  onClick={() => setStep(1)}
                  className="px-5 py-2.5 rounded-full border border-white/20 text-xs font-semibold text-stone-300 hover:text-white"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-bold text-xs flex items-center gap-2 hover:brightness-110 shadow-lg"
                >
                  <span>Review & Get Custom Blueprint</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-fade-in">
              {!submitted ? (
                <form onSubmit={handleFinishCustomPlan} className="space-y-6">
                  <div>
                    <h3 className="text-lg sm:text-xl font-serif font-bold text-white">
                      Step 3: Review Blueprint & Receive Custom Proposal
                    </h3>
                    <p className="text-xs text-stone-400 mt-0.5">
                      Your personalized trip draft generated by Karooaa
                    </p>
                  </div>

                  {/* Blueprint Summary Card */}
                  <div className="p-5 rounded-2xl bg-white/5 border border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="text-stone-400 block uppercase tracking-wider text-[10px]">
                        Destinations Circuit
                      </span>
                      <span className="font-bold text-amber-300 text-sm mt-0.5 block">
                        {selectedDestinations.join(' → ')}
                      </span>
                    </div>
                    <div>
                      <span className="text-stone-400 block uppercase tracking-wider text-[10px]">
                        Accommodation Tier
                      </span>
                      <span className="font-bold text-white text-sm mt-0.5 block">
                        {selectedStyle}
                      </span>
                    </div>
                    <div>
                      <span className="text-stone-400 block uppercase tracking-wider text-[10px]">
                        Duration & Pace
                      </span>
                      <span className="font-bold text-white text-sm mt-0.5 block">
                        {selectedDuration} ({travelPace})
                      </span>
                    </div>
                  </div>

                  {/* Input details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rohini Sen"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                        WhatsApp / Contact Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                      Any Special Wishes or Flight Origin City
                    </label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Flying from Chandigarh, need private chauffeur, vegetarian dining preferences, anniversary cake."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  {submitError && (
                    <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs text-center">
                      {submitError}
                    </div>
                  )}

                  <div className="flex justify-between items-center pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-5 py-2.5 rounded-full border border-white/20 text-xs font-semibold text-stone-300 hover:text-white"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-bold text-xs sm:text-sm hover:brightness-110 shadow-xl shadow-amber-500/20 active:scale-95 transition-all flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <Sparkles className="w-4 h-4 text-slate-950" />
                      <span>{isSubmitting ? 'Sending...' : 'Send My Tailored Blueprint'}</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-400 mx-auto flex items-center justify-center font-bold text-2xl">
                    ✓
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-white">
                    Blueprint Received! Thank you, {name}!
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-300 max-w-lg mx-auto">
                    Our Himachal-based travel designer is currently assembling your custom quotation with private villas, routes, and day-by-day experiences for <span className="text-amber-300 font-semibold">{selectedDestinations.join(', ')}</span>.
                  </p>
                  <div className="pt-2">
                    <a
                      href={`https://wa.me/919816000000?text=Hello%20Karooaa%2C%20I%20just%20submitted%20a%20custom%20trip%20blueprint%20for%20${encodeURIComponent(selectedDestinations.join(' and '))}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs transition-colors"
                    >
                      <PhoneCall className="w-4 h-4" />
                      <span>Fast-track on WhatsApp with Concierge</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
