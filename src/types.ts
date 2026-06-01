export type ServiceType = 'airport' | 'hourly' | 'point-to-point';

export interface Vehicle {
  id: string;
  name: string;
  model: string;
  category: 'Sedan' | 'MPV' | 'Ultra-Luxury';
  capacity: {
    passengers: number;
    luggage: number;
  };
  baseRateHourly: number; // in JPY
  baseRateAirportHND: number; // in JPY
  baseRateAirportNRT: number; // in JPY
  baseRateKm: number; // in JPY
  description: string;
  amenities: string[];
  imageUrl: string; 
}

export interface RoutePreset {
  id: string;
  from: string;
  to: string;
  distanceKm: number;
  durationMin: number;
  type: 'airport-hnd' | 'airport-nrt' | 'city';
}

export interface BookingState {
  serviceType: ServiceType;
  selectedVehicleId: string;
  pickupDate: string;
  pickupTime: string;
  durationHours: number; // for hourly
  routePresetId: string; // for airport / point-to-point
  customPickup: string;
  customDropoff: string;
  passengerName: string;
  passengerEmail: string;
  passengerPhone: string;
  flightNumber?: string;
  specialRequests?: string;
  addChampagne: boolean;
  addEnglishChauffeur: boolean;
  addMeetAndGreet: boolean;
}

export interface BookingReceipt extends BookingState {
  id: string;
  vehicle: Vehicle;
  totalCostJPY: number;
  baseFareJPY: number;
  addonsFareJPY: number;
  taxJPY: number;
  bookingTime: string;
}
