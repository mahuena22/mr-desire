"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Image from "next/image";

const FeaturesGrid = () => {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="container-custom px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-primary-dark leading-tight">
            Politico Est Le Premier Pas Vers <br />
            Une Campagne Politique Réussie
          </h2>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Image Background */}
          <div className="relative aspect-[16/7] w-full rounded-sm overflow-hidden shadow-2xl">
            <Image 
              src="https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?q=80&w=2070&auto=format&fit=crop"
              alt="People with signs"
              fill
              className="object-cover"
            />
          </div>

          {/* Overlapping Content Box */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full md:w-1/2 h-full md:h-[110%] bg-[#1a1f2e] p-8 md:p-12 flex flex-col justify-center shadow-2xl z-10 border-y border-white/5">
            <div className="space-y-10">
              <div className="group">
                <div className="flex items-start gap-4 mb-4">
                  <div className="mt-1">
                    <Check className="text-primary-red" size={20} strokeWidth={3} />
                  </div>
                  <h3 className="text-lg md:text-xl font-black text-white uppercase tracking-wider">
                    Programmes Et Politiques Des Candidats
                  </h3>
                </div>
                <p className="text-white/60 leading-relaxed text-base md:text-lg pl-9">
                  Offrant des profils détaillés des candidats aux élections, y compris leurs positions sur les questions clés
                </p>
              </div>

              <div className="h-px bg-white/10 w-full" />

              <div className="group">
                <div className="flex items-start gap-4 mb-4">
                  <div className="mt-1">
                    <Check className="text-primary-red" size={20} strokeWidth={3} />
                  </div>
                  <h3 className="text-lg md:text-xl font-black text-white uppercase tracking-wider">
                    Partenariats Et Collaborations
                  </h3>
                </div>
                <p className="text-white/60 leading-relaxed text-base md:text-lg pl-9">
                  Établir des partenariats avec d'autres organisations, des leaders communautaires, des influenceurs et étendre leur portée
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
