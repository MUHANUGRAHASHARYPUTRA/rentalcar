
import React from 'react';
import { motion } from 'framer-motion';

const ExperienceSection: React.FC = () => {
  const experiences = [
    { title: 'Kedatangan', img: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800' },
    { title: 'Interior Kabin', img: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=800' },
    { title: 'Perjalanan', img: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=800' },
    { title: 'Kenyamanan Elit', img: 'https://images.unsplash.com/photo-1563720223185-11003d516905?auto=format&fit=crop&q=80&w=800' }
  ];

  return (
    <section id="atmosfer" className="py-40 bg-black overflow-hidden">
      <div className="container mx-auto max-w-7xl px-6 mb-24">
        <h2 className="text-[10px] font-bold tracking-[0.5em] uppercase text-white/30 mb-8">Atmosfer</h2>
        <h3 className="text-4xl md:text-6xl font-bold tracking-tighter">Pengalaman <br />Ketenangan yang Tak Tertandingi.</h3>
      </div>
      
      <div className="flex gap-8 overflow-x-auto pb-20 px-6 no-scrollbar">
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.02 }}
            className="flex-shrink-0 w-[80vw] md:w-[450px] aspect-[4/5] rounded-[3rem] overflow-hidden relative group cursor-pointer"
          >
            <img src={exp.img} className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0" alt={exp.title} />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
            <div className="absolute bottom-12 left-12">
              <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 mb-2">Pemandangan 0{i+1}</p>
              <h4 className="text-3xl font-bold tracking-tighter">{exp.title}</h4>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
