import React, { useState, FormEvent } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BookingForm from './components/BookingForm';
import BookingReceiptComponent from './components/BookingReceiptComponent';
import FleetShowcase from './components/FleetShowcase';
import ServiceFeatures from './components/ServiceFeatures';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import { BookingReceipt } from './types';
import { Phone, Mail, Clock, ShieldCheck, X, Check, ArrowRight } from 'lucide-react';

export default function App() {
  // Navigation scrolling handle
  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // State
  const [activeReceipt, setActiveReceipt] = useState<BookingReceipt | null>(null);
  
  // Quick preselected vehicle when scrolling from fleet spec selector
  const [selectedVehicleKey, setSelectedVehicleKey] = useState<string>('mercedes-s-class');

  // Interactive Quick Support Drawer
  const [supportDrawerOpen, setSupportDrawerOpen] = useState(false);
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackSubmitted, setCallbackSubmitted] = useState(false);

  // Key selector scroll actions
  const handleSelectVehicleFromShowcase = (vehicleId: string) => {
    setSelectedVehicleKey(vehicleId);
    handleScrollToSection('booking-section');
    // For convenience: if receipt was previously shown, reset it to configure the newly selected carriage
    if (activeReceipt) {
      setActiveReceipt(null);
    }
  };

  const handleBookingCompleted = (receipt: BookingReceipt) => {
    setActiveReceipt(receipt);
    handleScrollToSection('booking-section');
  };

  const handleResetBooking = () => {
    setActiveReceipt(null);
    handleScrollToSection('booking-section');
  };

  const handleTriggerCallbackRequest = (e: FormEvent) => {
    e.preventDefault();
    if (!callbackPhone.trim()) return;
    setCallbackSubmitted(true);
    setTimeout(() => {
      // Keep open shortly, then close with appreciation
      setTimeout(() => {
        setSupportDrawerOpen(false);
        setCallbackSubmitted(false);
        setCallbackPhone('');
      }, 3500);
    }, 1000);
  };

  return (
    <div className="bg-zinc-950 min-h-screen text-zinc-105 font-sans relative antialiased selection:bg-amber-500 selection:text-zinc-950">
      
      {/* 1. Header Navigation */}
      <Header
        onScrollTo={handleScrollToSection}
        onOpenQuickSupport={() => setSupportDrawerOpen(true)}
      />

      {/* 2. Hero Section (Featuring our generated S-class picture) */}
      <Hero
        onScrollToBooking={() => handleScrollToSection('booking-section')}
        onScrollToFleet={() => handleScrollToSection('fleet-section')}
      />

      {/* 3. Fleet Showcase Specs */}
      <FleetShowcase onSelectVehicle={handleSelectVehicleFromShowcase} />

      {/* 4. Secure Booking Core Section */}
      <section id="booking-section" className="py-24 bg-zinc-900 border-t border-zinc-950 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(197,168,128,0.06),transparent_50%)] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section heading */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-amber-500 font-mono text-[10px] uppercase tracking-[0.3em] font-semibold block mb-2">
              RESERVE YOUR CARRIAGE
            </span>
            <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
              Tokyo Dispatch Console
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed mt-4">
              Coordinate an impeccable journey. Toggle travel criteria below, select options, and review of our G7 white-glove fare quotes instantly.
            </p>
          </div>

          {/* Form / Receipt View Toggle */}
          {activeReceipt ? (
            <BookingReceiptComponent
              receipt={activeReceipt}
              onReset={handleResetBooking}
            />
          ) : (
            <div className="max-w-4xl mx-auto">
              {/* Optional state indicator if fleet card selected a vehicle */}
              {selectedVehicleKey && (
                <div className="bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs px-4 py-2.5 rounded-sm mb-6 text-left flex items-center justify-between">
                  <span>
                    👉 Carriage class updated to <strong>{selectedVehicleKey === 'mercedes-s-class' ? 'Mercedes S-Class' : selectedVehicleKey === 'toyota-alphard' ? 'Toyota Alphard' : 'Toyota Century'}</strong> based on your fleet selection.
                  </span>
                  <button 
                    onClick={() => setSelectedVehicleKey('mercedes-s-class')}
                    className="text-[10px] uppercase underline text-zinc-400 hover:text-white"
                  >
                    Reset
                  </button>
                </div>
              )}
              
              <BookingForm initialVehicleId={selectedVehicleKey} onBookingSuccess={handleBookingCompleted} />
            </div>
          )}

        </div>
      </section>

      {/* 5. Gold Ribbon Protocol Highlights */}
      <ServiceFeatures />

      {/* 6. Testimonials Reviews */}
      <Testimonials />

      {/* 7. Footer Block */}
      <Footer onScrollTo={handleScrollToSection} />

      {/* 8. Interactive Quick Call Support Drawer (Slide-out Overlay) */}
      {supportDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          {/* Backdrop with elegant blur */}
          <div 
            onClick={() => setSupportDrawerOpen(false)}
            className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm transition-opacity duration-300"
          ></div>

          {/* Right Hand Drawer body */}
          <div className="relative w-full max-w-md bg-zinc-900 border-l border-zinc-800 p-8 flex flex-col justify-between shadow-2xl h-full z-10 animate-slide-in">
            <div>
              {/* Header */}
              <div className="flex justify-between items-start border-b border-zinc-850 pb-5 mb-8">
                <div>
                  <div className="flex items-center space-x-1">
                    <span className="text-white text-base font-mono tracking-widest font-semibold uppercase">SUPPORT CONCIERGE</span>
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                  </div>
                  <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-sans mt-0.5">TOKYO EXECUTIVE OPERATIONS</span>
                </div>
                <button 
                  onClick={() => setSupportDrawerOpen(false)}
                  className="text-zinc-400 hover:text-amber-400 p-1.5 hover:bg-zinc-850 rounded transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Direct Escort Numbers */}
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block mb-2">URGENT DISPATCH LINES</span>
                  <div className="space-y-3">
                    <div className="p-4 bg-zinc-950 border border-zinc-850 rounded-sm">
                      <p className="text-[10px] text-zinc-400 font-mono">TOKYO AREA (DIRECT ESCORT):</p>
                      <a href="tel:+81312345678" className="text-lg font-mono text-amber-500 font-medium hover:underline block mt-1">+81 (0) 3-ZENGORIDE</a>
                    </div>
                    <div className="p-4 bg-zinc-950 border border-zinc-850 rounded-sm">
                      <p className="text-[10px] text-zinc-400 font-mono">GLOBAL WHATSAPP VIP CHAT:</p>
                      <span className="text-base font-mono text-white font-medium block mt-1">+81 80-VIP-ZENGO</span>
                    </div>
                  </div>
                </div>

                {/* Secure Callback Request form */}
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block mb-2">REQUEST AN IMMEDIATE CALLBACK</span>
                  <div className="bg-zinc-950 border border-zinc-850 p-4 rounded-sm text-left">
                    {callbackSubmitted ? (
                      <div className="py-4 text-center space-y-2">
                        <div className="inline-flex items-center justify-center w-10 h-10 bg-emerald-500/10 rounded-full border border-emerald-500/25 mb-1">
                          <Check className="w-5 h-5 text-emerald-400" />
                        </div>
                        <h5 className="text-white text-xs font-semibold">Callback Queue Assigned</h5>
                        <p className="text-[11px] text-zinc-400 font-light leading-relaxed">
                          Your contact line has been designated "High-Priority". One of our senior dispatch officers will dial you within 120 seconds.
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleTriggerCallbackRequest} className="space-y-3">
                        <p className="text-[11px] text-zinc-400 font-light leading-relaxed">
                          Input your phone number (including country code). A corporate supervisor will reach your terminal within 2 minutes.
                        </p>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. +1 (555) 912-3839"
                          value={callbackPhone}
                          onChange={(e) => setCallbackPhone(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-850 rounded px-3 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors"
                        />
                        <button
                          type="submit"
                          className="w-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold py-2.5 text-[11px] uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
                        >
                          Request Call Now
                        </button>
                      </form>
                    )}
                  </div>
                </div>

                <div className="bg-amber-500/5 p-4 border border-amber-500/15 rounded text-[11px] text-zinc-400 font-light leading-relaxed flex items-start space-x-3">
                  <Clock className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  <span>
                    Our Chiyoda operations desk operates natively in English, Japanese, and Mandarin. Fully active 24/7/365, including New Year holidays.
                  </span>
                </div>
              </div>
            </div>

            {/* Footer inside drawer */}
            <div className="text-[10px] text-zinc-500 border-t border-zinc-850 pt-5 text-center flex items-center justify-center space-x-1">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Accredited Sovereign Transport Operator</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
