
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import CarList from './components/CarList';
import ExperienceSection from './components/ExperienceSection';
import Testimonials from './components/Testimonials';
import MapSection from './components/MapSection';
import Contact from './components/Contact';
import WhatsAppButton from './components/WhatsAppButton';

const App: React.FC = () => {
  return (
    <div className="relative selection:bg-indigo-600 selection:text-white">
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
  );
};

export default App;
