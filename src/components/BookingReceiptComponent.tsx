import { BookingReceipt } from '../types';
import { 
  CheckCircle2, Sparkles, MapPin, Calendar, Clock, 
  User, ShieldCheck, Mail, Phone, Plane, ClipboardList, 
  RotateCcw, Printer 
} from 'lucide-react';

interface BookingReceiptComponentProps {
  receipt: BookingReceipt;
  onReset: () => void;
}

export default function BookingReceiptComponent({ receipt, onReset }: BookingReceiptComponentProps) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg max-w-2xl mx-auto overflow-hidden relative shadow-2xl animate-fade-in text-left">
      {/* Golden accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600"></div>
      
      {/* Decorative watermark background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(197,168,128,0.05),transparent_40%)] pointer-events-none"></div>

      <div className="p-6 sm:p-8">
        
        {/* Success Header */}
        <div className="flex flex-col items-center text-center pb-8 border-b border-zinc-800/80">
          <div className="bg-amber-500/10 p-4 rounded-full border border-amber-500/25 mb-4 animate-bounce">
            <CheckCircle2 className="w-10 h-10 text-amber-500" />
          </div>
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-amber-500 font-semibold">
            RESERVATION DEPOSITED
          </span>
          <h3 className="text-2xl font-light text-white tracking-tight mt-1">
            Dispatch Confirmed
          </h3>
          <p className="text-xs text-zinc-400 mt-2 max-w-md">
            Your G7-standard travel brief has been assigned to our VIP coordination deck in Chiyoda-ku, Tokyo.
          </p>
        </div>

        {/* Golden Boarding Ticket Panel */}
        <div className="bg-zinc-950 border border-zinc-850 rounded p-5 my-6 space-y-4">
          
          {/* Booking Code */}
          <div className="flex justify-between items-center border-b border-zinc-900 pb-3">
            <div>
              <span className="text-[9px] uppercase font-mono tracking-wider text-zinc-500">
                PROPOSAL RESERVATION ID
              </span>
              <span className="block text-base font-mono font-semibold text-white tracking-widest mt-0.5">
                {receipt.id}
              </span>
            </div>
            
            <div className="text-right">
              <span className="text-[9px] uppercase font-mono tracking-wider text-zinc-500">
                DISPATCH CLASS
              </span>
              <span className="block text-xs uppercase font-mono text-amber-400 font-medium tracking-wide mt-0.5">
                {receipt.vehicle.category} ROYAL VIP
              </span>
            </div>
          </div>

          {/* Time and Date Grid */}
          <div className="grid grid-cols-2 gap-4 pb-3 border-b border-zinc-900">
            <div>
              <span className="text-[9px] uppercase font-mono tracking-wider text-zinc-500 flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5 text-zinc-500 mr-1" />
                <span>PICKUP DATE</span>
              </span>
              <span className="block text-sm text-zinc-300 font-medium mt-1">
                {receipt.pickupDate}
              </span>
            </div>

            <div>
              <span className="text-[9px] uppercase font-mono tracking-wider text-zinc-500 flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5 text-zinc-500 mr-1" />
                <span>PICKUP TIME</span>
              </span>
              <span className="block text-sm text-zinc-300 font-medium mt-1">
                {receipt.pickupTime} JST
              </span>
            </div>
          </div>

          {/* Passenger & Routing Info */}
          <div className="space-y-3 pb-3 border-b border-zinc-900 text-xs text-zinc-300">
            <div>
              <span className="text-[9px] uppercase font-mono tracking-wider text-zinc-500 block mb-1">
                PASSENGER DETAILS
              </span>
              <div className="flex items-center space-x-2">
                <User className="w-3.5 h-3.5 text-amber-500/80" />
                <span className="font-medium text-white">{receipt.passengerName}</span>
                <span className="text-zinc-500">|</span>
                <span className="text-zinc-400">{receipt.passengerPhone}</span>
              </div>
            </div>

            <div>
              <span className="text-[9px] uppercase font-mono tracking-wider text-zinc-500 block mb-1">
                PICKUP POINT
              </span>
              <div className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-red-500 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed font-light">{receipt.customPickup}</span>
              </div>
            </div>

            <div>
              <span className="text-[9px] uppercase font-mono tracking-wider text-zinc-500 block mb-1">
                DESTINATION TERMINUS
              </span>
              <div className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed font-light">{receipt.customDropoff}</span>
              </div>
            </div>

            <div>
              <span className="text-[9px] uppercase font-mono tracking-wider text-zinc-500 block mb-1">
                FLEET EXECUTIVE CARRIAGE
              </span>
              <span className="text-white text-xs font-medium">
                {receipt.vehicle.name} <span className="text-zinc-500 font-mono text-[10px] font-normal">({receipt.vehicle.model})</span>
              </span>
            </div>

            {receipt.flightNumber && (
              <div>
                <span className="text-[9px] uppercase font-mono tracking-wider text-zinc-500 block mb-1">
                  COORDINATED TOKYO ARRIVAL FLIGHT
                </span>
                <div className="flex items-center space-x-1.5 font-mono text-amber-400 font-semibold">
                  <Plane className="w-3.5 h-3.5" />
                  <span>{receipt.flightNumber}</span>
                </div>
              </div>
            )}
          </div>

          {/* Upgrades panel */}
          <div className="text-xs space-y-2 pb-2">
            <span className="text-[9px] uppercase font-mono tracking-wider text-zinc-500 block">
              ACTIVATED ROYAL SERVICE OPTIONS
            </span>
            <div className="space-y-1.5">
              <div className="flex items-center space-x-2 text-zinc-400 text-[11px]">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Commercial Executive Passenger green plates</span>
              </div>
              {receipt.addEnglishChauffeur && (
                <div className="flex items-center space-x-2 text-zinc-400 text-[11px]">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>Guaranteed Fluent English Chauffeur protocol</span>
                </div>
              )}
              {receipt.addChampagne && (
                <div className="flex items-center space-x-2 text-zinc-400 text-[11px]">
                  <Sparkles className="w-4 h-4 text-yellow-400" />
                  <span>Laurent-Perrier Reservé Champagne stowed in cabin</span>
                </div>
              )}
              {receipt.addMeetAndGreet && receipt.serviceType === 'airport' && (
                <div className="flex items-center space-x-2 text-zinc-400 text-[11px]">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>VIP post-customs arrivals gate meet & greet reception</span>
                </div>
              )}
            </div>
          </div>

          {/* Final guaranteed fare */}
          <div className="bg-zinc-900 p-4 rounded-sm border border-zinc-800 flex justify-between items-center mt-4">
            <div>
              <span className="text-[9px] uppercase font-mono tracking-wider text-zinc-500 block">
                GUARANTEED ALL-INCLUSIVE COST
              </span>
              <span className="text-white text-xs font-light italic mt-1 block">
                * Consumption tax (10%) included.
              </span>
            </div>

            <div className="text-right">
              <span className="block text-xl sm:text-2xl font-mono text-white font-semibold">
                ¥{receipt.totalCostJPY.toLocaleString()} <span className="text-[11px] font-sans font-normal text-zinc-400">JPY</span>
              </span>
              <span className="block text-xs font-mono text-amber-400 mt-0.5">
                Approx. ${Math.round(receipt.totalCostJPY / 150).toLocaleString()} USD
              </span>
            </div>
          </div>

        </div>

        {/* Chauffeur instructions notice */}
        <div className="bg-amber-500/5 border border-amber-500/10 p-4 rounded text-xs text-zinc-400 leading-relaxed font-light mb-8">
          <span className="text-amber-500 font-mono text-[9px] uppercase tracking-wider block mb-1 font-semibold">
            WHAT HAPPENS NEXT:
          </span>
          Our operations officer will assign your chauffeur 48 hours prior to the date. You will receive an encrypted text message containing your chauffeur's direct line, photo, and exact license plate number. For airport arrivals, your chauffeur will await you inside terminal arrival with an elegant digital name board.
        </div>

        {/* Action controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            onClick={() => window.print()}
            className="flex items-center justify-center space-x-2 px-4 py-2.5 border border-zinc-700 hover:border-zinc-650 hover:bg-zinc-850 text-white rounded-none text-xs uppercase tracking-wider font-mono cursor-pointer transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>Export Voucher PDF</span>
          </button>

          <button
            onClick={onReset}
            className="flex items-center justify-center space-x-2 px-5 py-3 bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-sm text-xs font-semibold uppercase tracking-widest cursor-pointer transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Configure Another Transfer</span>
          </button>
        </div>

      </div>
    </div>
  );
}
