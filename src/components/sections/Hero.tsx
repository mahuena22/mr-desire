"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-50">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1 bg-brand-blue/10 text-brand-blue font-bold rounded-full text-sm mb-6 uppercase tracking-wider">
            Vote & Support
          </span>
          <h1 className="text-5xl lg:text-7xl font-black text-brand-blue-dark leading-tight mb-6">
            BUILDING A <span className="text-brand-red">BETTER</span> FUTURE TOGETHER
          </h1>
          <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
            Our mission is to bring real change through economic empowerment, quality education, and accessible healthcare for every citizen. Join our campaign today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-brand-blue text-white font-bold rounded-md hover:bg-blue-800 transition-all shadow-lg hover:shadow-brand-blue/20">
              JOIN THE CAMPAIGN
            </button>
            <button className="px-8 py-4 bg-white text-brand-blue-dark font-bold rounded-md border-2 border-slate-200 hover:border-brand-blue transition-all">
              LEARN MORE
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative h-[600px] lg:h-[800px]"
        >
          {/* Candidate Placeholder */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-50 to-transparent z-10" />
          <div className="w-full h-full bg-slate-200 rounded-2xl overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700">
             <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-bold text-2xl">
                CANDIDATE IMAGE
             </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-red/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-brand-blue/10 rounded-full blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}
