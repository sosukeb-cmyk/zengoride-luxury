import { ArrowRight, Sparkles, MapPin, Shield } from 'lucide-react';

interface HeroProps {
  onScrollToBooking: () => void;
  onScrollToFleet: () => void;
}

export default function Hero({ onScrollToBooking, onScrollToFleet }: HeroProps) {
  // Safe reference to our generated luxury picture
  const generatedHeroImagePath = '/src/assets/images/zengoride_hero_1779425038937.png';

  return (
    <section
      id="hero-section"
      className="relative min-h-screen bg-zinc-950 flex flex-col justify-center pt-24 overflow-hidden"
    >
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(197,168,128,0.08),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Text Block */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-center text-left">
            
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-500/10 to-transparent border border-amber-500/20 px-3.5 py-1.5 rounded-full w-fit">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-[10px] uppercase tracking-widest text-amber-300 font-medium">
                TOKYO’S ONLY PRE-EMINENT CHAUFFEUR SERVICE
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-5xl font-light text-white tracking-tight leading-[1.1]">
                Impeccable <br />
                <span className="font-serif italic text-amber-100 font-normal">Omotenashi</span> <br />
                on Tokyo Roads
              </h1>
              
              <p className="text-sm sm:text-base text-zinc-400 font-light leading-relaxed max-w-lg">
                ZengoRide elevates private executive transit. From terminal arrival to board meetings, experience the quiet majesty of pristine Mercedes S-Class fleets steered by Tokyo’s most distinguished, English-fluent licensed chauffeurs.
              </p>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-3 gap-4 border-y border-zinc-800/80 py-5">
              <div>
                <div className="text-xl font-mono text-white font-medium">100%</div>
                <div className="text-[9px] uppercase tracking-wider text-zinc-500 mt-1">English Fluent</div>
              </div>
              <div>
                <div className="text-xl font-mono text-white font-medium">5-Star</div>
                <div className="text-[9px] uppercase tracking-wider text-zinc-500 mt-1">Vetted Protocol</div>
              </div>
              <div>
                <div className="text-xl font-mono text-white font-medium">&lt; 3 mins</div>
                <div className="text-[9px] uppercase tracking-wider text-zinc-500 mt-1">Average Wait Time</div>
              </div>
            </div>

            {/* CTA action buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onScrollToBooking}
                className="group flex items-center justify-center space-x-2 px-6 py-3.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-medium rounded-sm text-xs uppercase tracking-widest transition-all duration-300 shadow-lg shadow-amber-500/10 cursor-pointer"
              >
                <span>Reserve Private Chauffeur</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              
              <button
                onClick={onScrollToFleet}
                className="flex items-center justify-center space-x-2 px-6 py-3.5 border border-zinc-700 hover:border-amber-500/50 text-white hover:text-amber-300 bg-transparent rounded-sm text-xs uppercase tracking-widest transition-all duration-300 cursor-pointer"
              >
                <span>Explore Luxury Fleet</span>
              </button>
            </div>

          </div>

          {/* Right Hero Image Frame (Highlighting Generated Image) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="relative group">
              
              {/* Image Frame Accents */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-amber-500/20 to-transparent rounded-lg blur opacity-70 group-hover:opacity-90 transition duration-1000"></div>
              
              <div className="relative bg-zinc-900 border border-zinc-800 p-2.5 rounded-lg overflow-hidden shadow-2xl">
                <img
                  src={generatedHeroImagePath}
                  alt="ZengoRide premium Mercedes-Benz S-Class sedan parked mid-day in Tokyo with Japanese professional chauffeur and VIP business passenger"
                  className="w-full h-auto aspect-[16/11] object-cover rounded-md grayscale-[10%] group-hover:grayscale-0 transition-all duration-700 hover:scale-[1.01]"
                  referrerPolicy="no-referrer"
                />

                {/* Styled Floating Overlay Card */}
                <div className="absolute bottom-5 right-5 left-5 md:left-auto md:w-80 bg-zinc-950/90 backdrop-blur-md border border-zinc-800/80 p-4 rounded shadow-xl text-left">
                  <div className="flex items-start space-x-3">
                    <div className="bg-amber-500/15 p-2 rounded-sm mt-0.5">
                      <Shield className="w-4 h-4 text-amber-500" />
                    </div>
                    <div>
                      <h4 className="text-[11px] uppercase tracking-widest text-amber-400 font-mono font-medium">
                        Captured Standard of Care
                      </h4>
                      <p className="text-[11px] text-zinc-300 mt-1 leading-relaxed">
                        Features our executive s-class sedan parked in central Tokyo. Watch as our Japanese chauffeur executes immaculate white-glove luggage stowage to perfection.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Top-Left Geographic Badge */}
                <div className="absolute top-5 left-5 bg-zinc-950/80 backdrop-blur-md border border-zinc-800 px-3 py-1.5 rounded flex items-center space-x-2">
                  <MapPin className="w-3 h-3 text-red-500" />
                  <span className="text-[10px] uppercase tracking-widest text-zinc-100 font-mono">
                    Midday • Ginza Frontage
                  </span>
                </div>

              </div>
            </div>
            
            {/* Fine Captions */}
            <p className="text-[10px] text-zinc-500 mt-3 text-right italic font-light tracking-wide">
              * Actual image showcases our standard Mercedes-Benz S500 executive protocol.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
