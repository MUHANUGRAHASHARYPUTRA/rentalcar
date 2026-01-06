
import React from 'react';
import { motion } from 'framer-motion';

const MapSection: React.FC = () => {
  return (
    <section className="py-40 bg-black px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <h2 className="text-[10px] font-bold tracking-[0.4em] uppercase text-indigo-500 mb-8">Lokasi Kami</h2>
            <h3 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight mb-10 uppercase">Proksimitas <br />Strategis.</h3>
            <p className="text-white/40 text-lg leading-relaxed font-medium mb-12">
              Terletak di jantung distrik finansial, showroom butik kami dirancang untuk konsultasi diskrit dan serah terima kendaraan premium.
            </p>
            <div className="space-y-6">
              <div className="flex gap-6 items-center">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <p className="text-sm font-semibold tracking-wide">Pacific Century Place, SCBD, Jakarta Selatan</p>
              </div>
              <div className="flex gap-6 items-center">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs">
                  <i className="fas fa-phone"></i>
                </div>
                <p className="text-sm font-semibold tracking-wide">+62 (21) 500-888-99</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 h-[500px] rounded-[3rem] overflow-hidden glass-card p-2"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.273678583489!2d106.80587271064375!3d-6.227599093735071!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f14f6b2404e1%3A0xc3f1915993510565!2sPacific%20Century%20Place!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-[2.8rem]"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
