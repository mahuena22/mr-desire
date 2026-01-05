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

        <div className="grid lg:grid-cols-12 gap-0 rounded-3xl overflow-hidden shadow-2xl border border-zinc-100">
          {/* Left: Features List */}
          <div className="lg:col-span-5 bg-[#1a1f2e] p-12 md:p-16 flex flex-col justify-center">
            <div className="space-y-16">
              <div className="group">
                <div className="flex items-start gap-4 mb-6">
                  <div className="mt-1 bg-primary-red/20 p-1 rounded-sm">
                    <Check className="text-primary-red" size={20} strokeWidth={3} />
                  </div>
                  <h3 className="text-xl font-black text-white uppercase tracking-wider">
                    Programmes Et Politiques Des Candidats
                  </h3>
                </div>
                <p className="text-white/60 leading-relaxed text-lg pl-10">
                  Offrant des profils détaillés des candidats aux élections, y compris leurs positions sur les questions clés
                </p>
              </div>

              <div className="group border-t border-white/10 pt-16">
                <div className="flex items-start gap-4 mb-6">
                  <div className="mt-1 bg-primary-red/20 p-1 rounded-sm">
                    <Check className="text-primary-red" size={20} strokeWidth={3} />
                  </div>
                  <h3 className="text-xl font-black text-white uppercase tracking-wider">
                    Partenariats Et Collaborations
                  </h3>
                </div>
                <p className="text-white/60 leading-relaxed text-lg pl-10">
                  Établir des partenariats avec d'autres organisations, des leaders communautaires, des influenceurs et étendre leur portée
                </p>
              </div>
            </div>
          </div>

          {/* Right: Image */}
          <div className="lg:col-span-7 relative min-h-[500px]">
            <Image 
              src="https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?q=80&w=2070&auto=format&fit=crop"
              alt="People with signs"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
