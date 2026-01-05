"use client";

import { motion } from "framer-motion";

const DonationBar = () => {
  return (
    <div className="bg-primary-dark py-8 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex-1">
          <div className="flex justify-between mb-3">
            <span className="text-white font-bold text-lg">We have raised $50M so far</span>
            <span className="text-primary-blue font-black text-lg">85%</span>
          </div>
          <div className="h-4 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "85%" }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="h-full bg-primary-blue"
            />
          </div>
        </div>
        <button className="bg-primary-red text-white px-12 py-4 rounded-xl font-black text-lg hover:bg-red-700 transition-all hover:scale-105 shadow-xl shadow-red-900/40 shrink-0">
          DONATE NOW
        </button>
      </div>
    </div>
  );
};

export default DonationBar;
