"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import DonationBar from "@/components/sections/DonationBar";
import { motion } from "framer-motion";
import { DollarSign, Users, Flag, CheckCircle, GraduationCap, Heart, Briefcase, ShieldCheck, Calendar, ArrowRight, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const stats = [
  { icon: <DollarSign className="w-8 h-8 text-primary-blue" />, label: "Donations Collected", value: "$50M+" },
  { icon: <Users className="w-8 h-8 text-primary-blue" />, label: "Volunteers", value: "250K+" },
  { icon: <Flag className="w-8 h-8 text-primary-blue" />, label: "Missions", value: "1.2K+" },
  { icon: <CheckCircle className="w-8 h-8 text-primary-blue" />, label: "Projects Done", value: "850+" },
];

const priorities = [
  { icon: <Briefcase className="w-10 h-10" />, title: "Candidate Platforms & Policies", desc: "Our comprehensive roadmap for national progress and local development." },
  { icon: <Users className="w-10 h-10" />, title: "Partnerships & Collaborations", desc: "Working together with community leaders and stakeholders for unified growth." },
  { icon: <ShieldCheck className="w-10 h-10" />, title: "Social Justice", desc: "Ensuring equality, fairness, and justice for every member of our society." },
  { icon: <Heart className="w-10 h-10" />, title: "Fight for Rights", desc: "Protecting individual liberties and advocating for the vulnerable." },
];

const blogPosts = [
  { date: "Oct 24, 2025", title: "New Economic Plan Revealed", image: "Economic Update", excerpt: "Details on how we plan to revitalize the local industrial sector..." },
  { date: "Oct 20, 2025", title: "Education First Initiative", image: "School Visit", excerpt: "A visit to the community college to discuss vocational training..." },
  { date: "Oct 15, 2025", title: "Healthcare For All Rally", image: "Rally Photo", excerpt: "Thousands gathered to support the new healthcare policy proposal..." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <DonationBar />

      {/* Stats Section */}
      <section className="py-20 bg-zinc-50 border-y border-zinc-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 text-center"
            >
              <div className="flex justify-center mb-4">{stat.icon}</div>
              <h3 className="text-4xl font-black text-primary-dark mb-2">{stat.value}</h3>
              <p className="text-zinc-500 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Priorities Section */}
      <section id="issues" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <span className="text-primary-blue font-bold uppercase tracking-widest text-sm">What we stand for</span>
            <h2 className="text-4xl md:text-5xl font-black text-primary-dark mt-4">Our Main Priorities</h2>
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
            <span className="text-primary-red font-bold uppercase tracking-widest text-sm">A Message from the candidate</span>
            <h2 className="text-4xl md:text-5xl font-black text-primary-dark mt-4 mb-8">Together, We Can Change the Direction of Our Nation.</h2>
            <div className="space-y-6 text-lg text-zinc-600 leading-relaxed">
              <p>
                "My fellow citizens, we stand at a critical crossroads. The decisions we make today will echo for generations. I am running for office not for personal gain, but because I believe in the untapped potential of our communities."
              </p>
              <p>
                "Our platform is built on listening to you—the parents, the workers, the students, and the seniors who make this country great. We have a plan that brings real, measurable results."
              </p>
            </div>
            <div className="mt-10 pt-10 border-t border-zinc-200">
              <h4 className="text-2xl font-black text-primary-dark italic">CANDIDATE NAME</h4>
              <p className="text-primary-blue font-bold mt-1">Movement for Change</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary-blue relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8">Join us to build a better future</h2>
          <p className="text-xl text-blue-100 mb-12">Every hand counts. Every voice matters. Be part of the movement that is reshaping our tomorrow.</p>
          <button className="bg-white text-primary-blue px-12 py-5 rounded-2xl font-black text-xl hover:bg-zinc-100 transition-all shadow-2xl shadow-blue-900/40">
            BECOME A VOLUNTEER
          </button>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-primary-blue font-bold uppercase tracking-widest text-sm">Updates</span>
              <h2 className="text-4xl md:text-5xl font-black text-primary-dark mt-4">Browse Our Latest News & Articles On Politico</h2>
            </div>
            <button className="flex items-center gap-2 text-primary-blue font-bold hover:underline">
              View All News <ArrowRight size={20} />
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
                  Read More <ArrowRight size={18} />
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Confirm Voting Section */}
      <section className="py-20 bg-primary-red text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl md:text-5xl font-black mb-4">Confirm Where You’ll Vote!</h2>
            <p className="text-xl text-red-100">Make sure your voice is heard in the upcoming election.</p>
          </div>
          <button className="bg-white text-primary-red px-12 py-4 rounded-xl font-black text-lg hover:bg-zinc-100 transition-all shadow-xl">
            CHECK STATUS
          </button>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-zinc-50 border-t border-zinc-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-primary-dark mb-8">Subscribe to Our Newsletter</h2>
          <form className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Your Email Address" 
              className="flex-1 px-6 py-4 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-primary-blue bg-white"
            />
            <button className="bg-primary-blue text-white px-10 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all">
              SUBSCRIBE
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
                CANDIDATE<span className="text-primary-blue">2026</span>
              </Link>
              <p className="text-zinc-400 text-lg max-w-md mb-8">
                Building a nation where every voice is heard and every citizen has the opportunity to thrive. Join our movement today.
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
              <h4 className="text-xl font-bold mb-8">Quick Links</h4>
              <ul className="space-y-4 text-zinc-400 font-medium">
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#events" className="hover:text-white transition-colors">Events</a></li>
                <li><a href="#issues" className="hover:text-white transition-colors">Key Issues</a></li>
                <li><a href="#blog" className="hover:text-white transition-colors">Latest News</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-8">Contact Us</h4>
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
            <p>© 2026 Candidate Campaign. All Rights Reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
