import React, { useState } from 'react';
import { X, Calendar, Users, CheckCircle, Sparkles, Phone, Mail, User, ShieldCheck, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { supabase } from '../lib/supabase';

export default function BookingModal({ tour, onClose }) {
  const [step, setStep] = useState('form'); // 'form' or 'confirmed'
  const [travelDate, setTravelDate] = useState('2026-12-15');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  
  // Add-ons
  const [addOns, setAddOns] = useState({
    airportTransfer: true,
    candlelightDinner: false,
    yachtCharter: false,
    insurance: true
  });

  // Contact info
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [originCity, setOriginCity] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  // Generated Booking / Inquiry ID
  const [inquiryId, setInquiryId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  if (!tour) return null;

  // Pricing calculations
  const pricePerAdult = tour.price;
  const pricePerChild = Math.round(tour.price * 0.5);

  const transferCost = addOns.airportTransfer ? 2500 : 0;
  const dinnerCost = addOns.candlelightDinner ? 3500 : 0;
  const yachtCost = addOns.yachtCharter ? 4800 : 0;
  const insuranceCost = addOns.insurance ? 999 : 0;

  const totalPackageBase = (adults * pricePerAdult) + (children * pricePerChild);
  const totalAddOns = transferCost + dinnerCost + yachtCost + insuranceCost;
  const grandTotal = totalPackageBase + totalAddOns;

  const handleToggleAddon = (key) => {
    setAddOns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmitBooking = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    const newId = `KAR-${Math.floor(1000 + Math.random() * 9000)}`;

    const { error } = await supabase.from('tour_inquiries').insert([
      {
        inquiry_ref: newId,
        tour_id: tour.id,
        tour_title: tour.title,
        travel_date: travelDate,
        adults,
        children,
        add_ons: addOns,
        estimated_total: grandTotal,
        guest_name: guestName.trim(),
        guest_phone: guestPhone.trim(),
        guest_email: guestEmail.trim(),
        origin_city: originCity.trim() || null,
        special_requests: specialRequests.trim() || null,
      },
    ]);

    setIsSubmitting(false);

    if (error) {
      console.error('Error saving tour inquiry:', error);
      setSubmitError('Unable to submit your inquiry right now. Please try again or reach us on WhatsApp.');
      return;
    }

    setInquiryId(newId);
    setStep('confirmed');

    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.log('Confetti triggered', err);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl bg-[#0f1927] border border-white/20 rounded-3xl shadow-2xl overflow-hidden my-6"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'form' ? (
          <form onSubmit={handleSubmitBooking} className="p-6 sm:p-8 space-y-6">
            {/* Header */}
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-semibold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Tour Inquiry & Booking Request</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Inquire: {tour.title}
              </h2>
              <p className="text-xs text-stone-300 mt-1">
                {tour.duration} • Route: {tour.route}
              </p>
            </div>

            {/* Travel Date & Guests */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                  Preferred Date
                </label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                  Adults (12+ yrs)
                </label>
                <div className="flex items-center bg-white/5 border border-white/15 rounded-xl px-3 py-2 justify-between">
                  <button
                    type="button"
                    onClick={() => setAdults(Math.max(1, adults - 1))}
                    className="w-6 h-6 rounded bg-white/10 text-white hover:bg-white/20 flex items-center justify-center font-bold"
                  >
                    -
                  </button>
                  <span className="text-sm font-bold text-white">{adults}</span>
                  <button
                    type="button"
                    onClick={() => setAdults(adults + 1)}
                    className="w-6 h-6 rounded bg-white/10 text-white hover:bg-white/20 flex items-center justify-center font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                  Children (5-11 yrs)
                </label>
                <div className="flex items-center bg-white/5 border border-white/15 rounded-xl px-3 py-2 justify-between">
                  <button
                    type="button"
                    onClick={() => setChildren(Math.max(0, children - 1))}
                    className="w-6 h-6 rounded bg-white/10 text-white hover:bg-white/20 flex items-center justify-center font-bold"
                  >
                    -
                  </button>
                  <span className="text-sm font-bold text-white">{children}</span>
                  <button
                    type="button"
                    onClick={() => setChildren(children + 1)}
                    className="w-6 h-6 rounded bg-white/10 text-white hover:bg-white/20 flex items-center justify-center font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Curated Add-ons */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-2">
                Enhance Your Journey (Optional Add-ons)
              </label>
              <div className="space-y-2">
                <label className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400/40 cursor-pointer transition-colors">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={addOns.airportTransfer}
                      onChange={() => handleToggleAddon('airportTransfer')}
                      className="w-4 h-4 text-amber-400 rounded accent-amber-500"
                    />
                    <div>
                      <span className="text-xs font-semibold text-white block">VIP Airport Pickup & Drop</span>
                      <span className="text-[11px] text-stone-400">Sanitized sedan/SUV from BLR, GOI, GOX or IXE</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-amber-300">+₹2,500</span>
                </label>

                <label className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400/40 cursor-pointer transition-colors">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={addOns.candlelightDinner}
                      onChange={() => handleToggleAddon('candlelightDinner')}
                      className="w-4 h-4 text-amber-400 rounded accent-amber-500"
                    />
                    <div>
                      <span className="text-xs font-semibold text-white block">Candlelight Beach/Plantation Gazebo Dinner</span>
                      <span className="text-[11px] text-stone-400">4-course customized menu with wine/mocktail</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-amber-300">+₹3,500</span>
                </label>

                <label className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400/40 cursor-pointer transition-colors">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={addOns.yachtCharter}
                      onChange={() => handleToggleAddon('yachtCharter')}
                      className="w-4 h-4 text-amber-400 rounded accent-amber-500"
                    />
                    <div>
                      <span className="text-xs font-semibold text-white block">Private Sunset Boat / Catamaran Charter</span>
                      <span className="text-[11px] text-stone-400">Exclusive 90-minute coastal cruise</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-amber-300">+₹4,800</span>
                </label>

                <label className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400/40 cursor-pointer transition-colors">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={addOns.insurance}
                      onChange={() => handleToggleAddon('insurance')}
                      className="w-4 h-4 text-amber-400 rounded accent-amber-500"
                    />
                    <div>
                      <span className="text-xs font-semibold text-white block">Comprehensive Travel & Medical Insurance</span>
                      <span className="text-[11px] text-stone-400">Up to ₹5 Lakh emergency coverage per traveler</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-amber-300">+₹999</span>
                </label>
              </div>
            </div>

            {/* Guest Details */}
            <div className="space-y-3">
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300">
                Primary Traveler Information
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-stone-400 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="relative">
                  <input
                    type="tel"
                    required
                    placeholder="Phone / WhatsApp (+91) *"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-stone-400 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-stone-400 focus:outline-none focus:border-amber-400"
                />

                <input
                  type="text"
                  placeholder="Origin City (e.g. Delhi, Shimla, Chandigarh)"
                  value={originCity}
                  onChange={(e) => setOriginCity(e.target.value)}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-stone-400 focus:outline-none focus:border-amber-400"
                />
              </div>

              <textarea
                rows={2}
                placeholder="Special requests or preferences (e.g., Honeymoon bed setup, Jain food, senior-friendly ground floor rooms)"
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2 text-xs text-white placeholder-stone-400 focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Live Pricing Summary (Without token amount) */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <div className="flex justify-between text-xs text-stone-300">
                <span>{adults} Adult(s) × ₹{pricePerAdult.toLocaleString('en-IN')}</span>
                <span>₹{(adults * pricePerAdult).toLocaleString('en-IN')}</span>
              </div>
              {children > 0 && (
                <div className="flex justify-between text-xs text-stone-300">
                  <span>{children} Child(ren) × ₹{pricePerChild.toLocaleString('en-IN')}</span>
                  <span>₹{(children * pricePerChild).toLocaleString('en-IN')}</span>
                </div>
              )}
              {totalAddOns > 0 && (
                <div className="flex justify-between text-xs text-stone-300">
                  <span>Selected Add-ons</span>
                  <span>+₹{totalAddOns.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="border-t border-white/10 pt-2 flex justify-between items-baseline">
                <span className="font-bold text-white text-sm">Estimated Total Amount</span>
                <span className="font-bold text-amber-300 text-lg sm:text-xl">
                  ₹{grandTotal.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {submitError && (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs text-center">
                {submitError}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-bold text-sm hover:brightness-110 shadow-xl shadow-amber-500/25 active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4 text-slate-950" />
              <span>{isSubmitting ? 'Sending Inquiry...' : 'Send Inquiry'}</span>
            </button>

            <p className="text-[11px] text-stone-400 text-center">
              🔒 100% Transparent pricing with zero hidden fees. Our Himachal concierge will connect with you within 2 hours.
            </p>
          </form>
        ) : (
          /* Confirmation Screen */
          <div className="p-8 sm:p-10 text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-400 mx-auto flex items-center justify-center text-emerald-400 animate-bounce">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs uppercase tracking-widest text-emerald-400 font-bold">
                Inquiry Sent Successfully!
              </span>
              <h2 className="font-serif text-3xl font-bold text-white mt-1">
                Thank you, {guestName || 'Traveler'}!
              </h2>
              <p className="text-xs sm:text-sm text-stone-300 mt-2 max-w-md mx-auto">
                Your custom travel inquiry has been received. Our Himachal-based travel designer is reviewing your dates and vehicle preferences to prepare your bespoke itinerary dossier.
              </p>
            </div>

            {/* Voucher Card */}
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 text-left max-w-md mx-auto space-y-2.5 text-xs">
              <div className="flex justify-between pb-2 border-b border-white/10">
                <span className="text-stone-400">Inquiry Reference:</span>
                <span className="font-mono font-bold text-amber-300">{inquiryId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Tour:</span>
                <span className="font-semibold text-white">{tour.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Preferred Date:</span>
                <span className="text-stone-200">{travelDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Party Size:</span>
                <span className="text-stone-200">{adults} Adults {children > 0 ? `, ${children} Children` : ''}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-white/10">
                <span className="text-stone-400 font-bold">Estimated Investment:</span>
                <span className="font-bold text-amber-300">₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href={`https://wa.me/919816000000?text=Hi%20Karooaa%20Concierge%2C%20I%20have%20sent%20an%20inquiry%20reference%20${inquiryId}%20for%20${encodeURIComponent(tour.title)}.`}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Connect with Concierge on WhatsApp</span>
              </a>

              <button
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-3 rounded-full border border-white/20 hover:bg-white/10 text-xs font-semibold text-white transition-colors"
              >
                Close & Explore More
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
