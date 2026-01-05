"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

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

      <div className="container-custom relative z-10 text-center px-6 pb-40 md:pb-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-8xl font-black text-white leading-tight mb-8 drop-shadow-2xl">
            Nous Sommes La Solution <br />
            <span className="text-white/90">Idéale Pour Un Avenir</span> <br />
            Meilleur Pour Tous.
          </h1>
          
          <p className="text-lg md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
            La ville la plus dynamique du nord-est, saisissez l'opportunité d'avancer ensemble. <br className="hidden md:block" />
            Découvrez les offres d'emploi, les services, les événements et bien plus encore.
          </p>

          <div className="flex justify-center">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center overflow-hidden rounded-md bg-primary-red shadow-2xl transition-all"
            >
              <span className="px-6 md:px-8 py-4 md:py-5 text-sm md:text-lg font-black text-white uppercase tracking-widest">
                REJOIGNEZ LA CAMPAGNE
              </span>
              <span className="bg-white p-4 md:p-5 text-primary-red transition-transform group-hover:translate-x-1">
                <ArrowRight size={24} strokeWidth={3} />
              </span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Stats Bar at the bottom of Hero */}
      <div className="absolute bottom-0 left-0 w-full z-20">
        <div className="max-w-7xl mx-auto px-6 pb-6 md:pb-12">
           <div className="grid grid-cols-2 md:grid-cols-4 bg-[#1a1f2e]/95 backdrop-blur-md border border-white/10 rounded-sm overflow-hidden shadow-2xl">
              <StatItem value={500} label="DONS" prefix="$" suffix="k" />
              <StatItem value={730} label="BÉNÉVOLES" suffix="+" />
              <StatItem value={325} label="MISSIONS" />
              <div className="bg-primary-red flex items-center justify-center py-6 md:py-10 cursor-pointer hover:bg-red-700 transition-colors col-span-2 md:col-span-1">
                 <motion.div
                   animate={{ y: [0, 8, 0] }}
                   transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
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
  <div className="flex flex-col items-center justify-center py-6 md:py-10 border-r border-white/10 last:border-r-0">
    <div className="text-3xl md:text-6xl font-black text-white mb-2 md:mb-3">
      {prefix}<AnimatedCounter value={value} />{suffix}
    </div>
    <div className="text-primary-red font-black text-[10px] md:text-xs tracking-[0.2em] uppercase">
      {label}
    </div>
  </div>
);

export default Hero;
