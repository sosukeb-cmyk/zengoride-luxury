import { Star, Quote, Shield } from 'lucide-react';

export default function Testimonials() {
  const customReviews = [
    {
      quote: "Our delegation needed precise airport transit for multiple G7 delegate summits around Tokyo. ZengoRide’s chauffeurs provided unmatched white-glove protocol, keeping constant watch over baggage security. Absolute luxury.",
      author: "Hon. Sarah Montgomery",
      title: "Consular Attaché, European Delegation",
      rating: 5,
    },
    {
      quote: "The Toyota Century V12 service was stunning. The cabin wool-velvet seats are unbelievably quiet, and the Japanese Oshibori hot towels after a 14-hour flight felt like pure heaven. Our global executives request only ZengoRide.",
      author: "Marcus Chen",
      title: "Managing Director, Global Asset Management JP",
      rating: 5,
    },
    {
      quote: "We trust ZengoRide with our ultra-high-net-worth suite occupants. Their English chauffeurs understand the strict discretion high-end guests require. They assist with luggage and entry gate reception flawlessly.",
      author: "K. Takahashi",
      title: "Guest Relations Elite Desk, 5-Star Hotel Group Roppongi",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials-section" className="py-20 bg-zinc-950 border-t border-zinc-900 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-left mb-16 border-b border-zinc-900 pb-8">
          <span className="text-amber-500 font-mono text-[10px] uppercase tracking-[0.25em] font-semibold block mb-2">
            CLIENT DIARY
          </span>
          <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
            Guest Testimonials
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 font-light max-w-lg mt-3">
            Elite travelers, consulates, and financial directors choose ZengoRide for our flawless adherence to safety and uncompromised discretion.
          </p>
        </div>

        {/* Grid cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {customReviews.map((item, idx) => (
            <div 
              key={idx} 
              className="bg-zinc-900 border border-zinc-800 p-6 sm:p-8 rounded-sm text-left relative flex flex-col justify-between"
            >
              <div>
                {/* Visual quote icon and stars */}
                <div className="flex justify-between items-center mb-6">
                  <Quote className="w-8 h-8 text-amber-500/25 stroke-[1.5]" />
                  <div className="flex space-x-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                </div>

                <p className="text-zinc-350 text-xs sm:text-sm font-light leading-relaxed italic">
                  "{item.quote}"
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-zinc-850/80">
                <span className="text-white text-xs font-semibold block uppercase tracking-wide">
                  {item.author}
                </span>
                <span className="text-zinc-400 text-[10px] uppercase tracking-wider block mt-1">
                  {item.title}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
