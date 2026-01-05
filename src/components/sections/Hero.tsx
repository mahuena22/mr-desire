"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="min-h-screen pt-20 flex items-center bg-zinc-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <span className="inline-block px-4 py-1.5 bg-blue-100 text-primary-blue text-sm font-bold rounded-full mb-6">
            Votez & Soutenez
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-primary-dark leading-tight mb-8">
            Nous sommes l'idéal pour un <span className="text-primary-blue">avenir plus radieux</span> pour tous
          </h1>
          <p className="text-xl text-zinc-600 mb-10 max-w-lg leading-relaxed">
            Rejoignez notre mouvement pour construire une communauté plus forte, axée sur un changement réel et un progrès durable pour tous.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-primary-blue text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
              REJOINDRE LA CAMPAGNE
            </button>
            <button className="bg-white text-primary-dark border-2 border-zinc-200 px-10 py-4 rounded-xl font-bold text-lg hover:bg-zinc-50 transition-all">
              EN SAVOIR PLUS
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative aspect-square lg:aspect-auto lg:h-[80vh]"
        >
          <div className="absolute inset-0 bg-primary-blue/10 rounded-3xl -rotate-3 translate-x-4 translate-y-4 -z-10" />
          <div className="relative h-full w-full bg-zinc-200 rounded-3xl overflow-hidden shadow-2xl">
            {/* Using a placeholder for candidate image */}
            <div className="absolute inset-0 flex items-center justify-center text-zinc-400 font-bold text-2xl bg-zinc-300">
              Candidate Image
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary-red/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-primary-blue/20 rounded-full blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
