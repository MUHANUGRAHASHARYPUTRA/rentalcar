
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Armada', href: '#daftar-mobil' },
    { name: 'Layanan', href: '#layanan' },
    { name: 'Atmosfer', href: '#atmosfer' },
    { name: 'Testimoni', href: '#testimoni' }
  ];

  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed w-full z-[100] px-6 py-8 pointer-events-none"
    >
      <div className={`max-w-5xl mx-auto flex justify-between items-center px-8 py-3 rounded-full transition-all duration-700 pointer-events-auto ${
        scrolled 
        ? 'bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl' 
        : 'bg-transparent'
      }`}>
        <a href="#" className="text-xl font-bold tracking-tighter flex items-center group">
          <span className="w-8 h-8 bg-white text-black rounded-full flex items-center justify-center mr-3 text-xs group-hover:rotate-12 transition-transform">AD</span>
          AutoDrive
        </a>

        <div className="hidden md:flex items-center space-x-10">
          {menuItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href}
              className="text-[10px] uppercase tracking-[0.2em] font-semibold text-white/50 hover:text-white transition-colors"
            >
              {item.name}
            </a>
          ))}
          <a href="#kontak" className="px-6 py-2 bg-white text-black text-[10px] uppercase tracking-[0.1em] font-bold rounded-full hover:scale-105 transition-transform active:scale-95">
            Reservasi
          </a>
        </div>

        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="w-5 h-[2px] bg-white mb-1.5"></div>
          <div className="w-3 h-[2px] bg-white"></div>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-xl z-[101] flex flex-col items-center justify-center space-y-12 pointer-events-auto"
          >
            <button onClick={() => setIsOpen(false)} className="absolute top-10 right-10 text-white text-2xl">
              <i className="fas fa-times"></i>
            </button>
            {menuItems.map((item) => (
              <a 
                key={item.name} 
                href={item.href}
                className="text-4xl font-light tracking-tight hover:text-white/50 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <a 
              href="#kontak" 
              className="text-4xl font-light tracking-tight hover:text-white/50 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Kontak
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
