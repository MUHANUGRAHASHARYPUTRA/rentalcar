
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
    description: 'Puncak dari kemampuan yang halus, Range Rover Autobiography menawarkan pengalaman SUV mewah yang tak tertandingi dengan mesin hybrid yang canggih.',
    specs: {
      engine: '3.0L 6-Cylinder MHEV',
      acceleration: '5.8 detik (0-100 km/j)',
      topSpeed: '225 km/j',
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
    fuel: 'Elektrik',
    rating: 5.0,
    description: 'Jiwa yang dialiri listrik. Taycan Turbo S mewakili masa depan performa, memberikan akselerasi yang mendebarkan dengan emisi nol.',
    specs: {
      engine: 'Dual Electric Motors',
      acceleration: '2.8 detik (0-100 km/j)',
      topSpeed: '260 km/j',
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
    fuel: 'Bensin',
    rating: 4.9,
    description: 'Keamanan tanpa kompromi bertemu kemewahan tertinggi. 7 Series Protection dirancang untuk menjaga Anda tetap aman tanpa mengorbankan kenyamanan sedikitpun.',
    specs: {
      engine: '4.4L V8 Twin-Turbo',
      acceleration: '6.6 detik (0-100 km/j)',
      topSpeed: '210 km/j',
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
    fuel: 'Bensin',
    rating: 5.0,
    description: 'Pernyataan kemewahan eksekutif yang mutlak. S680 menghadirkan mesin V12 legendaris dan kabin yang dibuat dari material terbaik yang pernah ada.',
    specs: {
      engine: '6.0L V12 Biturbo',
      acceleration: '4.5 detik (0-100 km/j)',
      topSpeed: '250 km/j',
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
    fuel: 'Elektrik',
    rating: 4.9,
    description: 'Melampaui kecepatan. Model X Plaid adalah SUV dengan performa tertinggi yang pernah dibuat, menampilkan sistem tri-motor dan pintu falcon yang ikonik.',
    specs: {
      engine: 'Tri-Motor AWD',
      acceleration: '2.6 detik (0-100 km/j)',
      topSpeed: '262 km/j',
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
    fuel: 'Elektrik',
    rating: 4.8,
    description: 'Di mana seni bertemu aerodinamika. RS e-tron GT menggabungkan desain yang memukau dengan performa listrik yang inovatif untuk pengalaman touring terbaik.',
    specs: {
      engine: 'Dual Electric Motors',
      acceleration: '3.3 detik (0-100 km/j)',
      topSpeed: '250 km/j',
      horsepower: '637 hp'
    }
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 1,
    title: 'Kemudi Mandiri',
    description: 'Akses langsung ke unit paling prestisius kami dengan otonomi penuh di tangan Anda.',
    icon: 'fa-location-arrow',
  },
  {
    id: 2,
    title: 'Supir Eksekutif',
    description: 'Navigasi profesional dan diskrit oleh supir-supir elit yang terlatih khusus.',
    icon: 'fa-chess-king',
  },
  {
    id: 3,
    title: 'Layanan Concierge',
    description: 'Bantuan dedikasi 24/7 untuk setiap kebutuhan gaya hidup dinamis Anda.',
    icon: 'fa-shield-heart',
  },
  {
    id: 4,
    title: 'Relay VIP Global',
    description: 'Transisi mulus dari bandara ke destinasi di berbagai kota besar di Indonesia.',
    icon: 'fa-paper-plane',
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Alexander V.',
    role: 'Direktur Pelaksana',
    content: 'Perhatian terhadap detail dalam perawatan armada mereka tidak tertandingi. Ini bukan sekadar sewa; ini adalah pengalaman yang dikurasi.',
    avatar: 'https://i.pravatar.cc/150?u=alex',
  },
  {
    id: 2,
    name: 'Eleanor Sterling',
    role: 'Ekuitas Swasta',
    content: 'Layanan yang tiada banding. Supirnya tepat waktu, diskrit, dan kendaraan dalam kondisi sangat sempurna.',
    avatar: 'https://i.pravatar.cc/150?u=eleanor',
  }
];

export const WHATSAPP_NUMBER = '6285398009506';
export const WHATSAPP_MESSAGE = 'Salam AutoDrive, saya memerlukan bantuan untuk reservasi premium:';
