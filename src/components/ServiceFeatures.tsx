import { ShieldCheck, Compass, HeartHandshake, Eye, Map, CheckCircle2 } from 'lucide-react';

export default function ServiceFeatures() {
  const pillars = [
    {
      icon: HeartHandshake,
      title: 'Vetted White-Glove Escort',
      desc: 'Our chauffeurs are selected from senior private protection services. Imbued with deep Japanese hospitality (Omotenashi), they speak fluent English and wear pristine suits with traditional white uniform gloves.',
    },
    {
      icon: Map,
      title: 'Real-Time Flight Gate Tracking',
      desc: 'We map into international airline towers. If your flight into Haneda or Narita is deferred or advanced, your chauffeur is informed immediately. We greet you inside the arrivals terminal post-customs.',
    },
    {
      icon: ShieldCheck,
      title: 'Imperial Licensed Credentials',
      desc: 'Unlike unregulated rideshare apps, we carry premium Japanese Green Transport License plates (Class II Driver Registration). Complete commercial executive liability insurance is guaranteed with every dispatch.',
    },
    {
      icon: Eye,
      title: 'Discretion & Sound Cancellation',
      desc: 'A private passenger cabinet is a sacred workspace. Our vehicles are equipped with double-glazed acoustic glass, noise-isolation dampers, and active sound cancellation to guarantee absolute security.',
    },
  ];

  return (
    <section id="protocol-section" className="py-20 bg-zinc-900 border-t border-zinc-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-16">
          <span className="text-amber-500 font-mono text-[10px] uppercase tracking-[0.25em] font-semibold block mb-2">
            THE ZENGO DIFFERENCE
          </span>
          <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
            The Golden Ribbon Protocol
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed mt-4">
            A private hire with ZengoRide is an experience of absolute predictability. We don’t just drop you at your destination; we orchestrate a frictionless passage through Tokyo.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div 
                key={idx} 
                className="bg-zinc-950 p-6 sm:p-8 border border-zinc-850 hover:border-amber-500/30 transition-all duration-300 rounded group rounded-sm text-left"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="bg-amber-500/10 p-3 rounded-sm group-hover:bg-amber-500 group-hover:text-zinc-950 transition-colors duration-300">
                    <Icon className="w-5 h-5 text-amber-500 group-hover:text-zinc-950 transition-colors" />
                  </div>
                  <h3 className="text-white text-base font-semibold tracking-tight uppercase font-sans">
                    {p.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Highlight Banner */}
        <div className="bg-zinc-950 border border-zinc-850 p-6 sm:p-8 rounded-sm mt-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-1">
            <h4 className="text-white text-sm font-medium uppercase tracking-wider font-sans">
              Immediate Tokyo Diplomatic Dispatch
            </h4>
            <p className="text-xs text-zinc-400 font-light">
              Are you an embassy officer, state official, or coordinate executive? Contact our high-priority support desk.
            </p>
          </div>
          <div className="flex items-center space-x-4 font-mono text-[11px] text-zinc-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            <span>Embassy VIP Protocols Enabled • G7 Standard Vetted</span>
          </div>
        </div>

      </div>
    </section>
  );
}
