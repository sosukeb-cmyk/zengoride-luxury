import { Vehicle, RoutePreset } from './types';

export const TOKYO_FLEET: Vehicle[] = [
  {
    id: 'mercedes-s-class',
    name: 'Mercedes-Benz S-Class',
    model: 'S500 L AMG Line (W223)',
    category: 'Sedan',
    capacity: {
      passengers: 3,
      luggage: 2,
    },
    baseRateHourly: 16000, // 16,000 JPY/hr
    baseRateAirportHND: 25000, // 25,000 JPY HND transfer
    baseRateAirportNRT: 45000, // 45,000 JPY NRT transfer
    baseRateKm: 600,
    description: 'The global standard of executive ground travel. Combining magnificent legroom, active air suspension, and multi-contour reclining rear seats, it provides an exquisite oasis through Tokyo’s bustling streets.',
    amenities: [
      'Chilled still & sparkling water',
      'Japanese high-fidelity hot towels (Oshibori)',
      'USB-C high-speed business chargers',
      'Selected Japanese high-end confectioneries',
      'High-speed Cabin Wi-Fi (Unlimited)',
    ],
    imageUrl: 'mercedes_s_class', // Linked to generated hero style
  },
  {
    id: 'toyota-alphard',
    name: 'Toyota Alphard Executive Lounge',
    model: 'Alphard Hybrid VIP Edition',
    category: 'MPV',
    capacity: {
      passengers: 5,
      luggage: 5,
    },
    baseRateHourly: 18000, // 18,000 JPY/hr
    baseRateAirportHND: 28000, // 28,000 JPY HND transfer
    baseRateAirportNRT: 49000, // 49,000 JPY NRT transfer
    baseRateKm: 700,
    description: 'The undisputed gold standard of private transport in Japan. Its massive interior space is dominated by two central aircraft-style Ottoman heated massage-recliners, ideal for group executive travel or on-the-go corporate meetings.',
    amenities: [
      'Dual aircraft-style power ottomans',
      'Refrigerated storage with green tea & water',
      'Adjustable reading spots & noise-isolated cabin',
      'Ambient LED illumination with 16 color choices',
      'Onboard 110V AC power outlets & Wi-Fi',
    ],
    imageUrl: 'toyota_alphard',
  },
  {
    id: 'toyota-century',
    name: 'Toyota Century V12',
    model: 'Century Imperial Executive',
    category: 'Ultra-Luxury',
    capacity: {
      passengers: 3,
      luggage: 3,
    },
    baseRateHourly: 25000, // 25,000 JPY/hr
    baseRateAirportHND: 40000, // 40,000 JPY HND transfer
    baseRateAirportNRT: 65000, // 65,000 JPY NRT transfer
    baseRateKm: 1000,
    description: 'Japan’s legendary imperial flagship. Exquisite wool-upholstered seats (more silent and prestigious than leather), traditional handcrafted phoenix crests, and an whisper-quiet ride designed solely for royalty, state officials, and VIPs.',
    amenities: [
      'Hand-woven premium wool-velvet upholstery',
      'Traditional Japanese Hinoki fragrance diffuser',
      'Deep active sound cancellation system',
      'Rear luxury multi-media screen console',
      'Full white-glove imperial protocol reception',
    ],
    imageUrl: 'toyota_century',
  },
];

export const TOKYO_ROUTE_PRESETS: RoutePreset[] = [
  {
    id: 'hnd-ginza',
    from: 'Haneda Airport (HND) International Terminal',
    to: 'Ginza / Shimbashi Business District',
    distanceKm: 18,
    durationMin: 25,
    type: 'airport-hnd',
  },
  {
    id: 'hnd-roppongi',
    from: 'Haneda Airport (HND) International Terminal',
    to: 'Roppongi / Akasaka (Minato District)',
    distanceKm: 21,
    durationMin: 30,
    type: 'airport-hnd',
  },
  {
    id: 'hnd-shinjuku',
    from: 'Haneda Airport (HND) International Terminal',
    to: 'Shinjuku / Shibuya Central District',
    distanceKm: 25,
    durationMin: 35,
    type: 'airport-hnd',
  },
  {
    id: 'nrt-ginza',
    from: 'Narita Airport (NRT) Terminal 1 / 2',
    to: 'Ginza / Chiyoda Palace Hotel Area',
    distanceKm: 72,
    durationMin: 65,
    type: 'airport-nrt',
  },
  {
    id: 'nrt-roppongi',
    from: 'Narita Airport (NRT) Terminal 1 / 2',
    to: 'Roppongi Ritz-Carlton / Grand Hyatt Tokyo',
    distanceKm: 76,
    durationMin: 70,
    type: 'airport-nrt',
  },
  {
    id: 'nrt-shibuya',
    from: 'Narita Airport (NRT) Terminal 1 / 2',
    to: 'Shibuya Cerulean / Shibuya Crossing Area',
    distanceKm: 80,
    durationMin: 75,
    type: 'airport-nrt',
  },
  {
    id: 'city-tokyo-hnd',
    from: 'Tokyo Station (Marunouchi Side)',
    to: 'Haneda Airport (HND) Terminal 3 VIP entrance',
    distanceKm: 19,
    durationMin: 25,
    type: 'city',
  },
  {
    id: 'city-roppongi-ginza',
    from: 'Roppongi Hills Mori Tower',
    to: 'Ginza Six Premium Concierge',
    distanceKm: 6,
    durationMin: 15,
    type: 'city',
  },
];

export const SERVICE_ADDONS = {
  champagne: {
    name: 'Laurent-Perrier Champagne Reception',
    price: 15000,
    description: 'Chilled reserve champagne waiting in the vehicle cabin, complete with crystal flutes.',
  },
  englishChauffeur: {
    name: 'Guaranteed Fluent English Chauffeur',
    price: 5000,
    description: 'Highly vetted English-speaking chauffeur trained in corporate protocol.',
  },
  meetAndGreet: {
    name: 'VIP Arrival Meet & Greet',
    price: 8000,
    description: 'Chauffeur with physical digital tablet nameplate greets you inside the Airport Arrivals Hall post-customs.',
  },
};
