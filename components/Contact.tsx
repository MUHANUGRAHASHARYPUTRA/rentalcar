
import React from 'react';

const Contact: React.FC = () => {
  return (
    <footer id="kontak" className="pt-40 pb-20 bg-[#050505] text-white px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Newsletter Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-40 pb-40 border-b border-white/5">
          <div>
            <h3 className="text-4xl font-bold tracking-tighter mb-8 italic text-white/80">Subscribe to The Pulse.</h3>
            <p className="text-white/40 text-sm max-w-xs mb-8">Be the first to know about new fleet additions and exclusive member events.</p>
            <form className="relative max-w-md group" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-white/5 border-b border-white/10 py-4 pr-12 text-sm focus:outline-none focus:border-white transition-colors"
              />
              <button className="absolute right-0 bottom-4 text-white/40 group-hover:text-white transition-colors">
                <i className="fas fa-arrow-right"></i>
              </button>
            </form>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-8">Sitemap</p>
              <ul className="space-y-4 text-xs font-bold tracking-widest text-white/50">
                <li><a href="#" className="hover:text-white transition-colors">ARMADA</a></li>
                <li><a href="#" className="hover:text-white transition-colors">SERVICES</a></li>
                <li><a href="#" className="hover:text-white transition-colors">INVESTORS</a></li>
                <li><a href="#" className="hover:text-white transition-colors">CAREERS</a></li>
              </ul>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-8">Legal</p>
              <ul className="space-y-4 text-xs font-bold tracking-widest text-white/50">
                <li><a href="#" className="hover:text-white transition-colors">PRIVACY</a></li>
                <li><a href="#" className="hover:text-white transition-colors">COOKIES</a></li>
                <li><a href="#" className="hover:text-white transition-colors">TERMS</a></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-8">Social</p>
              <ul className="space-y-4 text-xs font-bold tracking-widest text-white/50">
                <li><a href="#" className="hover:text-white transition-colors">INSTAGRAM</a></li>
                <li><a href="#" className="hover:text-white transition-colors">TWITTER</a></li>
                <li><a href="#" className="hover:text-white transition-colors">LINKEDIN</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-40">
          <div>
            <h3 className="text-5xl md:text-7xl font-bold tracking-tighter mb-12">Let's coordinate <br />your next move.</h3>
            <div className="space-y-8">
              <div className="group cursor-pointer">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/30 mb-2">Inquiries</p>
                <p className="text-2xl font-medium group-hover:translate-x-2 transition-transform">concierge@autodrive.com</p>
              </div>
              <div className="group cursor-pointer">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/30 mb-2">Headquarters</p>
                <p className="text-2xl font-medium group-hover:translate-x-2 transition-transform">Pacific Century Place, SCBD</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between">
            <p className="text-xl text-white/40 leading-relaxed max-w-sm mb-12 font-medium italic">
              "We believe that true luxury is found in the moments of total seamlessness."
            </p>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold text-white/20 tracking-[0.3em] uppercase">
          <p>© 2024 AUTODRIVE RENTAL. DEFINING MOTION.</p>
          <div className="flex gap-12 mt-8 md:mt-0">
            <span>ISO 9001 CERTIFIED</span>
            <span>SECURE TRANSACTION</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
