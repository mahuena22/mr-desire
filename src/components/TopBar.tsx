"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from "lucide-react";

const TopBar = () => {
  return (
    <div className="bg-primary-blue py-2 px-6 md:px-12 text-white text-sm font-medium">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
        <div className="flex items-center gap-2">
          <Mail size={14} />
          <span>Email Us — We have raised $50M so far, Donate for the campaign today!</span>
        </div>
        <Link href="#donate" className="underline hover:text-blue-100 flex items-center gap-1">
          Donate Now <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
};

export default TopBar;
