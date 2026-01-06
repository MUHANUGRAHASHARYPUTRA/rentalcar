
import React from 'react';
import { motion } from 'framer-motion';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../constants';

const WhatsAppButton: React.FC = () => {
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <motion.a
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: 'spring' }}
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-10 right-10 z-[100] bg-white text-black w-14 h-14 rounded-full flex items-center justify-center text-xl shadow-2xl hover:scale-110 active:scale-95 transition-all group"
    >
      <i className="fab fa-whatsapp"></i>
      <div className="absolute right-full mr-4 px-4 py-2 bg-black text-white text-[10px] uppercase tracking-[0.2em] font-bold rounded-full whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10 shadow-2xl">
        Obrolan Concierge
      </div>
    </motion.a>
  );
};

export default WhatsAppButton;
