"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import DonationBar from "@/components/sections/DonationBar";
import { motion } from "framer-motion";
import { DollarSign, Users, Flag, CheckCircle, GraduationCap, Heart, Briefcase, ShieldCheck } from "lucide-react";

const stats = [
  { label: "Total Donations", value: "$50M+", icon: DollarSign },
  { label: "Volunteers", value: "250K+", icon: Users },
  { label: "Campaigns", value: "1.2K", icon: Flag },
  { label: "Projects Done", value: "850+", icon: CheckCircle },
];

const priorities = [
  { title: "Economic Empowerment", desc: "Creating sustainable jobs and supporting small businesses through tax incentives.", icon: Briefcase },
  { title: "Quality Education", desc: "Investing in modern schools and providing fair access to digital learning tools.", icon: GraduationCap },
  { title: "Healthcare Support", desc: "Ensuring every citizen has access to affordable and high-quality medical services.", icon: Heart },
  { title: "Social Services", desc: "Protecting the vulnerable and strengthening community support networks.", icon: ShieldCheck },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <DonationBar />

      {/* Statistics Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl transition-all text-center"
            >
              <stat.icon className="w-12 h-12 text-brand-blue mx-auto mb-4" />
              <h4 className="text-4xl font-black text-brand-blue-dark mb-2">{stat.value}</h4>
              <p className="text-slate-500 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Priorities Section */}
      <section id="issues" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-black text-brand-blue-dark mb-4">Our Main Priorities</h2>
            <p className="text-slate-600">We are committed to addressing the most pressing challenges of our time with bold solutions.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {priorities.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="p-8 bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all group border-b-4 border-transparent hover:border-brand-blue"
              >
                <div className="w-14 h-14 bg-brand-blue/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] bg-slate-200 rounded-3xl relative overflow-hidden grayscale">
               <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-bold text-xl">CANDIDATE PORTRAIT</div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-brand-red p-8 rounded-2xl text-white">
              <p className="text-3xl font-black">20+</p>
              <p className="text-sm font-bold uppercase tracking-widest">Years of Service</p>
            </div>
          </div>
          <div>
            <h2 className="text-4xl font-black text-brand-blue-dark mb-6">A Personal Message from the Candidate</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed italic">
              "I believe that leadership is not about being in charge, it's about taking care of those in your charge. Our movement is built on the values of integrity, progress, and unity."
            </p>
            <div className="space-y-4 mb-10">
               <p className="text-slate-600">Together, we can build a nation where every child has the opportunity to succeed, and where no one is left behind in our pursuit of prosperity.</p>
            </div>
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 rounded-full bg-slate-200" />
               <div>
                 <p className="text-xl font-bold text-brand-blue-dark">Mr. Desire</p>
                 <p className="text-sm text-brand-blue font-bold uppercase tracking-widest">Campaign Candidate</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-blue relative">
        <div className="container mx-auto px-6 text-center text-white relative z-10">
          <h2 className="text-4xl font-black mb-8">Join us to build a better future</h2>
          <button className="px-12 py-5 bg-white text-brand-blue font-black rounded-md hover:bg-slate-100 transition-all shadow-xl">
            BECOME A VOLUNTEER
          </button>
        </div>
        <div className="absolute inset-0 bg-brand-blue-dark opacity-10 pattern-grid-lg" />
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-black text-brand-blue-dark mb-16 text-center">Latest News & Updates</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group">
                <div className="h-56 bg-slate-200 relative grayscale group-hover:grayscale-0 transition-all">
                   <div className="absolute inset-0 flex items-center justify-center text-slate-400">NEWS IMAGE</div>
                </div>
                <div className="p-8">
                  <p className="text-sm font-bold text-brand-blue mb-2">OCT 24, 2025</p>
                  <h3 className="text-xl font-bold mb-4 group-hover:text-brand-blue transition-colors">Our vision for the next decade of progress</h3>
                  <p className="text-slate-500 mb-6 line-clamp-2">Exploring the key policy initiatives that will drive our economic recovery and social growth.</p>
                  <button className="text-brand-blue-dark font-black hover:text-brand-blue flex items-center gap-2">
                    Read More <span className="text-xl">→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-blue-dark pt-24 pb-12 text-white">
        <div className="container mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 border-b border-slate-800 pb-16">
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-6">MR. DESIRE</h3>
            <p className="text-slate-400 leading-relaxed mb-8">Building a better future for everyone. Join our movement and make your voice heard in the upcoming election.</p>
            <div className="flex gap-4">
               {[1,2,3,4].map(i => <div key={i} className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-blue cursor-pointer transition-colors" />)}
            </div>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><Link href="#about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link href="#events" className="hover:text-white transition-colors">Events</Link></li>
              <li><Link href="#issues" className="hover:text-white transition-colors">Issues</Link></li>
              <li><Link href="#blog" className="hover:text-white transition-colors">Blog</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-widest">Contact Info</h4>
            <ul className="space-y-4 text-slate-400">
              <li>contact@mrdesire.com</li>
              <li>+1 (555) 123-4567</li>
              <li>123 Campaign Blvd, Washington DC</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-widest">Newsletter</h4>
            <p className="text-slate-400 mb-6">Would you like to become one of our donors?</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email Address" className="bg-slate-800 border-none rounded-md px-4 py-3 w-full focus:ring-2 focus:ring-brand-blue outline-none" />
              <button className="bg-brand-red px-6 rounded-md hover:bg-red-700 transition-colors">→</button>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
          <p>© 2026 MR. DESIRE Campaign. All Rights Reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
             <Link href="#">Privacy Policy</Link>
             <Link href="#">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
