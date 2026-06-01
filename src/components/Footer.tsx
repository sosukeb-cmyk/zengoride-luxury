import { Shield, Sparkles } from 'lucide-react';

interface FooterProps {
  onScrollTo: (sectionId: string) => void;
}

export default function Footer({ onScrollTo }: FooterProps) {
  return (
    <footer className="bg-zinc-950 text-zinc-400 py-16 border-t border-zinc-900 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Logo Brand information */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-baseline space-x-1.5">
              <span className="text-white text-lg font-mono tracking-[0.2em] font-medium">ZENGORIDE</span>
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
            </div>
            <p className="text-xs text-zinc-450 font-light leading-relaxed max-w-sm">
              Pre-eminent private car hire and executive chauffeur operator registered in Chiyoda-ku, Tokyo, Japan. Delivering flawless hospitality with absolute punctuality and complete discretion.
            </p>

            <div className="pt-2 flex items-center space-x-3 text-[11px] text-zinc-450">
              <Shield className="w-4 h-4 text-emerald-500" />
              <span className="font-light">Official Ministry Class-II Passenger Dispatch License #TY-284910</span>
            </div>
          </div>

          {/* Quick links block */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-white font-mono font-medium">
              Navigation
            </h4>
            <div className="flex flex-col space-y-2 text-xs">
              <button onClick={() => onScrollTo('hero-section')} className="hover:text-amber-400 transition-colors text-left font-light">
                Executive Overview
              </button>
              <button onClick={() => onScrollTo('fleet-section')} className="hover:text-amber-400 transition-colors text-left font-light">
                Prestige Fleet
              </button>
              <button onClick={() => onScrollTo('booking-section')} className="hover:text-amber-400 transition-colors text-left font-light">
                Secure Reservation
              </button>
              <button onClick={() => onScrollTo('protocol-section')} className="hover:text-amber-400 transition-colors text-left font-light">
                Golden Ribbon Protocol
              </button>
            </div>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-white font-mono font-medium">
              Imperial Executive Concierge
            </h4>
            <div className="text-xs space-y-2 font-light">
              <p>📍 Imperial Palace Plaza Tower Unit 4B, Chiyoda, Tokyo, Japan</p>
              <p>📞 +81 (0) 3-ZENGORIDE (Corporate Escort Line)</p>
              <p>✉️ dispatch@zengoride.com (Schedule Planning)</p>
              <p className="text-[10px] text-zinc-500 italic mt-2">
                * Available 24 hours daily for registered corporate accounts. Advance booking recommended.
              </p>
            </div>
          </div>

        </div>

        {/* Legal and Disclaimer bottom bars */}
        <div className="border-t border-zinc-900 mt-12 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between text-[11px] text-zinc-500">
          <p>© {new Date().getFullYear()} ZengoRide Tokyo. All rights reserved.</p>
          
          <div className="flex items-center space-x-1.5 mt-4 sm:mt-0">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span className="font-light">Designed for sovereign executive comfort</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
