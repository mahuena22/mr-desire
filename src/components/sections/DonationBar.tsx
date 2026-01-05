"use client";

import { motion } from "framer-motion";

const DonationBar = () => {
  return (
    <div className="bg-primary-dark py-12 overflow-hidden relative border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-10">
          <span className="text-primary-blue font-black text-6xl md:text-8xl block mb-4">50 000 000 $</span>
          <p className="text-white/60 text-xl font-medium uppercase tracking-widest">Total des dons collectés jusqu'à présent</p>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-white/5 p-8 rounded-3xl backdrop-blur-sm">
          <div className="flex-1 w-full">
            <div className="flex justify-between mb-4">
              <span className="text-white font-bold text-lg italic">Progression de la campagne</span>
              <span className="text-primary-blue font-black text-lg">85%</span>
            </div>
            <div className="h-4 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "85%" }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="h-full bg-primary-blue shadow-[0_0_20px_rgba(37,99,235,0.5)]"
              />
            </div>
          </div>
          <button className="bg-primary-red text-white px-12 py-5 rounded-2xl font-black text-xl hover:bg-red-700 transition-all hover:scale-105 shadow-2xl shadow-red-900/40 shrink-0">
            FAIRE UN DON MAINTENANT
          </button>
        </div>
      </div>
    </div>
  );
};

export default DonationBar;
