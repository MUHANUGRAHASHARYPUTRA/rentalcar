
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-black">
      {/* Dynamic Ambient Background */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-indigo-900/10 rounded-full blur-[150px]"
        ></motion.div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block text-[10px] font-bold tracking-[0.5em] uppercase text-white/40 mb-8 px-4 py-2 border border-white/10 rounded-full">
            The Definition of Premium
          </span>
          <div className="mask-text overflow-hidden mb-12">
            <motion.h1 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-[12vw] md:text-[8vw] font-bold leading-[0.9] tracking-tighter"
            >
              DRIVE THE <br /> UNPARALLELED.
            </motion.h1>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="max-w-xl mx-auto mb-16"
        >
          <p className="text-sm md:text-base text-white/40 leading-relaxed font-medium uppercase tracking-widest">
            A curated collection of automotive engineering marvels, reserved for those who refuse to compromise on motion.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col sm:flex-row justify-center gap-6"
        >
          <a 
            href="#daftar-mobil" 
            className="group relative px-12 py-5 bg-white text-black font-bold rounded-full overflow-hidden transition-all active:scale-95"
          >
            <span className="relative z-10">Explore the Fleet</span>
            <div className="absolute inset-0 bg-indigo-600 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"></div>
          </a>
        </motion.div>
      </div>

      {/* Background Car Image Masked */}
      <motion.div 
        initial={{ opacity: 0, scale: 1.2 }}
        animate={{ opacity: 0.3, scale: 1 }}
        transition={{ duration: 3, delay: 0.5 }}
        className="absolute inset-0 z-[-1] overflow-hidden pointer-events-none"
      >
        <img 
          src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=2000" 
          className="w-full h-full object-cover grayscale"
          alt="Luxury car silhouette"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
      </motion.div>

      {/* Floating Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent opacity-20"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
