
import React from 'react';
import { Car } from '../types';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../constants';

interface CarCardProps {
  car: Car;
}

const CarCard: React.FC<CarCardProps> = ({ car }) => {
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`${WHATSAPP_MESSAGE} ${car.name}`)}`;

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={car.image} 
          alt={car.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-blue-900 text-white px-3 py-1 rounded-full text-sm font-semibold">
          Rp {car.pricePerDay.toLocaleString('id-ID')} / hari
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-4 text-blue-900">{car.name}</h3>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center text-slate-600">
            <i className="fas fa-cog mr-2 text-blue-500"></i>
            <span>{car.transmission}</span>
          </div>
          <div className="flex items-center text-slate-600">
            <i className="fas fa-users mr-2 text-blue-500"></i>
            <span>{car.seats} Kursi</span>
          </div>
        </div>

        <a 
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center py-3 bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white font-bold rounded-xl transition-colors"
        >
          Sewa Sekarang
        </a>
      </div>
    </div>
  );
};

export default CarCard;
