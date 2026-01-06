
import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="layanan" className="py-32 bg-black px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-[10px] font-bold tracking-[0.4em] uppercase text-indigo-500 mb-6 px-4 py-1.5 bg-indigo-500/10 rounded-full w-fit">Layanan Kami</h2>
            <h3 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight">Meningkatkan Setiap <br />Detik Perjalanan Anda.</h3>
          </div>
          <p className="text-white/30 max-w-xs text-sm font-medium leading-relaxed mb-2">
            Lebih dari sekadar transportasi, kami menawarkan ekosistem kemewahan dan keandalan yang berdedikasi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`glass-card p-10 rounded-[2.5rem] group hover:bg-white/[0.05] transition-all duration-700 ${
                i === 0 || i === 3 ? 'md:col-span-7' : 'md:col-span-5'
              }`}
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-12 group-hover:bg-white group-hover:text-black transition-all duration-500 text-xl">
                <i className={`fas ${service.icon}`}></i>
              </div>
              <h4 className="text-2xl font-bold mb-4 tracking-tight">{service.title}</h4>
              <p className="text-white/40 text-sm leading-relaxed font-medium">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
