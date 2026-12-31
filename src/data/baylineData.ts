export type RideTypeId = 'hatchback' | 'sedan' | 'suv';
export type CityId = 'polokwane' | 'johannesburg' | 'cape-town';

export interface CityConfig {
  id: CityId;
  name: string;
  shortName: string;
  defaultPickup: string;
  defaultDropoff: string;
  popularRoutes: { from: string; to: string; label: string }[];
}

export interface Landmark {
  name: string;
  area: string;
  city: CityId;
  cityLabel: string;
  lat: number;
  lng: number;
}

export interface RideOption {
  id: RideTypeId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  seats: string;
  luggage: string;
  baseFare: number;
  perKm: number;
  minFare: number;
  etaMin: number;
  avgSpeedKmh: number;
  vehicleExamples: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface PopularRoute {
  id: string;
  city: CityId;
  cityLabel: string;
  from: string;
  to: string;
}

export interface FareEstimate {
  distanceKm: number;
  durationMin: number;
  etaMin: number;
  lowZar: number;
  highZar: number;
  exactZar: number;
  rideId: RideTypeId;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const PASSENGER_APP_URL = 'https://bayline-passenger.web.app/';
export const DRIVER_PORTAL_URL = 'https://bayline-driver.web.app/';
export const LOGO_IMAGE = '/assets/aistudio/image_e065122_57cbdd45.jpg';

export const IMAGES = {
  hero: '/src/assets/images/hero_sedan_slim_1798302431090.jpg',
  hatchback: '/assets/aistudio/284e4dc2-4cbf-4a11-b1db-3a52ba003b41_87670b4c.jpg',
  sedan: '/assets/aistudio/8709eab9-9ead-4387-afa6-6b481518ea43_a02b5444.jpg',
  suv: '/assets/aistudio/2702f88a-8af5-4eef-88ff-b1be4a994990_c668b913.jpg',
  driver: '/src/assets/images/driver_recruitment_portrait_1798299974307.jpg',
} as const;

export const CITIES: CityConfig[] = [
  {
    id: 'polokwane',
    name: 'Polokwane',
    shortName: 'Polokwane',
    defaultPickup: 'Polokwane CBD',
    defaultDropoff: 'Mall of the North',
    popularRoutes: [
      { from: 'Polokwane CBD', to: 'Mall of the North', label: 'CBD to Mall of the North' },
      { from: 'Seshego Zone 1', to: 'Polokwane CBD', label: 'Seshego to CBD' },
      { from: 'Polokwane CBD', to: 'University of Limpopo', label: 'CBD to Turfloop' },
    ],
  },
  {
    id: 'johannesburg',
    name: 'Johannesburg',
    shortName: 'Johannesburg',
    defaultPickup: 'Sandton City',
    defaultDropoff: 'OR Tambo International Airport',
    popularRoutes: [
      { from: 'Sandton City', to: 'OR Tambo International Airport', label: 'Sandton to OR Tambo' },
      { from: 'Johannesburg CBD', to: 'Soweto (Maponya Mall)', label: 'CBD to Soweto' },
      { from: 'Rosebank Mall', to: 'Midrand (Mall of Africa)', label: 'Rosebank to Midrand' },
    ],
  },
  {
    id: 'cape-town',
    name: 'Cape Town',
    shortName: 'Cape Town',
    defaultPickup: 'Cape Town CBD',
    defaultDropoff: 'V&A Waterfront',
    popularRoutes: [
      { from: 'Cape Town CBD', to: 'Cape Town International Airport', label: 'CBD to CT Airport' },
      { from: 'Cape Town CBD', to: 'Khayelitsha Mall', label: 'CBD to Khayelitsha' },
      { from: 'V&A Waterfront', to: 'Claremont (Cavendish Square)', label: 'Waterfront to Claremont' },
    ],
  },
];

export const SA_LANDMARKS: Landmark[] = [
  // Polokwane & Limpopo
  { name: 'Polokwane CBD', area: 'City Centre', city: 'polokwane', cityLabel: 'Polokwane', lat: -23.9045, lng: 29.4689 },
  { name: 'Mall of the North', area: 'Bendor', city: 'polokwane', cityLabel: 'Polokwane', lat: -23.8768, lng: 29.4926 },
  { name: 'Bendor', area: 'Polokwane East', city: 'polokwane', cityLabel: 'Polokwane', lat: -23.8842, lng: 29.4865 },
  { name: 'Seshego Zone 1', area: 'Seshego', city: 'polokwane', cityLabel: 'Polokwane', lat: -23.8482, lng: 29.3834 },
  { name: 'University of Limpopo', area: 'Mankweng / Turfloop', city: 'polokwane', cityLabel: 'Polokwane', lat: -23.8886, lng: 29.7385 },
  { name: 'Peter Mokaba Stadium', area: 'Magna Via', city: 'polokwane', cityLabel: 'Polokwane', lat: -23.9248, lng: 29.4683 },
  { name: 'Polokwane International Airport', area: 'Gateway', city: 'polokwane', cityLabel: 'Polokwane', lat: -23.8453, lng: 29.4586 },
  { name: 'Savanna Mall', area: 'Fauna Park', city: 'polokwane', cityLabel: 'Polokwane', lat: -23.9136, lng: 29.4795 },
  { name: 'Flora Park', area: 'Polokwane South', city: 'polokwane', cityLabel: 'Polokwane', lat: -23.9277, lng: 29.4851 },
  { name: 'Nirvana', area: 'West Polokwane', city: 'polokwane', cityLabel: 'Polokwane', lat: -23.9102, lng: 29.4422 },
  { name: 'Limpopo Mall', area: 'CBD', city: 'polokwane', cityLabel: 'Polokwane', lat: -23.9012, lng: 29.4547 },
  { name: 'Lebowakgomo Plaza', area: 'Lebowakgomo', city: 'polokwane', cityLabel: 'Polokwane', lat: -24.3046, lng: 29.5553 },

  // Johannesburg & Gauteng
  { name: 'Sandton City', area: 'Sandton', city: 'johannesburg', cityLabel: 'Johannesburg', lat: -26.1076, lng: 28.0567 },
  { name: 'OR Tambo International Airport', area: 'Kempton Park', city: 'johannesburg', cityLabel: 'Johannesburg', lat: -26.1367, lng: 28.2411 },
  { name: 'Johannesburg CBD', area: 'Park Station', city: 'johannesburg', cityLabel: 'Johannesburg', lat: -26.1972, lng: 28.0425 },
  { name: 'Soweto (Maponya Mall)', area: 'Klipspruit', city: 'johannesburg', cityLabel: 'Johannesburg', lat: -26.2591, lng: 27.8982 },
  { name: 'Rosebank Mall', area: 'Rosebank', city: 'johannesburg', cityLabel: 'Johannesburg', lat: -26.1456, lng: 28.0416 },
  { name: 'Midrand (Mall of Africa)', area: 'Waterfall City', city: 'johannesburg', cityLabel: 'Johannesburg', lat: -26.0159, lng: 28.1066 },
  { name: 'Braamfontein', area: 'Wits Precinct', city: 'johannesburg', cityLabel: 'Johannesburg', lat: -26.1929, lng: 28.0305 },
  { name: 'Fourways Mall', area: 'Fourways', city: 'johannesburg', cityLabel: 'Johannesburg', lat: -26.0191, lng: 28.0053 },
  { name: 'Randburg CBD', area: 'Randburg', city: 'johannesburg', cityLabel: 'Johannesburg', lat: -26.0936, lng: 28.0064 },

  // Cape Town & Western Cape
  { name: 'Cape Town CBD', area: 'City Bowl', city: 'cape-town', cityLabel: 'Cape Town', lat: -33.9222, lng: 18.4265 },
  { name: 'V&A Waterfront', area: 'Table Bay', city: 'cape-town', cityLabel: 'Cape Town', lat: -33.9036, lng: 18.4205 },
  { name: 'Cape Town International Airport', area: 'Matroosfontein', city: 'cape-town', cityLabel: 'Cape Town', lat: -33.9715, lng: 18.6021 },
  { name: 'Bellville Interchange', area: 'Bellville', city: 'cape-town', cityLabel: 'Cape Town', lat: -33.9041, lng: 18.6295 },
  { name: 'Khayelitsha Mall', area: 'Khayelitsha', city: 'cape-town', cityLabel: 'Cape Town', lat: -34.0454, lng: 18.6778 },
  { name: 'Claremont (Cavendish Square)', area: 'Southern Suburbs', city: 'cape-town', cityLabel: 'Cape Town', lat: -33.9804, lng: 18.4638 },
  { name: 'Century City (Canal Walk)', area: 'Milnerton', city: 'cape-town', cityLabel: 'Cape Town', lat: -33.8934, lng: 18.5112 },
  { name: 'Sea Point Promenade', area: 'Atlantic Seaboard', city: 'cape-town', cityLabel: 'Cape Town', lat: -33.9169, lng: 18.3879 },
  { name: 'Mitchells Plain Town Centre', area: 'Cape Flats', city: 'cape-town', cityLabel: 'Cape Town', lat: -34.0489, lng: 18.6226 },
];

export const RIDE_OPTIONS: RideOption[] = [
  {
    id: 'hatchback',
    name: 'BayLine Hatchback',
    shortName: 'Hatchback',
    tagline: 'Compact & affordable city rides',
    description:
      'Nimble, fuel-efficient 5-door hatchbacks for solo trips, campus runs, daily errands, and quick cross-town commutes at our lowest ZAR rate.',
    seats: '1–4 passengers',
    luggage: '2 carry-on bags',
    baseFare: 16,
    perKm: 7.2,
    minFare: 28,
    etaMin: 3,
    avgSpeedKmh: 40,
    vehicleExamples: 'VW Polo Vivo, Suzuki Swift, Hyundai Grand i10',
    highlights: [
      'Lowest upfront ZAR fare across our fleet',
      'Fastest dispatch inside busy CBD areas',
      '4-digit PIN verification on every trip',
    ],
    image: IMAGES.hatchback,
    imageAlt: 'White BayLine Hatchback with emerald green lower trim and BayLine logo across the side doors on a dark studio backdrop',
  },
  {
    id: 'sedan',
    name: 'BayLine Sedan',
    shortName: 'Sedan',
    tagline: 'Smooth everyday comfort & boot space',
    description:
      'Clean, comfortable sedans ideal for business meetings, daily office commutes, evening outings, and trips that need a proper enclosed boot.',
    seats: '1–4 passengers',
    luggage: '3 standard bags',
    baseFare: 22,
    perKm: 8.8,
    minFare: 38,
    etaMin: 4,
    avgSpeedKmh: 38,
    vehicleExamples: 'Toyota Corolla Quest, VW Polo Sedan, Suzuki Ciaz',
    highlights: [
      'Separate lockable boot for luggage & groceries',
      'Quiet, air-conditioned cabin for longer rides',
      'Cash, bank card, or Instant EFT checkout',
    ],
    image: IMAGES.sedan,
    imageAlt: 'White BayLine Sedan with emerald green lower trim and BayLine logo across the side doors on a dark studio backdrop',
  },
  {
    id: 'suv',
    name: 'BayLine SUV 6-Seater',
    shortName: 'SUV 6-Seater',
    tagline: 'Spacious rides for groups & families',
    description:
      'Roomy 6-seater SUVs and MPVs built for families, friend groups, shopping hauls, and airport transfers across Polokwane, Johannesburg, and Cape Town.',
    seats: '1–6 passengers',
    luggage: '4–5 large bags',
    baseFare: 34,
    perKm: 11.5,
    minFare: 56,
    etaMin: 6,
    avgSpeedKmh: 36,
    vehicleExamples: 'Toyota Rumion, Suzuki Ertiga, Toyota Fortuner',
    highlights: [
      'Comfortably seats up to 6 passengers together',
      'Priority pickup at OR Tambo, Cape Town & Polokwane Airports',
      'Split one affordable fare across the whole group',
    ],
    image: IMAGES.suv,
    imageAlt: 'White BayLine XL SUV 6-Seater with emerald green lower trim and BayLine logo across the side doors on a dark studio backdrop',
  },
];

export const POPULAR_CITY_ROUTES: PopularRoute[] = [
  // Polokwane
  { id: 'plk-cbd-mall-north', city: 'polokwane', cityLabel: 'Polokwane', from: 'Polokwane CBD', to: 'Mall of the North' },
  { id: 'plk-cbd-seshego', city: 'polokwane', cityLabel: 'Polokwane', from: 'Polokwane CBD', to: 'Seshego Zone 1' },
  { id: 'plk-cbd-airport', city: 'polokwane', cityLabel: 'Polokwane', from: 'Polokwane CBD', to: 'Polokwane International Airport' },
  { id: 'plk-cbd-turfloop', city: 'polokwane', cityLabel: 'Polokwane', from: 'Polokwane CBD', to: 'University of Limpopo' },

  // Johannesburg
  { id: 'jhb-sandton-ortambo', city: 'johannesburg', cityLabel: 'Johannesburg', from: 'Sandton City', to: 'OR Tambo International Airport' },
  { id: 'jhb-cbd-soweto', city: 'johannesburg', cityLabel: 'Johannesburg', from: 'Johannesburg CBD', to: 'Soweto (Maponya Mall)' },
  { id: 'jhb-rosebank-midrand', city: 'johannesburg', cityLabel: 'Johannesburg', from: 'Rosebank Mall', to: 'Midrand (Mall of Africa)' },
  { id: 'jhb-cbd-sandton', city: 'johannesburg', cityLabel: 'Johannesburg', from: 'Johannesburg CBD', to: 'Sandton City' },

  // Cape Town
  { id: 'cpt-cbd-airport', city: 'cape-town', cityLabel: 'Cape Town', from: 'Cape Town CBD', to: 'Cape Town International Airport' },
  { id: 'cpt-cbd-waterfront', city: 'cape-town', cityLabel: 'Cape Town', from: 'Cape Town CBD', to: 'V&A Waterfront' },
  { id: 'cpt-cbd-bellville', city: 'cape-town', cityLabel: 'Cape Town', from: 'Cape Town CBD', to: 'Bellville Interchange' },
  { id: 'cpt-waterfront-claremont', city: 'cape-town', cityLabel: 'Cape Town', from: 'V&A Waterfront', to: 'Claremont (Cavendish Square)' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'payments',
    category: 'Payments',
    question: 'Which payment methods does BayLine accept?',
    answer:
      'You can pay for any BayLine Hatchback, Sedan, or SUV 6-Seater trip with South African bank cards (Visa & Mastercard), Instant EFT, BayLine Wallet credit, or cash directly to the driver. Your fare in ZAR is shown upfront before you confirm so there are never unexpected surcharges.',
  },
  {
    id: 'areas',
    category: 'Coverage',
    question: 'Where does BayLine currently operate across South Africa?',
    answer:
      'BayLine operates across Polokwane (CBD, Bendor, Seshego, Mankweng, Flora Park, and Polokwane Airport), Johannesburg (Sandton, Rosebank, Midrand, Braamfontein, Soweto, and OR Tambo International Airport), and Cape Town (CBD, V&A Waterfront, Bellville, Century City, Claremont, Khayelitsha, Mitchells Plain, and Cape Town Airport), plus regional corridors including Lebowakgomo, Mokopane, Tzaneen, and Pretoria.',
  },
  {
    id: 'fleet-difference',
    category: 'Fleet',
    question: 'What is the difference between Hatchback, Sedan, and SUV 6-Seater?',
    answer:
      'BayLine Hatchback is our most affordable everyday option for up to 4 passengers and light bags. BayLine Sedan adds a separate enclosed boot and extra comfort for business trips or longer commutes. BayLine SUV 6-Seater gives families and groups room for up to 6 passengers plus 4 to 5 large suitcases.',
  },
  {
    id: 'prdp',
    category: 'Drivers',
    question: 'What documents are required to drive with BayLine?',
    answer:
      'All BayLine drivers must hold a valid South African Driver’s License, an active Professional Driving Permit (PrDP), proof of identity, a clean criminal background clearance, and a valid vehicle license disk with roadworthy certificate. Vehicles must meet our model, cleanliness, and passenger-seat safety standards for Hatchback, Sedan, or SUV 6-Seater classes.',
  },
  {
    id: 'pin-safety',
    category: 'Safety',
    question: 'How does the 4-digit ride verification PIN work?',
    answer:
      'Every confirmed booking generates a unique 4-digit PIN inside your Passenger App. When your driver arrives, simply read the PIN to them before stepping inside — they cannot start the trip in the Driver Portal until the matching PIN is entered. This ensures you always enter the exact verified vehicle assigned to you.',
  },
  {
    id: 'android-pwa',
    category: 'App Access',
    question: 'Do I need the Google Play Store to use BayLine on Android?',
    answer:
      'No. BayLine runs directly in Chrome as a lightweight Progressive Web App that uses a fraction of the storage of traditional ride-hailing apps. Follow our 3-step Android guide to pin BayLine to your home screen for instant one-tap access, even on slower mobile data connections.',
  },
];

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function deterministicHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function findLandmark(query: string): Landmark | undefined {
  const clean = query.trim().toLowerCase();
  if (!clean) return undefined;
  return SA_LANDMARKS.find(
    (l) =>
      l.name.toLowerCase() === clean ||
      l.name.toLowerCase().includes(clean) ||
      l.area.toLowerCase().includes(clean) ||
      l.cityLabel.toLowerCase() === clean
  );
}

export function calculateFareEstimate(
  pickup: string,
  dropoff: string,
  rideId: RideTypeId
): FareEstimate {
  const option = RIDE_OPTIONS.find((r) => r.id === rideId) ?? RIDE_OPTIONS[0];
  const p = findLandmark(pickup);
  const d = findLandmark(dropoff);

  let roadKm = 7.4;

  if (pickup.trim().toLowerCase() === dropoff.trim().toLowerCase() && pickup.trim().length > 0) {
    roadKm = 1.8;
  } else if (p && d) {
    const straightKm = haversineKm(p.lat, p.lng, d.lat, d.lng);
    roadKm = Math.max(2.1, Math.round(straightKm * 1.28 * 10) / 10);
  } else {
    const seed = deterministicHash(`${pickup.trim().toLowerCase()}|${dropoff.trim().toLowerCase()}`);
    roadKm = Math.round((3.8 + (seed % 190) / 10) * 10) / 10;
  }

  const rawZar = Math.max(option.minFare, Math.round(option.baseFare + roadKm * option.perKm));
  const exactZar = Math.round(rawZar);
  const lowZar = Math.max(option.minFare, Math.floor(exactZar * 0.94));
  const highZar = Math.ceil(exactZar * 1.09);
  const durationMin = Math.max(5, Math.round((roadKm / option.avgSpeedKmh) * 60) + 3);

  return {
    distanceKm: roadKm,
    durationMin,
    etaMin: option.etaMin,
    lowZar,
    highZar,
    exactZar,
    rideId,
  };
}

export function formatZar(amount: number): string {
  return `R${Math.round(amount).toLocaleString('en-ZA')}`;
}
