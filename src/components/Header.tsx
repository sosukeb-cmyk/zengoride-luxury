import { useState, useEffect } from 'react';
import { Phone, Shield, Globe, Clock, Menu, X } from 'lucide-react';

interface HeaderProps {
  onScrollTo: (sectionId: string) => void;
  onOpenQuickSupport: () => void;
}

export default function Header({ onScrollTo, onOpenQuickSupport }: HeaderProps) {
  const [tokyoTime, setTokyoTime] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Tokyo',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      setTokyoTime(new Date().toLocaleTimeString('en-US', options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Our Fleet', id: 'fleet-section' },
    { label: 'Book Private Hire', id: 'booking-section' },
    { label: 'Chauffeur Protocol', id: 'protocol-section' },
    { label: 'Testimonials', id: 'testimonials-section' },
  ];

  return (
    <header
      id="main-navigation-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800/60 py-3 shadow-lg'
          : 'bg-gradient-to-b from-zinc-950/80 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Mark */}
          <div 
            className="flex flex-col cursor-pointer group"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="flex items-baseline space-x-1.5">
              <span id="brand-title" className="text-xl sm:text-2xl font-semibold tracking-[0.2em] text-white font-mono transition-colors duration-300 group-hover:text-amber-400">
                ZENGORIDE
              </span>
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse"></span>
            </div>
            <span className="text-[9px] uppercase tracking-[0.4em] text-zinc-400 font-sans pl-[2px] transition-colors duration-300 group-hover:text-amber-200">
              TOKYO EXECUTIVE CHAUFFEUR
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onScrollTo(item.id)}
                className="text-xs uppercase tracking-widest text-zinc-300 hover:text-amber-400 transition-colors duration-200 font-medium cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Luxury Utilities & Shortcuts */}
          <div className="hidden lg:flex items-center space-x-6 text-zinc-400">
            {/* Live Tokyo Time */}
            <div className="flex items-center space-x-2 border-r border-zinc-800 pr-5">
              <Clock className="w-3.5 h-3.5 text-amber-500/80" />
              <div className="text-[11px] font-mono tracking-wider text-zinc-300">
                TOKYO <span className="text-amber-400 font-semibold">{tokyoTime || '00:00:00'}</span> JST
              </div>
            </div>

            {/* Safety Indicator */}
            <div className="flex items-center space-x-1 border-r border-zinc-800 pr-5">
              <Shield className="w-3.5 h-3.5 text-zinc-400" />
              <span className="text-[10px] uppercase tracking-wider text-zinc-300">Imperial Tier Safety</span>
            </div>

            {/* Phone/Booking CTA */}
            <button
              onClick={onOpenQuickSupport}
              className="flex items-center space-x-2 text-xs uppercase tracking-wider text-white hover:text-amber-400 transition-colors duration-200 cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span className="font-mono">+81 (0) 3-ZENGORIDE</span>
            </button>
          </div>

          {/* Mobile Right Menu Toggles */}
          <div className="flex items-center space-x-4 md:hidden">
            {/* Live Tokyo Time for Mobile */}
            <div className="flex items-center space-x-1.5 mr-1 font-mono text-[10px] text-zinc-300">
              <Clock className="w-3 h-3 text-amber-500" />
              <span>{tokyoTime.split(':').slice(0, 2).join(':')} JST</span>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white hover:text-amber-400 p-1 cursor-pointer transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-zinc-950 border-b border-zinc-800 px-6 py-6 space-y-4 shadow-2xl flex flex-col items-start animate-fade-in">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setMobileMenuOpen(false);
                onScrollTo(item.id);
              }}
              className="text-sm font-light uppercase tracking-widest text-zinc-300 hover:text-amber-400 transition-colors duration-200 py-2 w-full text-left cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <div className="w-full h-px bg-zinc-800/80 my-2"></div>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenQuickSupport();
            }}
            className="flex items-center space-x-2 text-xs uppercase tracking-widest text-amber-400 hover:text-white py-2"
          >
            <Phone className="w-4 h-4" />
            <span>Call Executive Desk</span>
          </button>
          <div className="flex items-center space-x-2 text-[10px] uppercase tracking-wider text-zinc-400 py-1">
            <Shield className="w-4 h-4 text-emerald-500" />
            <span>VIP Ambassador Licensed</span>
          </div>
        </div>
      )}
    </header>
  );
}
