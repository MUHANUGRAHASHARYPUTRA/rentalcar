
export type CarCategory = 'All' | 'SUV' | 'Sedan' | 'Luxury';

export interface CarSpecs {
  engine: string;
  acceleration: string;
  topSpeed: string;
  horsepower: string;
}

export interface Car {
  id: number;
  name: string;
  category: CarCategory;
  image: string;
  pricePerDay: number;
  transmission: 'Manual' | 'Matic';
  seats: number;
  fuel: string;
  rating: number;
  specs: CarSpecs;
  description: string;
}

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
}
