
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-black">
      {/* Background Media Container */}
      <div className="absolute inset-0 z-0">
        {/* Subtle Ambient Video Background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-40 grayscale scale-105"
        >
          <source src="https://player.vimeo.com/external/371433846.sd.mp4?s=236da2fc3c4a12ce143c5819fa2c79b6893132bc&profile_id=139&oauth2_token_id=57447761" type="video/mp4" />
        </video>
        
        {/* Complex Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80"></div>
        
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[1000px] h-[1000px] bg-indigo-900/20 rounded-full blur-[180px]"
        ></motion.div>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block text-[10px] font-bold tracking-[0.5em] uppercase text-white/50 mb-10 px-6 py-2 border border-white/10 rounded-full backdrop-blur-md">
            The Art of Prestigious Motion
          </span>
          <div className="mask-text overflow-hidden mb-12">
            <motion.h1 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-[14vw] md:text-[9vw] font-bold leading-[0.85] tracking-tighter uppercase"
            >
              KENDARAI <br /> KEUNGGULAN.
            </motion.h1>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.2 }}
          className="max-w-xl mx-auto mb-16"
        >
          <p className="text-[10px] md:text-[11px] text-white/40 leading-loose font-bold uppercase tracking-[0.4em]">
            Kurasi mahakarya otomotif untuk individu yang mengapresiasi setiap detik kenyamanan dalam perjalanan.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="flex flex-col sm:flex-row justify-center gap-6"
        >
          <a 
            href="#daftar-mobil" 
            className="group relative px-14 py-6 bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] rounded-full overflow-hidden transition-all active:scale-95 shadow-2xl"
          >
            <span className="relative z-10">Jelajahi Armada</span>
            <div className="absolute inset-0 bg-indigo-600 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700 ease-[0.76, 0, 0.24, 1]"></div>
          </a>
          <a 
            href="#atmosfer" 
            className="px-14 py-6 border border-white/10 hover:border-white/40 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-full transition-all active:scale-95"
          >
            Lihat Atmosfer
          </a>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[8px] uppercase tracking-[0.5em] text-white/20 font-bold rotate-90 origin-left ml-2">Scroll</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-white/40 to-transparent opacity-20"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
