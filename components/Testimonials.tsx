
import React from 'react';
import { motion } from 'framer-motion';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section id="testimoni" className="py-40 bg-black overflow-hidden px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-32">
          <h2 className="text-[10px] font-bold tracking-[0.5em] uppercase text-white/30 mb-8">Refleksi Klien</h2>
          <h3 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase">Kata Mereka <br />Yang Telah Bergabung.</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((testi, i) => (
            <motion.div 
              key={testi.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="glass-card p-12 md:p-20 rounded-[3rem] relative"
            >
              <i className="fas fa-quote-left absolute top-12 left-12 text-white/5 text-6xl"></i>
              <p className="text-xl md:text-2xl text-white/70 italic mb-16 leading-relaxed z-10 relative font-light">
                "{testi.content}"
              </p>
              <div className="flex items-center gap-6">
                <img src={testi.avatar} alt={testi.name} className="w-14 h-14 rounded-full border border-white/10" />
                <div>
                  <h5 className="text-lg font-bold tracking-tight">{testi.name}</h5>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-indigo-400 font-bold">{testi.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
