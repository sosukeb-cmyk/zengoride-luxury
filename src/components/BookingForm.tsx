import React, { useState, FormEvent, useEffect } from 'react';
import { 
  Plane, Clock, Navigation, Check, User, Mail, Phone, 
  Sparkles, Calendar, HelpCircle, ArrowRight, ShieldCheck, 
  DollarSign, FileSpreadsheet, Gift 
} from 'lucide-react';
import { ServiceType, BookingState, BookingReceipt } from '../types';
import { TOKYO_FLEET, TOKYO_ROUTE_PRESETS, SERVICE_ADDONS } from '../data';

interface BookingFormProps {
  initialVehicleId?: string;
  onBookingSuccess: (receipt: BookingReceipt) => void;
}

export default function BookingForm({ initialVehicleId, onBookingSuccess }: BookingFormProps) {
  // Available vehicles
  const vehicles = TOKYO_FLEET;
  
  // State for raw form input values
  const [serviceType, setServiceType] = useState<ServiceType>('airport');
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(vehicles[0].id);

  useEffect(() => {
    if (initialVehicleId) {
      setSelectedVehicleId(initialVehicleId);
    }
  }, [initialVehicleId]);
  const [pickupDate, setPickupDate] = useState<string>('2026-06-01');
  const [pickupTime, setPickupTime] = useState<string>('14:00');
  const [durationHours, setDurationHours] = useState<number>(4);
  const [routePresetId, setRoutePresetId] = useState<string>(TOKYO_ROUTE_PRESETS[0].id);
  
  const [customPickup, setCustomPickup] = useState<string>('');
  const [customDropoff, setCustomDropoff] = useState<string>('');
  
  const [passengerName, setPassengerName] = useState<string>('');
  const [passengerEmail, setPassengerEmail] = useState<string>('');
  const [passengerPhone, setPassengerPhone] = useState<string>('');
  const [flightNumber, setFlightNumber] = useState<string>('');
  const [specialRequests, setSpecialRequests] = useState<string>('');

  // Experience addon states
  const [addChampagne, setAddChampagne] = useState(false);
  const [addEnglishChauffeur, setAddEnglishChauffeur] = useState(true); // Standard preset
  const [addMeetAndGreet, setAddMeetAndGreet] = useState(false);

  // active vehicle info
  const selectedVehicle = vehicles.find(v => v.id === selectedVehicleId) || vehicles[0];
  
  // active route info
  const activeRoute = TOKYO_ROUTE_PRESETS.find(r => r.id === routePresetId) || TOKYO_ROUTE_PRESETS[0];

  // Helper calculation logic
  const calculateCosts = () => {
    let baseFare = 0;

    if (serviceType === 'airport') {
      // Haneda transfer rate vs Narita transfer rate
      if (activeRoute.type.includes('hnd')) {
        baseFare = selectedVehicle.baseRateAirportHND;
      } else {
        baseFare = selectedVehicle.baseRateAirportNRT;
      }
    } else if (serviceType === 'hourly') {
      // Rate * hours (minimum 3 hours rule for luxury service)
      const hoursToCharge = Math.max(3, durationHours);
      baseFare = selectedVehicle.baseRateHourly * hoursToCharge;
    } else {
      // Point-to-Point custom: base rate per km
      const distance = activeRoute.distanceKm;
      baseFare = selectedVehicle.baseRateKm * distance;
      // Guarantee a minimum trip fee of 12,000 JPY
      baseFare = Math.max(12000, baseFare);
    }

    let addonsFare = 0;
    if (addChampagne) addonsFare += SERVICE_ADDONS.champagne.price;
    if (addEnglishChauffeur) addonsFare += SERVICE_ADDONS.englishChauffeur.price;
    if (addMeetAndGreet && serviceType === 'airport') addonsFare += SERVICE_ADDONS.meetAndGreet.price;

    const subtotal = baseFare + addonsFare;
    const tax = Math.round(subtotal * 0.10); // 10% Japanese consumption tax
    const totalCostJPY = subtotal + tax;

    // Exchange rate conversion: 1 USD = 150 JPY for international review
    const totalCostUSD = Math.round(totalCostJPY / 150);

    return {
      baseFare,
      addonsFare,
      tax,
      totalCostJPY,
      totalCostUSD,
    };
  };

  const costBreakdown = calculateCosts();

  // Validate and submit
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!passengerName.trim()) {
      setErrorMsg('Please specify passenger primary name.');
      return;
    }
    if (!passengerEmail.trim() || !passengerEmail.includes('@')) {
      setErrorMsg('Please provide a valid corporate email.');
      return;
    }
    if (!passengerPhone.trim()) {
      setErrorMsg('Primary contact phone number is required.');
      return;
    }

    setIsSubmitting(true);

    // Simulate luxury API booking response
    setTimeout(() => {
      const generatedId = `ZGR-${Math.floor(100000 + Math.random() * 900000)}`;
      const receipt: BookingReceipt = {
        id: generatedId,
        serviceType,
        selectedVehicleId,
        pickupDate,
        pickupTime,
        durationHours,
        routePresetId,
        customPickup: serviceType === 'point-to-point' && customPickup ? customPickup : activeRoute.from,
        customDropoff: serviceType === 'point-to-point' && customDropoff ? customDropoff : activeRoute.to,
        passengerName,
        passengerEmail,
        passengerPhone,
        flightNumber,
        specialRequests,
        addChampagne,
        addEnglishChauffeur,
        addMeetAndGreet,
        vehicle: selectedVehicle,
        totalCostJPY: costBreakdown.totalCostJPY,
        baseFareJPY: costBreakdown.baseFare,
        addonsFareJPY: costBreakdown.addonsFare,
        taxJPY: costBreakdown.tax,
        bookingTime: new Date().toLocaleString('en-US', { timeZone: 'Asia/Tokyo' }),
      };

      setIsSubmitting(false);
      onBookingSuccess(receipt);
    }, 1200);
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5 sm:p-8 relative overflow-hidden shadow-2xl">
      {/* Decorative design trim */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600"></div>

      <div className="text-left mb-8">
        <h3 className="text-xl sm:text-2xl font-light text-white tracking-tight">
          Secure Reservation Desk
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          Complete the digital brief below to compute instant luxury dispatch pricing.
        </p>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-3 gap-2 p-1.5 bg-zinc-950 rounded-md mb-8">
        <button
          type="button"
          onClick={() => {
            setServiceType('airport');
            // Reset conflict states if any
          }}
          className={`flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-2 py-2.5 rounded text-[10px] sm:text-xs uppercase tracking-widest font-medium transition-all cursor-pointer ${
            serviceType === 'airport'
              ? 'bg-amber-500 text-zinc-950 font-semibold shadow-md'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Plane className="w-3.5 h-3.5" />
          <span>Airport</span>
        </button>

        <button
          type="button"
          onClick={() => setServiceType('hourly')}
          className={`flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-2 py-2.5 rounded text-[10px] sm:text-xs uppercase tracking-widest font-medium transition-all cursor-pointer ${
            serviceType === 'hourly'
              ? 'bg-amber-500 text-zinc-950 font-semibold shadow-md'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Hourly Hire</span>
        </button>

        <button
          type="button"
          onClick={() => setServiceType('point-to-point')}
          className={`flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-2 py-2.5 rounded text-[10px] sm:text-xs uppercase tracking-widest font-medium transition-all cursor-pointer ${
            serviceType === 'point-to-point'
              ? 'bg-amber-500 text-zinc-950 font-semibold shadow-md'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>City Transfer</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 text-left">
        
        {/* Section 1: Route & Time Details */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-amber-500 font-mono border-b border-zinc-800 pb-2">
            <span className="bg-amber-500/10 text-amber-400 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold">1</span>
            <span>Journey Coordination</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Condition 1: Airport presets */}
            {serviceType === 'airport' && (
              <div className="col-span-1 md:col-span-2 space-y-4">
                <div className="relative h-44 w-full overflow-hidden rounded border border-zinc-800 bg-zinc-950">
                  <img
                    src="/src/assets/images/tokyo_airport_1779426624337.png"
                    alt="Tokyo International Airport Terminal Gateway at Sunset"
                    className="w-full h-full object-cover opacity-85 hover:scale-[1.02] transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent"></div>
                  <div className="absolute bottom-3 left-4 text-left">
                    <span className="text-[9px] uppercase font-mono tracking-widest text-amber-400 bg-amber-500/15 px-2.5 py-1 rounded">
                      Gateway Escort Active
                    </span>
                    <h4 className="text-white text-xs font-semibold mt-1.5 tracking-wide">
                      Coordinated Tokyo International Air Tower Flight Tracking
                    </h4>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-2 font-medium">
                    SELECT AIRPORT PRESET & AREA
                  </label>
                  <select
                    value={routePresetId}
                    onChange={(e) => setRoutePresetId(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-3 text-xs text-white focus:outline-none focus:border-amber-500 transition-colors"
                  >
                    {TOKYO_ROUTE_PRESETS.filter(r => r.type === 'airport-hnd' || r.type === 'airport-nrt').map((route) => (
                      <option key={route.id} value={route.id}>
                        {route.from} ➔ {route.to} (~{route.durationMin} mins)
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Condition 2: Hourly service specification */}
            {serviceType === 'hourly' && (
              <div className="col-span-1 md:col-span-2">
                <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-2 font-medium">
                  HOURLY DURATION (MINIMUM 3 HOURS FOR PROTOCOL DISPATCH)
                </label>
                <div className="flex items-center space-x-4">
                  <input
                    type="range"
                    min="3"
                    max="12"
                    value={durationHours}
                    onChange={(e) => setDurationHours(parseInt(e.target.value))}
                    className="flex-1 accent-amber-500 cursor-pointer"
                  />
                  <span className="bg-zinc-950 border border-zinc-800 px-4 py-2 text-sm font-mono text-white rounded font-medium">
                    {durationHours} Hours
                  </span>
                </div>
              </div>
            )}

            {/* Condition 3: City Point to Point */}
            {serviceType === 'point-to-point' && (
              <div className="col-span-1 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-2 font-medium">
                    PICKUP LOCATION / HOTEL (TOKYO)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Aman Tokyo Hotel lobby"
                    value={customPickup}
                    onChange={(e) => setCustomPickup(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-3.5 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-2 font-medium">
                    DROPOFF DESTINATION (TOKYO)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Tokyo Station South Plaza"
                    value={customDropoff}
                    onChange={(e) => setCustomDropoff(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-3.5 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
                
                <div className="col-span-1 md:col-span-2 bg-amber-500/5 border border-amber-500/10 p-3 rounded">
                  <span className="text-[10px] uppercase text-amber-500/80 tracking-wide font-mono block mb-1">Standard Core Presets Applied</span>
                  <p className="text-[11px] text-zinc-400 font-light leading-relaxed">
                    Custom point-to-point uses an estimated rate of ¥{selectedVehicle.baseRateKm}/km calculated post-arrival. Select from standard luxury zones below for an instantly guaranteed fare quote.
                  </p>
                  <select
                    value={routePresetId}
                    onChange={(e) => setRoutePresetId(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800/80 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500 transition-colors mt-2"
                  >
                    {TOKYO_ROUTE_PRESETS.map((route) => (
                      <option key={route.id} value={route.id}>
                        {route.from.split('(')[0]} ➔ {route.to.split('(')[0]} (Approx. {route.distanceKm} km)
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Travel Date */}
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-2 font-medium">
                PICKUP DATE
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-3 text-xs text-white focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>
            </div>

            {/* Travel Time */}
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-2 font-medium">
                PICKUP TIME
              </label>
              <input
                type="time"
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-3 text-xs text-white focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

          </div>
        </div>

        {/* Section 2: Vehicle Selector */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-amber-500 font-mono border-b border-zinc-800 pb-2">
            <span className="bg-amber-500/10 text-amber-400 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold">2</span>
            <span>Select Fleet Carriage</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {vehicles.map((v) => {
              const isActive = selectedVehicleId === v.id;
              return (
                <div
                  key={v.id}
                  onClick={() => setSelectedVehicleId(v.id)}
                  className={`bg-zinc-950 p-4 border rounded cursor-pointer text-left transition-all duration-300 relative ${
                    isActive
                      ? 'border-amber-500 shadow-lg shadow-amber-500/5 bg-gradient-to-t from-amber-500/5 to-transparent'
                      : 'border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/60'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-mono tracking-widest uppercase bg-zinc-850 text-zinc-400 px-2 py-0.5 rounded">
                      {v.category}
                    </span>
                    {isActive && (
                      <div className="bg-amber-500 text-zinc-950 p-0.5 rounded-full">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                    )}
                  </div>

                  <h4 className="text-white font-medium text-sm tracking-tight">{v.name}</h4>
                  <p className="text-[11px] text-zinc-500 mt-0.5">{v.model}</p>

                  <div className="mt-4 flex items-center space-x-3 text-[10px] text-zinc-400 font-mono">
                    <span>👥 Max: {v.capacity.passengers}</span>
                    <span>💼 Luggage: {v.capacity.luggage}</span>
                  </div>

                  <div className="mt-3 pt-3 border-t border-zinc-800/80 flex items-baseline justify-between">
                    <span className="text-[9px] text-zinc-500 uppercase font-mono">Base Bid</span>
                    <span className="text-amber-400 text-xs font-mono font-semibold">
                      ¥{serviceType === 'airport' 
                        ? (activeRoute.type.includes('hnd') ? v.baseRateAirportHND : v.baseRateAirportNRT).toLocaleString()
                        : v.baseRateHourly.toLocaleString()
                      }
                      {serviceType === 'hourly' && <span className="text-[9px] text-zinc-500"> / hr</span>}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 3: Premium Addons */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-amber-500 font-mono border-b border-zinc-800 pb-2">
            <span className="bg-amber-500/10 text-amber-400 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold">3</span>
            <span>Tokyo Cabin Protocol Customization</span>
          </div>

          <div className="space-y-3">
            
            {/* Addon 1: English-speaking driver (defaulted TRUE for luxury private, customizable) */}
            <div 
              onClick={() => setAddEnglishChauffeur(!addEnglishChauffeur)}
              className={`flex items-start p-3 bg-zinc-950 border rounded-sm cursor-pointer transition-all ${
                addEnglishChauffeur 
                  ? 'border-amber-500/60 bg-gradient-to-r from-amber-500/5 to-transparent' 
                  : 'border-zinc-800 hover:border-zinc-750'
              }`}
            >
              <div className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center mr-3 transition-colors ${
                addEnglishChauffeur ? 'bg-amber-500 border-amber-500' : 'border-zinc-700 bg-zinc-900'
              }`}>
                {addEnglishChauffeur && <Check className="w-3 h-3 text-zinc-950 stroke-[3]" />}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-baseline mb-0.5">
                  <h5 className="text-xs font-medium text-white">{SERVICE_ADDONS.englishChauffeur.name}</h5>
                  <span className="text-[11px] font-mono text-amber-400">+¥{SERVICE_ADDONS.englishChauffeur.price.toLocaleString()}</span>
                </div>
                <p className="text-[10px] text-zinc-400 leading-relaxed font-light">{SERVICE_ADDONS.englishChauffeur.description}</p>
              </div>
            </div>

            {/* Addon 2: Laurent-Perrier Champagne */}
            <div 
              onClick={() => setAddChampagne(!addChampagne)}
              className={`flex items-start p-3 bg-zinc-950 border rounded-sm cursor-pointer transition-all ${
                addChampagne 
                  ? 'border-amber-500/60 bg-gradient-to-r from-amber-500/5 to-transparent' 
                  : 'border-zinc-800 hover:border-zinc-750'
              }`}
            >
              <div className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center mr-3 transition-colors ${
                addChampagne ? 'bg-amber-500 border-amber-500' : 'border-zinc-700 bg-zinc-900'
              }`}>
                {addChampagne && <Check className="w-3 h-3 text-zinc-950 stroke-[3]" />}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-baseline mb-0.5">
                  <h5 className="text-xs font-medium text-white flex items-center">
                    {SERVICE_ADDONS.champagne.name}
                    <Gift className="w-3 h-3 text-pink-400 ml-1.5" />
                  </h5>
                  <span className="text-[11px] font-mono text-amber-400">+¥{SERVICE_ADDONS.champagne.price.toLocaleString()}</span>
                </div>
                <p className="text-[10px] text-zinc-400 leading-relaxed font-light">{SERVICE_ADDONS.champagne.description}</p>
              </div>
            </div>

            {/* Addon 3: Meet & Greet inside terminal (Only active for airport types) */}
            <div 
              onClick={() => serviceType === 'airport' && setAddMeetAndGreet(!addMeetAndGreet)}
              className={`flex items-start p-3 bg-zinc-950 border rounded-sm transition-all ${
                serviceType !== 'airport' 
                  ? 'opacity-40 cursor-not-allowed'
                  : 'cursor-pointer'
              } ${
                addMeetAndGreet && serviceType === 'airport'
                  ? 'border-amber-500/60 bg-gradient-to-r from-amber-500/5 to-transparent' 
                  : 'border-zinc-800 hover:border-zinc-750'
              }`}
            >
              <div className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center mr-3 transition-colors ${
                addMeetAndGreet && serviceType === 'airport' ? 'bg-amber-500 border-amber-500' : 'border-zinc-700 bg-zinc-900'
              }`}>
                {addMeetAndGreet && serviceType === 'airport' && <Check className="w-3 h-3 text-zinc-950 stroke-[3]" />}
              </div>
              <div className="flex-1 text-left">
                <div className="flex justify-between items-baseline mb-0.5">
                  <h5 className="text-xs font-medium text-white">
                    {SERVICE_ADDONS.meetAndGreet.name}
                    {serviceType !== 'airport' && <span className="text-[9px] text-zinc-500 ml-1.5 uppercase tracking-wide font-mono">(Airport Only)</span>}
                  </h5>
                  <span className="text-[11px] font-mono text-amber-400">+¥{SERVICE_ADDONS.meetAndGreet.price.toLocaleString()}</span>
                </div>
                <p className="text-[10px] text-zinc-400 leading-relaxed font-light">{SERVICE_ADDONS.meetAndGreet.description}</p>
              </div>
            </div>

          </div>
        </div>

        {/* Section 4: Secure Contact Record */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-amber-500 font-mono border-b border-zinc-800 pb-2">
            <span className="bg-amber-500/10 text-amber-400 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold">4</span>
            <span>Passenger Manifest & Brief</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-2 font-medium flex items-center space-x-1">
                <User className="w-3.5 h-3.5 text-zinc-500" />
                <span>Passenger Full Name *</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Dr. Catherine Vance"
                value={passengerName}
                onChange={(e) => setPassengerName(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded px-3.5 py-3 text-xs text-white placeholder-zinc-650 focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-2 font-medium flex items-center space-x-1">
                <Mail className="w-3.5 h-3.5 text-zinc-500" />
                <span>Corporate Email *</span>
              </label>
              <input
                type="email"
                required
                placeholder="e.g. c.vance@blackmesa.com"
                value={passengerEmail}
                onChange={(e) => setPassengerEmail(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded px-3.5 py-3 text-xs text-white placeholder-zinc-650 focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-2 font-medium flex items-center space-x-1">
                <Phone className="w-3.5 h-3.5 text-zinc-500" />
                <span>Contact Phone Number *</span>
              </label>
              <input
                type="tel"
                required
                placeholder="e.g. +1 (555) 0192-384"
                value={passengerPhone}
                onChange={(e) => setPassengerPhone(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded px-3.5 py-3 text-xs text-white placeholder-zinc-650 focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            {/* Flight number - active for air types */}
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-2 font-medium flex items-center space-x-1">
                <Plane className="w-3.5 h-3.5 text-zinc-500" />
                <span>Flight Number (Optional)</span>
              </label>
              <input
                type="text"
                placeholder="e.g. NH844 or JL006"
                value={flightNumber}
                disabled={serviceType !== 'airport'}
                onChange={(e) => setFlightNumber(e.target.value)}
                className={`w-full bg-zinc-950 border border-zinc-800 rounded px-3.5 py-3 text-xs text-white placeholder-zinc-650 focus:outline-none focus:border-amber-500 transition-colors ${
                  serviceType !== 'airport' ? 'opacity-40 cursor-not-allowed' : ''
                }`}
              />
            </div>

            <div className="col-span-1 md:col-span-2">
              <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-2 font-medium">
                SPECIAL INSTRUCTIONS & COGNATE REQUISITIONS
              </label>
              <textarea
                rows={2}
                placeholder="Optional: Specify diplomatic parking, dietary restrictions, child carrier size, or gate coordination notes..."
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded px-3.5 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors resize-none"
              ></textarea>
            </div>

          </div>
        </div>

        {/* Real-time transparent fare breakdown & pricing calculator */}
        <div className="bg-zinc-950 border border-zinc-850 p-5 rounded">
          <div className="text-zinc-400 font-mono text-[9px] uppercase tracking-[0.2em] mb-3">
            GUARANTEED FARE COMPOSITION
          </div>

          <div className="space-y-2 border-b border-zinc-850 pb-3">
            <div className="flex justify-between text-xs font-light text-zinc-350">
              <span>Base rate ({selectedVehicle.name})</span>
              <span className="font-mono text-white">¥{costBreakdown.baseFare.toLocaleString()}</span>
            </div>
            
            {costBreakdown.addonsFare > 0 && (
              <div className="flex justify-between text-xs font-light text-zinc-350">
                <span>Tokyo cabin protocol upgrades</span>
                <span className="font-mono text-amber-400">+¥{costBreakdown.addonsFare.toLocaleString()}</span>
              </div>
            )}

            <div className="flex justify-between text-xs font-light text-zinc-355">
              <span>Japanese Consumption Tax (10%)</span>
              <span className="font-mono text-white">¥{costBreakdown.tax.toLocaleString()}</span>
            </div>
          </div>

          {/* TOTAL */}
          <div className="pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <div>
              <div className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 font-medium">
                VETTED CONTRACT TOTAL
              </div>
              <p className="text-[11px] text-zinc-400 font-light italic mt-0.5">
                * Zero hidden fees. Includes toll-gates and fuel dispatch.
              </p>
            </div>

            <div className="mt-3 sm:mt-0 text-right">
              {/* JPY */}
              <div id="booking-price-jpy" className="text-2xl sm:text-3xl font-mono font-semibold text-white tracking-tight">
                ¥{costBreakdown.totalCostJPY.toLocaleString()} <span className="text-xs text-zinc-500 font-sans tracking-tight font-normal">JPY</span>
              </div>
              {/* USD */}
              <div id="booking-price-usd" className="text-xs sm:text-sm font-mono text-amber-400/90 mt-0.5">
                Approx. <span className="font-semibold">${costBreakdown.totalCostUSD.toLocaleString()}</span> USD
              </div>
            </div>
          </div>
        </div>

        {/* Error message */}
        {errorMsg && (
          <div className="text-xs text-red-400 bg-red-950/20 border border-red-900 px-4 py-3 rounded">
            ⚠️ {errorMsg}
          </div>
        )}

        {/* Trigger Request Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full relative group bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-zinc-950 font-semibold py-4 rounded-sm text-xs uppercase tracking-[0.2em] font-sans transition-all duration-300 shadow-xl shadow-amber-500/10 cursor-pointer disabled:opacity-50"
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center space-x-2">
              <span className="w-4 h-4 rounded-full border-2 border-zinc-950 border-t-transparent animate-spin"></span>
              <span>COMPUTING DISPATCH RECORD...</span>
            </span>
          ) : (
            <span className="flex items-center justify-center space-x-2">
              <span>PROPOSE RESERVATION PROTOCOL</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          )}
        </button>

      </form>
    </div>
  );
}
