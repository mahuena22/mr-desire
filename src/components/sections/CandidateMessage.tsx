"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

const CandidateMessage = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container-custom px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image with Active Voters Badge */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <Image 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop"
                alt="Candidate"
                fill
                className="object-cover"
              />
            </div>
            {/* Badge Active Voters */}
            <motion.div 
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="absolute -bottom-8 -left-8 bg-zinc-400/90 backdrop-blur-md p-8 rounded-sm shadow-xl text-white"
            >
              <div className="text-4xl font-black mb-1">520,000+</div>
              <div className="text-xs font-bold uppercase tracking-[0.2em] opacity-80">Électeurs Actifs</div>
            </motion.div>
          </div>

          {/* Right: Content */}
          <div className="lg:pl-8">
            <h2 className="text-4xl md:text-6xl font-black text-primary-dark leading-tight mb-8">
              États Mettant En Œuvre Des Mesures De Vote Sécurisées À L'avenir
            </h2>
            
            <p className="text-lg text-zinc-500 mb-12 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc lacinia, dui vitae blandit dignissim, urna ex consequat metus, in venenatis tellus lacus sit amet dolor.
            </p>

            <div className="border-t border-zinc-100 pt-12 mb-12">
              <div className="flex flex-wrap items-center justify-between gap-8">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary-red">
                    <Image 
                      src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop"
                      alt="Martin Rosser"
                      width={64}
                      height={64}
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-primary-red font-black text-xs tracking-widest uppercase mb-1">PATIENT</div>
                    <div className="text-xl font-black text-primary-dark">Martin Rosser</div>
                  </div>
                </div>
                {/* Signature Graphic */}
                <div className="italic text-4xl font-black text-primary-red/40 select-none">
                  Martin
                </div>
              </div>
            </div>

            <blockquote className="text-xl font-black text-primary-dark leading-relaxed mb-12 italic border-l-4 border-primary-red pl-6">
              « Notre Objectif Est De Vous Fournir Les Ressources Et Les Conseils Essentiels Pour Transformer Votre Idée D'entreprise En Réalité. »
            </blockquote>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center overflow-hidden rounded-md bg-[#1a1f2e] transition-all"
            >
              <span className="px-8 py-5 text-sm font-black text-white uppercase tracking-widest">
                REJOIGNEZ LA CAMPAGNE
              </span>
              <span className="bg-primary-red p-5 text-white transition-transform group-hover:translate-x-1">
                <ArrowRight size={24} strokeWidth={3} />
              </span>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CandidateMessage;
