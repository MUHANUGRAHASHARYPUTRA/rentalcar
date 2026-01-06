
import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import CarList from './components/CarList';
import ExperienceSection from './components/ExperienceSection';
import Testimonials from './components/Testimonials';
import MapSection from './components/MapSection';
import Contact from './components/Contact';
import WhatsAppButton from './components/WhatsAppButton';
import Loader from './components/Loader';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  return (
    <div className="relative selection:bg-indigo-600 selection:text-white bg-black min-h-screen">
      <AnimatePresence mode="wait">
        {loading ? (
          <Loader key="loader" onComplete={() => setLoading(false)} />
        ) : (
          <div key="main-content">
            <Navbar />
            <main>
              <Hero />
              <Services />
              <CarList />
              <ExperienceSection />
              <Testimonials />
              <MapSection />
            </main>
            <Contact />
            <WhatsAppButton />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
