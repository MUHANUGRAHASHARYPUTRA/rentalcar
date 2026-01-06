
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CARS } from '../constants';
import { CarCategory, Car } from '../types';
import CarDetailsModal from './CarDetailsModal';

const CarList: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<CarCategory>('All');
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  const filteredCars = useMemo(() => {
    return activeFilter === 'All' 
      ? CARS 
      : CARS.filter(car => car.category === activeFilter);
  }, [activeFilter]);

  const filterLabels: Record<string, string> = {
    'All': 'Semua',
    'SUV': 'SUV',
    'Sedan': 'Sedan',
    'Luxury': 'Eksklusif'
  };

  return (
    <section id="daftar-mobil" className="py-32 bg-black px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-24">
          <h2 className="text-[10px] font-bold tracking-[0.5em] uppercase text-white/30 mb-8">Koleksi Kami</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {['All', 'SUV', 'Sedan', 'Luxury'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat as CarCategory)}
                className={`px-8 py-2.5 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all ${
                  activeFilter === cat
                  ? 'bg-white text-black'
                  : 'bg-white/5 text-white/40 hover:text-white border border-white/5'
                }`}
              >
                {filterLabels[cat]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          <AnimatePresence mode="popLayout">
            {filteredCars.map((car) => (
              <motion.div
                layout
                key={car.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
                onClick={() => setSelectedCar(car)}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-neutral-900 mb-8">
                  <motion.img 
                    src={car.image} 
                    alt={car.name} 
                    className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                  <div className="absolute top-8 right-8 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-bold tracking-widest text-white border border-white/10">
                    IDR {(car.pricePerDay / 1000000).toFixed(1)}JT / HARI
                  </div>
                  
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="px-6 py-2 bg-white text-black text-[10px] uppercase tracking-widest font-bold rounded-full">
                      Lihat Detail
                    </span>
                  </div>
                </div>

                <div className="px-2">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-2">{car.category} Edition</p>
                      <h4 className="text-2xl font-bold tracking-tighter group-hover:text-indigo-400 transition-colors">{car.name}</h4>
                    </div>
                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                      <i className="fas fa-arrow-right -rotate-45 group-hover:rotate-0 transition-transform"></i>
                    </div>
                  </div>
                  <div className="mt-6 flex gap-6 text-[10px] font-bold text-white/20 uppercase tracking-[0.1em]">
                    <span>{car.transmission}</span>
                    <span>{car.seats} Kursi</span>
                    <span>{car.fuel}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <CarDetailsModal car={selectedCar} onClose={() => setSelectedCar(null)} />
      </div>
    </section>
  );
};

export default CarList;
