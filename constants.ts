
import { Car, ServiceItem, Testimonial } from './types';

export const CARS: Car[] = [
  {
    id: 1,
    name: 'Range Rover Autobiography',
    category: 'SUV',
    image: 'https://images.unsplash.com/photo-1606148301585-6a053c1538fc?auto=format&fit=crop&q=80&w=1200',
    pricePerDay: 4500000,
    transmission: 'Matic',
    seats: 5,
    fuel: 'Hybrid',
    rating: 5.0,
    description: 'The pinnacle of refined capability, the Range Rover Autobiography offers an unparalleled luxury SUV experience with a sophisticated hybrid powertrain.',
    specs: {
      engine: '3.0L 6-Cylinder MHEV',
      acceleration: '5.8s (0-100 km/h)',
      topSpeed: '225 km/h',
      horsepower: '395 hp'
    }
  },
  {
    id: 2,
    name: 'Porsche Taycan Turbo S',
    category: 'Luxury',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200',
    pricePerDay: 7200000,
    transmission: 'Matic',
    seats: 4,
    fuel: 'Electric',
    rating: 5.0,
    description: 'The soul, electrified. The Taycan Turbo S represents the future of performance, delivering soul-stirring acceleration and zero emissions.',
    specs: {
      engine: 'Dual Electric Motors',
      acceleration: '2.8s (0-100 km/h)',
      topSpeed: '260 km/h',
      horsepower: '750 hp'
    }
  },
  {
    id: 3,
    name: 'BMW 7 Series Protection',
    category: 'Sedan',
    image: 'https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&q=80&w=1200',
    pricePerDay: 5800000,
    transmission: 'Matic',
    seats: 4,
    fuel: 'Petrol',
    rating: 4.9,
    description: 'Uncompromising security meets ultimate luxury. The 7 Series Protection is engineered to keep you safe without sacrificing a single drop of comfort.',
    specs: {
      engine: '4.4L V8 Twin-Turbo',
      acceleration: '6.6s (0-100 km/h)',
      topSpeed: '210 km/h',
      horsepower: '530 hp'
    }
  },
  {
    id: 4,
    name: 'Mercedes-Maybach S680',
    category: 'Luxury',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1200',
    pricePerDay: 8900000,
    transmission: 'Matic',
    seats: 4,
    fuel: 'Petrol',
    rating: 5.0,
    description: 'The ultimate statement of executive luxury. The S680 features a legendary V12 engine and a cabin crafted from the finest materials known to man.',
    specs: {
      engine: '6.0L V12 Biturbo',
      acceleration: '4.5s (0-100 km/h)',
      topSpeed: '250 km/h',
      horsepower: '621 hp'
    }
  },
  {
    id: 5,
    name: 'Tesla Model X Plaid',
    category: 'SUV',
    image: 'https://images.unsplash.com/photo-1536700503339-1e4b06520771?auto=format&fit=crop&q=80&w=1200',
    pricePerDay: 3800000,
    transmission: 'Matic',
    seats: 6,
    fuel: 'Electric',
    rating: 4.9,
    description: 'Beyond ludicrous. The Model X Plaid is the highest performing SUV ever built, featuring a tri-motor system and iconic falcon wing doors.',
    specs: {
      engine: 'Tri-Motor AWD',
      acceleration: '2.6s (0-100 km/h)',
      topSpeed: '262 km/h',
      horsepower: '1,020 hp'
    }
  },
  {
    id: 6,
    name: 'Audi RS e-tron GT',
    category: 'Luxury',
    image: 'https://images.unsplash.com/photo-1610647752706-3bb12232b3ab?auto=format&fit=crop&q=80&w=1200',
    pricePerDay: 4200000,
    transmission: 'Matic',
    seats: 4,
    fuel: 'Electric',
    rating: 4.8,
    description: 'Where art meets aerodynamics. The RS e-tron GT combines breathtaking design with innovative electric performance for a grand touring experience.',
    specs: {
      engine: 'Dual Electric Motors',
      acceleration: '3.3s (0-100 km/h)',
      topSpeed: '250 km/h',
      horsepower: '637 hp'
    }
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 1,
    title: 'Self-Guided Mastery',
    description: 'Direct access to our most prestigious units with total autonomy.',
    icon: 'fa-location-arrow',
  },
  {
    id: 2,
    title: 'Executive Chauffeur',
    description: 'Discreet, professional navigation by elite-trained chauffeurs.',
    icon: 'fa-chess-king',
  },
  {
    id: 3,
    title: 'Bespoke Concierge',
    description: '24/7 dedicated assistance for your dynamic lifestyle requirements.',
    icon: 'fa-shield-heart',
  },
  {
    id: 4,
    title: 'Global VIP Relay',
    description: 'Seamless airport-to-destination transitions across major cities.',
    icon: 'fa-paper-plane',
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Alexander V.',
    role: 'Managing Director',
    content: 'The attention to detail in their fleet maintenance is unprecedented. It is not just a rental; it is a curated experience.',
    avatar: 'https://i.pravatar.cc/150?u=alex',
  },
  {
    id: 2,
    name: 'Eleanor Sterling',
    role: 'Private Equity',
    content: 'Incomparable service. The chauffeur was punctual, discreet, and the vehicle was in pristine condition.',
    avatar: 'https://i.pravatar.cc/150?u=eleanor',
  }
];

export const WHATSAPP_NUMBER = '6285398009506';
export const WHATSAPP_MESSAGE = 'Greetings AutoDrive, I require assistance with a premium reservation:';
