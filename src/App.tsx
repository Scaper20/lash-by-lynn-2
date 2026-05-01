import { ArrowRight, ChevronRight, Menu } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

const particlesOptions = Array.from({ length: 40 }).map(() => ({
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  size: Math.random() * 3 + 1.5,
  duration: Math.random() * 20 + 15,
  delay: Math.random() * 5,
  xMove: (Math.random() - 0.5) * 150,
  yMove: (Math.random() - 0.5) * 150,
}));

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.4, 0, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="bg-[#161616] font-sans selection:bg-[#f96315] selection:text-white text-white overflow-x-hidden">
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed inset-0 z-50 bg-[#161616] flex flex-col items-center justify-center space-y-8 lg:hidden"
        >
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-8 right-6 text-zinc-400 hover:text-white"
          >
            Close
          </button>
          <a href="#" className="text-2xl font-serif text-[#fcd0b9] hover:text-white transition-colors" onClick={() => setIsMobileMenuOpen(false)}>About</a>
          <a href="#" className="text-2xl font-serif text-[#fcd0b9] hover:text-white transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Services</a>
          <a href="#" className="text-2xl font-serif text-[#fcd0b9] hover:text-white transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Gallery</a>
          <a href="#" className="text-2xl font-serif text-[#fcd0b9] hover:text-white transition-colors" onClick={() => setIsMobileMenuOpen(false)}>FAQ</a>
        </motion.div>
      )}

      {/* Hero Section */}
      <div className="relative overflow-hidden flex flex-col min-h-screen">
      {/* Background Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particlesOptions.map((p, i) => (
          <motion.div
            key={i}
            className="absolute bg-white rounded-full opacity-[0.2]"
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
            }}
            animate={{
              x: [0, p.xMove, -p.xMove, 0],
              y: [0, p.yMove, -p.yMove, 0],
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Header */}
      <motion.header 
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 flex items-center justify-between px-6 md:px-12 py-8 max-w-screen-2xl mx-auto w-full gap-6"
      >
        <div className="font-serif text-xl sm:text-[1.35rem] text-[#3b3b3b]">
          Lashbylynn
        </div>
        
        <nav className="hidden lg:flex space-x-10 text-[#4a4a4a] text-[13px] font-semibold tracking-wide">
          <a href="#" className="hover:text-zinc-300 transition-colors">About</a>
          <a href="#" className="hover:text-zinc-300 transition-colors">Services</a>
          <a href="#" className="hover:text-zinc-300 transition-colors">Gallery</a>
          <a href="#" className="hover:text-zinc-300 transition-colors">FAQ</a>
        </nav>
        
        <div className="flex items-center gap-4">
          <button className="hidden sm:flex items-center space-x-2 bg-[#fcd0b9] text-[#da4b10] px-6 py-3 rounded-full text-[11px] font-bold tracking-wider hover:bg-[#fad8c7] transition-all hover:scale-105 active:scale-95 cursor-pointer">
            <span>BOOK APPOINTMENT</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
          </button>
          
          <button 
            className="lg:hidden text-[#4a4a4a] hover:text-white"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </motion.header>

      {/* Hero Content */}
      <main className="relative z-10 flex-grow flex flex-col items-center pt-8 md:pt-16 px-4">
        {/* Intentionally dark text on dark background to recreate the debossed/shadowy aesthetic */}
        <motion.h1 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="text-center font-serif leading-[1.05] tracking-tight flex flex-col items-center"
        >
          <motion.span variants={fadeInUp} className="block text-[#050505] text-5xl sm:text-7xl md:text-[8rem] lg:text-[9.5rem]">
            Elevate your style
          </motion.span>
          <motion.span variants={fadeInUp} className="block text-[#050505] text-5xl sm:text-7xl md:text-[8rem] lg:text-[9.5rem] flex items-center gap-3 sm:gap-4 md:gap-8 mt-2 md:mt-0">
            in <span className="text-[#f96315] italic font-medium">Lashbylynn</span>
          </motion.span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-[#4a4a4a] text-center mt-8 md:mt-12 max-w-lg text-[13px] md:text-[15px] leading-snug"
        >
          Premium nail care, lash extensions, and waxing services.<br className="hidden sm:block" />
          Experience the artistry at Lashbylynn.
        </motion.p>

        <motion.button 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-8 md:mt-12 flex items-center space-x-1 text-white text-[13px] font-bold tracking-wide hover:text-[#f96315] transition-colors group cursor-pointer"
        >
          <span>View Services</span>
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
        </motion.button>
      </main>

      {/* Arches Section */}
      <div className="relative z-0 h-[200px] sm:h-[350px] md:h-[450px] lg:h-[550px] w-full mt-12 md:mt-16 flex justify-center items-end gap-2 sm:gap-4 md:gap-8 lg:gap-16 overflow-hidden max-w-[1400px] mx-auto px-2 sm:px-4">
        {/* Left Arch - Nail Care */}
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.4, 0, 1] }}
          className="w-28 sm:w-56 md:w-72 lg:w-[350px] h-[160px] sm:h-[300px] md:h-[380px] lg:h-[480px] rounded-t-[300px] overflow-hidden translate-y-4 md:translate-y-12"
        >
          <img 
            src="https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=800&auto=format&fit=crop" 
            alt="Nail Care" 
            className="w-full h-full object-cover object-center grayscale-[20%] hover:scale-105 transition-transform duration-700" 
          />
        </motion.div>

        {/* Center Arch - Lash */}
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.4, 0, 1] }}
          className="w-36 sm:w-64 md:w-80 lg:w-[420px] h-[200px] sm:h-[350px] md:h-[450px] lg:h-[550px] rounded-t-[300px] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] z-10 relative"
        >
          <img 
            src="https://i.pinimg.com/736x/97/4a/9b/974a9b3b4144295b52ad09e7364b3401.jpg" 
            alt="Lash Services" 
            className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700" 
          />
        </motion.div>

        {/* Right Arch - Portrait */}
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.25, 0.4, 0, 1] }}
          className="w-28 sm:w-56 md:w-72 lg:w-[350px] h-[160px] sm:h-[300px] md:h-[380px] lg:h-[480px] rounded-t-[300px] overflow-hidden translate-y-4 md:translate-y-12"
        >
          <img 
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop" 
            alt="Studio Portrait" 
            className="w-full h-full object-cover object-center grayscale-[20%] hover:scale-105 transition-transform duration-700" 
          />
        </motion.div>
      </div>
      </div>

      {/* About Section */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="py-24 md:py-32 px-6 md:px-12 max-w-screen-xl mx-auto w-full flex flex-col items-center text-center"
      >
        <motion.h2 variants={fadeInUp} className="font-serif text-4xl md:text-5xl lg:text-7xl text-[#fcd0b9] mb-6 md:mb-8">
          The Art of Detail
        </motion.h2>
        <motion.p variants={fadeInUp} className="text-zinc-400 max-w-2xl text-[14px] md:text-[16px] leading-relaxed mb-10 md:mb-12">
          At Lashbylynn, we believe that beauty lies in the intricate details. Our highly trained specialists bring a meticulous eye and a delicate touch to every service, offering a sanctuary of refined elegance where your natural allure is elevated and celebrated.
        </motion.p>
        <motion.div 
          initial={{ height: 0 }}
          whileInView={{ height: 96 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="w-[1px] bg-gradient-to-b from-[#f96315] to-transparent mb-12"
        ></motion.div>
      </motion.section>

      {/* Services Section */}
      <section className="py-20 md:py-24 px-6 md:px-12 bg-[#121212] w-full">
        <div className="max-w-screen-2xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-[#e5e5e5] text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase mb-10 md:mb-16 border-b border-zinc-800 pb-4"
          >
            Our Services
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {/* Service 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden rounded-lg aspect-[3/4] mb-6 shadow-xl relative mt-0 md:mt-0">
                <img src="https://i.pinimg.com/736x/97/4a/9b/974a9b3b4144295b52ad09e7364b3401.jpg" alt="Lash Extensions" className="w-full h-full object-cover grayscale-[40%] group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-serif text-xl sm:text-2xl text-[#fcd0b9]">Lash Extensions</h3>
                <span className="text-zinc-500 text-xs sm:text-sm">From $120</span>
              </div>
              <p className="text-zinc-400 text-[12px] sm:text-[13px] leading-relaxed">
                Classic, Hybrid, and Volume sets expertly applied for a flawless, customized flutter.
              </p>
            </motion.div>

            {/* Service 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden rounded-lg aspect-[3/4] mb-6 shadow-xl relative mt-0 md:mt-12 lg:mt-24">
                 <img src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800" alt="Nail Artistry" className="w-full h-full object-cover grayscale-[40%] group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700" />
                 <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-serif text-xl sm:text-2xl text-[#fcd0b9]">Nail Artistry</h3>
                <span className="text-zinc-500 text-xs sm:text-sm">From $65</span>
              </div>
              <p className="text-zinc-400 text-[12px] sm:text-[13px] leading-relaxed">
                Luxurious gel manicures, structured overlays, and intricate nail art using premium non-toxic products.
              </p>
            </motion.div>

            {/* Service 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden rounded-lg aspect-[3/4] mb-6 shadow-xl relative mt-0 md:mt-0 lg:mt-0">
                 <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800" alt="Skin & Brows" className="w-full h-full object-cover grayscale-[40%] group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700" />
                 <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-serif text-xl sm:text-2xl text-[#fcd0b9]">Skin & Brows</h3>
                <span className="text-zinc-500 text-xs sm:text-sm">From $35</span>
              </div>
              <p className="text-zinc-400 text-[12px] sm:text-[13px] leading-relaxed">
                Precision brow shaping, lamination, and gentle face/body waxing for incredibly smooth results.
              </p>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full flex justify-center mt-16 md:mt-20"
          >
            <button className="flex items-center space-x-2 border border-[#f96315] text-[#fcd0b9] px-8 py-4 rounded-full text-[11px] sm:text-[12px] font-bold tracking-wider hover:bg-[#f96315] hover:text-white transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer">
              <span>VIEW FULL MENU</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Gallery / Instagram Section */}
      <section className="py-24 md:py-32 px-4 w-full bg-[#161616] overflow-hidden">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-serif text-3xl sm:text-4xl lg:text-5xl text-[#e5e5e5] mb-12 md:mb-16"
        >
          @lashbylynn
        </motion.h2>
        
        {/* Simple horizontal scroll */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex overflow-x-auto gap-4 pb-8 snap-x hover:cursor-grab active:cursor-grabbing hide-scrollbar px-6 md:px-12 w-full max-w-screen-2xl mx-auto"
        >
          {[
            "https://images.unsplash.com/photo-1512412046876-f386342eddb3?auto=format&fit=crop&q=80&w=600",
            "https://i.pinimg.com/1200x/b3/d8/cc/b3d8cc2114cf6890e9d00113db79f3fb.jpg",
            "https://i.pinimg.com/1200x/b3/d8/cc/b3d8cc2114cf6890e9d00113db79f3fb.jpg",
            "https://i.pinimg.com/1200x/b3/d8/cc/b3d8cc2114cf6890e9d00113db79f3fb.jpg",
            "https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&q=80&w=600"
          ].map((src, idx) => (
             <div key={idx} className="shrink-0 w-56 sm:w-64 md:w-80 aspect-square snap-center rounded-lg overflow-hidden group">
               <img src={src} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" alt={`Social content ${idx + 1}`} />
             </div>
          ))}
        </motion.div>
      </section>

      {/* Footer / CTA */}
      <footer className="bg-[#0f0f0f] pt-24 md:pt-32 pb-12 px-6 md:px-12 w-full border-t border-zinc-800">
        <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12 md:gap-16 mb-20 md:mb-24">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl text-[#fcd0b9] leading-[1.1] mb-8">
              Ready for a<br/> transformation?
            </h2>
            <button className="flex items-center space-x-2 bg-[#fcd0b9] text-[#da4b10] px-6 sm:px-8 py-4 rounded-full text-[11px] sm:text-[12px] font-bold tracking-wider hover:bg-[#fad8c7] transition-all hover:scale-105 active:scale-95 cursor-pointer">
              <span>BOOK YOUR APPOINTMENT</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-10 sm:gap-16 text-[13px] text-zinc-500"
          >
            <div className="flex flex-col space-y-3">
              <span className="text-zinc-300 font-bold tracking-wider uppercase mb-1 sm:mb-2 text-[11px] sm:text-[13px]">Visit Us</span>
              <p>123 Luxury Ave, Suite 100<br/>Miami, FL 33101</p>
              <p className="mt-2 text-zinc-400">hello@lashbylynn.com<br/>(305) 555-0198</p>
            </div>
            
            <div className="flex flex-col space-y-3">
              <span className="text-zinc-300 font-bold tracking-wider uppercase mb-1 sm:mb-2 text-[11px] sm:text-[13px]">Hours</span>
              <p>Tue - Fri: 10am - 7pm<br/>Sat: 9am - 5pm<br/>Sun - Mon: Closed</p>
            </div>
          </motion.div>

        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-screen-2xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center text-zinc-600 text-[10px] sm:text-[11px] uppercase tracking-wider border-t border-zinc-800 pt-8 gap-6"
        >
          <span>&copy; {new Date().getFullYear()} Lashbylynn. All rights reserved.</span>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-zinc-300 transition-colors">Instagram</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">TikTok</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">Facebook</a>
          </div>
        </motion.div>
      </footer>
    </div>
  );
}

