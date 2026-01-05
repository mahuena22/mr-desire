"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import DonationBar from "@/components/sections/DonationBar";
import { motion } from "framer-motion";
import { DollarSign, Users, Flag, CheckCircle, Briefcase, Heart, ShieldCheck, Calendar, ArrowRight, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Vote } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const stats = [
  { icon: <DollarSign className="w-10 h-10 text-primary-blue" />, label: "Dons Collectés", value: 50000000, suffix: "$" },
  { icon: <Users className="w-10 h-10 text-primary-blue" />, label: "Bénévoles", value: 250000, suffix: "+" },
  { icon: <Flag className="w-10 h-10 text-primary-blue" />, label: "Missions", value: 1200, suffix: "+" },
  { icon: <CheckCircle className="w-10 h-10 text-primary-blue" />, label: "Projets Réalisés", value: 850, suffix: "+" },
];

const priorities = [
  { icon: <Briefcase className="w-10 h-10" />, title: "Plateformes & Politiques", desc: "Notre feuille de route complète pour le progrès national et le développement local." },
  { icon: <Users className="w-10 h-10" />, title: "Partenariats & Collaborations", desc: "Travailler ensemble avec les leaders communautaires pour une croissance unifiée." },
  { icon: <ShieldCheck className="w-10 h-10" />, title: "Justice Sociale", desc: "Assurer l'égalité, l'équité et la justice pour chaque membre de notre société." },
  { icon: <Heart className="w-10 h-10" />, title: "Lutte pour les Droits", desc: "Protéger les libertés individuelles et plaider pour les plus vulnérables." },
];

const blogPosts = [
  { date: "24 Oct 2025", title: "Nouveau Plan Économique Révélé", image: "Mise à jour Éco", excerpt: "Détails sur la façon dont nous prévoyons de revitaliser le secteur industriel local..." },
  { date: "20 Oct 2025", title: "Initiative L'Éducation d'Abord", image: "Visite d'École", excerpt: "Une visite au collège communautaire pour discuter de la formation professionnelle..." },
  { date: "15 Oct 2025", title: "Rassemblement Santé pour Tous", image: "Photo de Manifestation", excerpt: "Des milliers de personnes se sont rassemblées pour soutenir la nouvelle politique de santé..." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <DonationBar />

      {/* Stats Section */}
      <section className="py-20 bg-zinc-50 border-y border-zinc-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-3xl shadow-xl shadow-zinc-200/50 border border-zinc-100 text-center flex flex-col items-center"
            >
              <div className="mb-6 bg-zinc-50 p-4 rounded-2xl">{stat.icon}</div>
              <h3 className="text-4xl font-black text-primary-dark mb-2">
                <AnimatedCounter value={stat.value} />
                {stat.suffix}
              </h3>
              <p className="text-zinc-500 font-bold uppercase tracking-wider text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Priorities Section */}
      <section id="issues" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <span className="text-primary-blue font-bold uppercase tracking-widest text-sm">Ce que nous défendons</span>
            <h2 className="text-4xl md:text-5xl font-black text-primary-dark mt-4">Nos Principales Priorités</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {priorities.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="group p-10 rounded-3xl border border-zinc-100 hover:border-primary-blue hover:bg-blue-50/30 transition-all cursor-default"
              >
                <div className="text-primary-blue mb-6 group-hover:scale-110 transition-transform">{item.icon}</div>
                <h3 className="text-xl font-bold text-primary-dark mb-4">{item.title}</h3>
                <p className="text-zinc-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative aspect-[4/5] bg-zinc-200 rounded-3xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 flex items-center justify-center text-zinc-400 font-bold bg-zinc-300">
              Candidate Message Image
            </div>
          </div>
          <div>
            <span className="text-primary-red font-bold uppercase tracking-widest text-sm">Un message du candidat</span>
            <h2 className="text-4xl md:text-5xl font-black text-primary-dark mt-4 mb-8">Ensemble, nous pouvons changer la direction de notre nation.</h2>
            <div className="space-y-6 text-lg text-zinc-600 leading-relaxed">
              <p>
                "Mes chers concitoyens, nous nous trouvons à un carrefour critique. Les décisions que nous prenons aujourd'hui résonneront pendant des générations. Je me présente non pas pour un gain personnel, mais parce que je crois au potentiel inexploité de nos communautés."
              </p>
              <p>
                "Notre plateforme est construite en vous écoutant — les parents, les travailleurs, les étudiants et les seniors qui font la grandeur de ce pays. Nous avons un plan qui apporte des résultats réels et mesurables."
              </p>
            </div>
            <div className="mt-10 pt-10 border-t border-zinc-200">
              <h4 className="text-2xl font-black text-primary-dark italic">NOM DU CANDIDAT</h4>
              <p className="text-primary-blue font-bold mt-1">Mouvement pour le Changement</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary-blue relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8">Rejoignez-nous pour construire un avenir meilleur</h2>
          <p className="text-xl text-blue-100 mb-12">Chaque main compte. Chaque voix importe. Faites partie du mouvement qui façonne notre avenir.</p>
          <button className="bg-white text-primary-blue px-12 py-5 rounded-2xl font-black text-xl hover:bg-zinc-100 transition-all shadow-2xl shadow-blue-900/40">
            DEVENIR BÉNÉVOLE
          </button>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-primary-blue font-bold uppercase tracking-widest text-sm">Mises à jour</span>
              <h2 className="text-4xl md:text-5xl font-black text-primary-dark mt-4">Parcourez nos dernières actualités & articles sur Politico</h2>
            </div>
            <button className="flex items-center gap-2 text-primary-blue font-bold hover:underline">
              Voir toutes les actualités <ArrowRight size={20} />
            </button>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {blogPosts.map((post, i) => (
              <article key={i} className="group cursor-pointer">
                <div className="aspect-[16/10] bg-zinc-100 rounded-3xl mb-6 overflow-hidden relative">
                  <div className="absolute inset-0 flex items-center justify-center text-zinc-400 font-bold bg-zinc-200">
                    {post.image}
                  </div>
                </div>
                <div className="flex items-center gap-3 text-zinc-400 text-sm font-bold mb-3">
                  <Calendar size={16} /> {post.date}
                </div>
                <h3 className="text-2xl font-bold text-primary-dark mb-4 group-hover:text-primary-blue transition-colors">
                  {post.title}
                </h3>
                <p className="text-zinc-500 mb-6 leading-relaxed">{post.excerpt}</p>
                <span className="font-bold text-primary-blue inline-flex items-center gap-1">
                  Lire la suite <ArrowRight size={18} />
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Confirm Voting Section */}
      <section className="py-24 bg-primary-red text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full mb-6 text-sm font-bold uppercase tracking-widest">
              <Vote size={18} /> Voter est un droit
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight">Confirmez votre <br />lieu de vote !</h2>
            <p className="text-xl text-red-100 max-w-xl">Assurez-vous que votre voix soit entendue lors des prochaines élections. Vérifiez votre statut d'électeur dès aujourd'hui.</p>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-primary-red px-16 py-6 rounded-2xl font-black text-2xl hover:bg-zinc-100 transition-all shadow-[0_20px_50px_rgba(220,38,38,0.3)] shrink-0"
          >
            VÉRIFIER LE STATUT
          </motion.button>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-zinc-50 border-t border-zinc-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-primary-dark mb-8">Abonnez-vous à notre newsletter</h2>
          <form className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Votre adresse e-mail" 
              className="flex-1 px-6 py-4 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-primary-blue bg-white"
            />
            <button className="bg-primary-blue text-white px-10 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all">
              S'ABONNER
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-primary-dark pt-24 pb-10 text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-4 gap-16 mb-20">
            <div className="lg:col-span-2">
              <Link href="/" className="text-3xl font-black mb-6 block">
                CANDIDAT<span className="text-primary-blue">2026</span>
              </Link>
              <p className="text-zinc-400 text-lg max-w-md mb-8">
                Construire une nation où chaque voix est entendue et chaque citoyen a l'opportunité de s'épanouir. Rejoignez notre mouvement aujourd'hui.
              </p>
              <div className="flex gap-4">
                {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary-blue hover:border-primary-blue transition-all">
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-8">Liens Rapides</h4>
              <ul className="space-y-4 text-zinc-400 font-medium">
                <li><a href="#about" className="hover:text-white transition-colors">À Propos</a></li>
                <li><a href="#events" className="hover:text-white transition-colors">Événements</a></li>
                <li><a href="#issues" className="hover:text-white transition-colors">Priorités</a></li>
                <li><a href="#blog" className="hover:text-white transition-colors">Dernières Nouvelles</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-8">Nous Contacter</h4>
              <ul className="space-y-6 text-zinc-400">
                <li className="flex items-start gap-4">
                  <Mail className="text-primary-blue shrink-0" />
                  <span>contact@candidate2026.com</span>
                </li>
                <li className="flex items-start gap-4">
                  <Phone className="text-primary-blue shrink-0" />
                  <span>+1 (555) 000-2026</span>
                </li>
                <li className="flex items-start gap-4">
                  <MapPin className="text-primary-blue shrink-0" />
                  <span>123 Democracy Way, Liberty City, ST 12345</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-zinc-500 font-medium">
            <p>© 2026 Campagne du Candidat. Tous droits réservés.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white">Politique de Confidentialité</a>
              <a href="#" className="hover:text-white">Conditions d'Utilisation</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
