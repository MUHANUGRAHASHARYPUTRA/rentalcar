
import React from 'react';

const Contact: React.FC = () => {
  return (
    <footer id="kontak" className="pt-40 pb-20 bg-[#050505] text-white px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-40 pb-40 border-b border-white/5">
          <div>
            <h3 className="text-4xl font-bold tracking-tighter mb-8 italic text-white/80">Langganan Warta Kami.</h3>
            <p className="text-white/40 text-sm max-w-xs mb-8">Jadilah yang pertama mengetahui penambahan armada baru dan acara eksklusif anggota.</p>
            <form className="relative max-w-md group" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Alamat email Anda" 
                className="w-full bg-white/5 border-b border-white/10 py-4 pr-12 text-sm focus:outline-none focus:border-white transition-colors"
              />
              <button className="absolute right-0 bottom-4 text-white/40 group-hover:text-white transition-colors">
                <i className="fas fa-arrow-right"></i>
              </button>
            </form>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-8">Navigasi</p>
              <ul className="space-y-4 text-[11px] font-bold tracking-widest text-white/50">
                <li><a href="#daftar-mobil" className="hover:text-white transition-colors uppercase">ARMADA</a></li>
                <li><a href="#layanan" className="hover:text-white transition-colors uppercase">LAYANAN</a></li>
                <li><a href="#testimoni" className="hover:text-white transition-colors uppercase">TESTIMONI</a></li>
                <li><a href="#kontak" className="hover:text-white transition-colors uppercase">KONTAK</a></li>
              </ul>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-8">Legalitas</p>
              <ul className="space-y-4 text-[11px] font-bold tracking-widest text-white/50">
                <li><a href="#" className="hover:text-white transition-colors uppercase">PRIVASI</a></li>
                <li><a href="#" className="hover:text-white transition-colors uppercase">KUKIS</a></li>
                <li><a href="#" className="hover:text-white transition-colors uppercase">KETENTUAN</a></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-8">Sosial</p>
              <ul className="space-y-4 text-[11px] font-bold tracking-widest text-white/50">
                <li><a href="https://instagram.com" className="hover:text-white transition-colors uppercase">INSTAGRAM</a></li>
                <li><a href="https://twitter.com" className="hover:text-white transition-colors uppercase">TWITTER</a></li>
                <li><a href="https://linkedin.com" className="hover:text-white transition-colors uppercase">LINKEDIN</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-40">
          <div>
            <h3 className="text-5xl md:text-7xl font-bold tracking-tighter mb-12 uppercase">Mari Atur <br />Perjalanan Anda.</h3>
            <div className="space-y-8">
              <div className="group cursor-pointer">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/30 mb-2">Pertanyaan Umum</p>
                <p className="text-2xl font-medium group-hover:translate-x-2 transition-transform">concierge@autodrive.com</p>
              </div>
              <div className="group cursor-pointer">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/30 mb-2">Kantor Pusat</p>
                <p className="text-2xl font-medium group-hover:translate-x-2 transition-transform">Pacific Century Place, SCBD</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between">
            <p className="text-xl text-white/40 leading-relaxed max-w-sm mb-12 font-medium italic">
              "Kami percaya bahwa kemewahan sejati ditemukan dalam setiap momen kenyamanan yang tanpa cela."
            </p>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold text-white/20 tracking-[0.3em] uppercase">
          <p>© 2024 AUTODRIVE RENTAL. MENDEFINISIKAN GERAK.</p>
          <div className="flex gap-12 mt-8 md:mt-0">
            <span>TERSERTIFIKASI ISO 9001</span>
            <span>TRANSAKSI AMAN</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
