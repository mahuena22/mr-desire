"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

import TopBar from "./TopBar";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Accueil", href: "/", dropdown: ["Accueil Un", "Accueil Deux", "Accueil Trois"] },
    { name: "À Propos", href: "#about", dropdown: ["À Propos 1", "À Propos 2", "À Propos 3"] },
    { name: "Pages", href: "#pages", dropdown: ["FAQ", "Communauté", "Équipe", "Événements", "Problèmes", "Donation"] },
    { name: "Actualités", href: "#blog", dropdown: ["Blog 1", "Blog 2", "Blog 3"] },
    { name: "Contact", href: "#contact", dropdown: ["Contact 1", "Contact 2", "Contact 3"] },
  ];

  return (
    <div className="fixed top-0 w-full z-50">
      <TopBar />
      <nav
        className={cn(
          "w-full transition-all duration-300 border-b border-white/10",
          scrolled ? "bg-white shadow-md py-4 text-primary-dark" : "bg-white/95 backdrop-blur-md py-6 text-primary-dark"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-primary-dark">
            CANDIDATE<span className="text-primary-blue">2026</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium hover:text-primary-blue transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <button className="bg-primary-blue text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200">
              Donner Maintenant
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="lg:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden absolute top-full left-0 w-full bg-white border-t p-6 shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium"
                >
                  {link.name}
                </Link>
              ))}
              <button className="bg-primary-blue text-white w-full py-4 rounded-xl font-bold">
                Donate Now
              </button>
            </div>
          </motion.div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
