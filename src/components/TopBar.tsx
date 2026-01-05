"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from "lucide-react";

const TopBar = () => {
  return (
    <div className="bg-primary-blue py-2 px-6 md:px-12 text-white text-sm font-medium">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
        <div className="flex items-center gap-2">
          <Mail size={14} />
          <span>Contactez-nous — Nous avons déjà récolté 50M$, faites un don pour la campagne aujourd'hui !</span>
        </div>
        <Link href="#donate" className="underline hover:text-blue-100 flex items-center gap-1">
          Faire un don maintenant <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
};

export default TopBar;
