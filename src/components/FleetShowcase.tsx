import { useState } from 'react';
import { TOKYO_FLEET } from '../data';
import { Vehicle } from '../types';
import { Check, Users, Briefcase, Sparkles, AlertCircle, ShieldAlert } from 'lucide-react';

interface FleetShowcaseProps {
  onSelectVehicle: (vehicleId: string) => void;
}

export default function FleetShowcase({ onSelectVehicle }: FleetShowcaseProps) {
  const [activeCarId, setActiveCarId] = useState<string>(TOKYO_FLEET[0].id);

  const activeCar = TOKYO_FLEET.find(v => v.id === activeCarId) || TOKYO_FLEET[0];

  return (
    <section id="fleet-section" className="py-20 bg-zinc-950 border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        
        {/* Head Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-zinc-900 pb-8">
          <div>
            <span className="text-amber-500 font-mono text-[10px] uppercase tracking-[0.25em] block mb-2 font-semibold">
              CRITERION TRANSPORT
            </span>
            <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
              The Prestige Fleet
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 font-light max-w-md mt-4 md:mt-0">
            Every carriage in our Tokyo depot is owned outright, polished daily, and subject to twice-daily mechanical audits. Zero third-party vehicle contracting.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: List select block */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-4">
              Select Vehicle Class
            </span>

            {TOKYO_FLEET.map((car) => {
              const isSelected = car.id === activeCarId;
              return (
                <button
                  key={car.id}
                  onClick={() => setActiveCarId(car.id)}
                  className={`w-full text-left p-5 border rounded-sm transition-all duration-300 relative focus:outline-none cursor-pointer ${
                    isSelected
                      ? 'bg-zinc-900 border-amber-500 shadow-md translate-x-1'
                      : 'bg-zinc-950 border-zinc-900 hover:border-zinc-800 hover:bg-zinc-900/40'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-white font-medium text-sm tracking-tight">{car.name}</span>
                    <span className="font-mono text-[10px] text-amber-500/80 tracking-wide">{car.category}</span>
                  </div>
                  <span className="text-xs text-zinc-500 block">{car.model}</span>

                  <div className="flex items-center space-x-3 mt-3 text-[10px] text-zinc-400 font-mono">
                    <span className="flex items-center">
                      <Users className="w-3.5 h-3.5 mr-1 text-zinc-500" />
                      {car.capacity.passengers}
                    </span>
                    <span className="flex items-center">
                      <Briefcase className="w-3.5 h-3.5 mr-1 text-zinc-500" />
                      {car.capacity.luggage}
                    </span>
                  </div>
                </button>
              );
            })}

            {/* Quality Standard Note */}
            <div className="bg-zinc-900/40 border border-zinc-900 p-4 rounded-sm mt-6">
              <div className="flex space-x-2.5">
                <ShieldAlert className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <span className="text-[11px] text-zinc-400 leading-relaxed font-light">
                  All select passenger cabins feature active thermal isolation, fully licensed Japanese transport green plates, and high-frequency active air filtration.
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: In-depth Vehicle Details card */}
          <div className="lg:col-span-8 bg-zinc-900 border border-zinc-800 p-5 sm:p-8 rounded-lg">
            
            {/* Spec Header */}
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between border-b border-zinc-850 pb-6 mb-6">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500">
                  CLASS SPECIFICATION
                </span>
                <h3 className="text-xl sm:text-2xl font-light text-white mt-1">
                  {activeCar.name}
                </h3>
                <p className="text-xs text-zinc-400 font-mono mt-0.5">
                  Reference: {activeCar.model}
                </p>
              </div>

              <div className="mt-4 sm:mt-0 text-left sm:text-right">
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block">
                  Hourly Hire Bid (Minimum 3 hrs)
                </span>
                <span className="text-xl sm:text-2xl font-mono text-amber-400 font-medium tracking-tight">
                  ¥{activeCar.baseRateHourly.toLocaleString()} <span className="text-xs text-zinc-500 font-sans tracking-tight">/ hr</span>
                </span>
              </div>
            </div>

            {/* Spec Body details */}
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-2">
                  DESCRIPTION & ATTRIBUTES
                </span>
                <p className="text-zinc-300 text-xs sm:text-sm font-light leading-relaxed">
                  {activeCar.description}
                </p>
              </div>

              {/* Dynamic Grid of Specs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-zinc-950 p-4 rounded">
                <div>
                  <span className="text-[9px] uppercase font-mono tracking-widest text-zinc-500 block">
                    CAPACITY
                  </span>
                  <span className="text-xs text-white font-mono mt-0.5 block">
                    {activeCar.capacity.passengers} Passengers
                  </span>
                </div>
                <div>
                  <span className="text-[9px] uppercase font-mono tracking-widest text-zinc-500 block">
                    LUGGAGE (LARGE)
                  </span>
                  <span className="text-xs text-white font-mono mt-0.5 block">
                    Max {activeCar.capacity.luggage} bags
                  </span>
                </div>
                <div>
                  <span className="text-[9px] uppercase font-mono tracking-widest text-zinc-500 block">
                    TOKYO HND RATE
                  </span>
                  <span className="text-xs text-white font-mono mt-0.5 block">
                    ¥{activeCar.baseRateAirportHND.toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="text-[9px] uppercase font-mono tracking-widest text-zinc-500 block">
                    TOKYO NRT RATE
                  </span>
                  <span className="text-xs text-white font-mono mt-0.5 block">
                    ¥{activeCar.baseRateAirportNRT.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Amenities */}
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-3">
                  INCLUDED CABIN AMENITIES
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {activeCar.amenities.map((item, idx) => (
                    <div key={idx} className="flex items-start space-x-2.5 text-xs text-zinc-350">
                      <Check className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                      <span className="font-light">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Select vehicle for booking trigger */}
              <div className="pt-6 border-t border-zinc-850 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
                  <span className="text-[11px] text-zinc-400 font-light uppercase tracking-wider font-mono">
                    Ready for instant dispatch in Central Tokyo
                  </span>
                </div>

                <button
                  onClick={() => onSelectVehicle(activeCar.id)}
                  className="flex items-center justify-center space-x-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-5 py-3 text-xs uppercase tracking-widest transition-all duration-300 cursor-pointer rounded-sm"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Configure {activeCar.name.split(' ')[0]}</span>
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
