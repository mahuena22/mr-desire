"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?q=80&w=2070&auto=format&fit=crop')`,
        }}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
      </div>

      <div className="container-custom relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-8xl font-black text-white leading-tight mb-8 drop-shadow-2xl">
            Nous Sommes La Solution <br />
            <span className="text-white/90">Idéale Pour Un Avenir</span> <br />
            Meilleur Pour Tous.
          </h1>
          
          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
            La ville la plus dynamique du nord-est, saisissez l'opportunité d'avancer ensemble. <br className="hidden md:block" />
            Découvrez les offres d'emploi, les services, les événements et bien plus encore.
          </p>

          <div className="flex justify-center">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center overflow-hidden rounded-md bg-primary-red shadow-2xl transition-all"
            >
              <span className="px-8 py-5 text-lg font-black text-white uppercase tracking-widest">
                REJOIGNEZ LA CAMPAGNE
              </span>
              <span className="bg-white p-5 text-primary-red transition-transform group-hover:translate-x-1">
                <ArrowRight size={24} strokeWidth={3} />
              </span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Stats Bar at the bottom of Hero */}
      <div className="absolute bottom-0 left-0 w-full z-20">
        <div className="container-custom px-6 pb-12">
           <div className="grid grid-cols-1 md:grid-cols-4 bg-[#1a1f2e]/90 backdrop-blur-md border border-white/10 rounded-sm overflow-hidden shadow-2xl">
              <StatItem value={500000} label="DONS" prefix="$" suffix="k" />
              <StatItem value={730} label="BÉNÉVOLES" suffix="+" />
              <StatItem value={325} label="MISSIONS" />
              <div className="bg-primary-red flex items-center justify-center py-10 cursor-pointer hover:bg-red-700 transition-colors">
                 <motion.div
                   animate={{ y: [0, 5, 0] }}
                   transition={{ duration: 2, repeat: Infinity }}
                 >
                   <ArrowRight size={32} className="rotate-90 text-white" strokeWidth={3} />
                 </motion.div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

const StatItem = ({ value, label, prefix = "", suffix = "" }: { value: number, label: string, prefix?: string, suffix?: string }) => (
  <div className="flex flex-col items-center justify-center py-10 border-r border-white/10 last:border-r-0">
    <div className="text-4xl md:text-5xl font-black text-white mb-3">
      {prefix}{value.toLocaleString()}{suffix}
    </div>
    <div className="text-primary-red font-black text-xs tracking-[0.2em] uppercase">
      {label}
    </div>
  </div>
);

export default Hero;
