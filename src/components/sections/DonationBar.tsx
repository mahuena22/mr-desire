"use client";

import { motion } from "framer-motion";

export default function DonationBar() {
  return (
    <div className="bg-brand-blue-dark py-10 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="text-white">
            <h3 className="text-2xl font-bold mb-2">We have raised $50M so far</h3>
            <p className="text-slate-400">Help us reach our goal for the upcoming election.</p>
          </div>
          
          <div className="flex-1 w-full max-w-2xl">
            <div className="flex justify-between text-white text-sm mb-2 font-bold">
              <span>Progress</span>
              <span>85%</span>
            </div>
            <div className="h-4 bg-slate-700 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: "85%" }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full bg-brand-red shadow-[0_0_20px_rgba(220,38,38,0.5)]" 
              />
            </div>
          </div>

          <button className="px-10 py-4 bg-brand-red text-white font-bold rounded-md hover:scale-105 transition-transform">
            Donate Now
          </button>
        </div>
      </div>
    </div>
  );
}
