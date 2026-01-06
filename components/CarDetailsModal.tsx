
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Car } from '../types';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../constants';

interface CarDetailsModalProps {
  car: Car | null;
  onClose: () => void;
}

const CarDetailsModal: React.FC<CarDetailsModalProps> = ({ car, onClose }) => {
  if (!car) return null;

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`${WHATSAPP_MESSAGE} ${car.name}`)}`;

  const specLabels: Record<string, string> = {
    engine: 'Mesin',
    acceleration: 'Akselerasi',
    horsepower: 'Tenaga',
    topSpeed: 'Kecepatan Puncak'
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 md:p-10"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-6xl glass-card rounded-[3rem] overflow-hidden max-h-[90vh] overflow-y-auto"
        >
          <button 
            onClick={onClose}
            className="absolute top-8 right-8 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors"
          >
            <i className="fas fa-times"></i>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="h-80 lg:h-auto relative bg-neutral-900">
              <img 
                src={car.image} 
                alt={car.name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
            </div>

            <div className="p-8 md:p-16">
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.4em] mb-4 block">
                Edisi {car.category}
              </span>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">{car.name}</h2>
              
              <p className="text-white/50 text-base leading-relaxed mb-12 font-medium">
                {car.description}
              </p>

              <div className="grid grid-cols-2 gap-8 mb-16">
                {[
                  { label: specLabels.engine, val: car.specs.engine },
                  { label: specLabels.acceleration, val: car.specs.acceleration },
                  { label: specLabels.horsepower, val: car.specs.horsepower },
                  { label: specLabels.topSpeed, val: car.specs.topSpeed },
                ].map((spec, i) => (
                  <div key={i}>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-2">{spec.label}</p>
                    <p className="text-lg font-bold">{spec.val}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-6 items-center">
                <a 
                  href={waUrl}
                  target="_blank"
                  className="w-full sm:w-auto px-12 py-5 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-full hover:scale-105 transition-transform text-center"
                >
                  Pesan Sekarang
                </a>
                <div className="text-2xl font-bold tracking-tighter">
                  Rp {(car.pricePerDay / 1000000).toFixed(1)}JT <span className="text-sm text-white/30 uppercase tracking-widest ml-2">/ Hari</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CarDetailsModal;
