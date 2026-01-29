"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  Mail, 
  Briefcase, 
  GraduationCap, 
  Calendar, 
  Check, 
  Copy, 
  Github, 
  Linkedin 
} from "lucide-react";
import StarField from "../../components/StarField";

export default function AboutMePage() {
  const [copied, setCopied] = useState(false);
  const email = "jayamishra709@gmail.com";

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  const timeline = [
    {
      date: "2022 - 2026",
      title: "B.Tech in Computer Science",
      location: "Final Year Engineering Student",
      description: "Specializing in core CS principles and building scalable web architectures.",
      icon: <GraduationCap size={18} />
    },
    {
      date: "2025",
      title: "Frontend Architect",
      location: "Professional Projects",
      description: "Created high-performance platforms like QAMS Global and cinematic UI experiences.",
      icon: <Briefcase size={18} />
    },
    {
      date: "2026",
      title: "Digital Innovation",
      location: "Next.js 16 Specialist",
      description: "Pushing the boundaries of interactive storytelling and modern frontend performance.",
      icon: <Calendar size={18} />
    }
  ];

  return (
    <main className="relative min-h-screen bg-[#020617] text-slate-200 overflow-x-hidden py-20 px-6">
      <StarField />
      
      {/* Back Button */}
      <Link href="/" className="fixed top-10 left-10 z-50 flex items-center gap-2 text-slate-400 hover:text-white transition-colors bg-[#020617]/50 backdrop-blur-md p-2 rounded-lg border border-white/5">
        <ArrowLeft size={20} /> 
        <span className="text-xs font-bold uppercase tracking-widest">Return to Galaxy</span>
      </Link>

      <div className="relative z-10 max-w-5xl mx-auto space-y-32">
        
        {/* BIO SECTION */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Photograph with Holographic Frame */}
          <div className="aspect-[3/4] rounded-3xl border border-white/10 bg-white/5 overflow-hidden relative group shadow-2xl shadow-blue-500/10">
            <img 
              src="/my-photo.jpg" 
              alt="Jaya Mishra"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-60" />
            <div className="absolute inset-0 border-2 border-blue-500/20 rounded-3xl pointer-events-none group-hover:border-blue-500/50 transition-colors" />
          </div>

          <div className="space-y-6">
            <h1 className="text-6xl font-bold text-white tracking-tighter">Jayam Mishra</h1>
            <p className="text-blue-400 font-mono tracking-[0.3em] uppercase text-xs">Mission Specialist: Frontend Architecture</p>
            <p className="text-slate-400 leading-relaxed text-lg">
              I am Jaya an enthusiast data explorer, I bridge the gap between complex engineering and immersive digital design.I liketo combine
              my Analytical side to my Creative Thinking, to build the interface not only user Friendly but also interactive to feel the real Experience.
            </p>

            {/* INTERACTIVE CONTACT CARD */}
            <div className="space-y-4 pt-6">
              <div className="relative group">
                <button 
                  onClick={copyToClipboard}
                  className="flex items-center gap-4 p-4 border border-white/5 bg-white/5 rounded-2xl w-full hover:border-blue-500/50 hover:bg-blue-500/5 transition-all text-left"
                >
                  <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                    <AnimatePresence mode="wait">
                      {copied ? (
                        <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                          <Check size={18} className="text-green-400" />
                        </motion.div>
                      ) : (
                        <motion.div key="mail" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                          <Mail size={18} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  
                  <div className="flex-1">
                    <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                      {copied ? "Coordinates Copied" : "Email Transmission"}
                    </p>
                    <span className="text-slate-200 font-medium">{email}</span>
                  </div>

                  <div className="text-slate-600 group-hover:text-blue-400 transition-colors">
                    <Copy size={16} />
                  </div>
                </button>

                <AnimatePresence>
                  {copied && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: -40 }}
                      exit={{ opacity: 0 }}
                      className="absolute left-1/2 -translate-x-1/2 px-3 py-1 bg-blue-600 text-white text-[10px] font-bold rounded-md pointer-events-none"
                    >
                      SIGNAL COPIED
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* SOCIAL BUTTONS */}
              <div className="flex gap-4">
                <a href="https://github.com/jayamisr" target="_blank" rel="noopener noreferrer" className="flex-1 p-4 border border-white/5 bg-white/5 rounded-2xl flex justify-center hover:bg-white/10 hover:text-blue-400 transition-all">
                  <Github size={20} />
                </a>
                <a href="https://linkedin.com/in/jayam-mishra" target="_blank" rel="noopener noreferrer" className="flex-1 p-4 border border-white/5 bg-white/5 rounded-2xl flex justify-center hover:bg-white/10 hover:text-blue-400 transition-all">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* TIMELINE SECTION */}
        <section className="space-y-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold">Service Record</h2>
            <div className="h-1 w-12 bg-blue-600 mx-auto mt-4 rounded-full shadow-[0_0_10px_rgba(37,99,235,0.5)]" />
          </div>

          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-purple-500/50 to-transparent" />

            {timeline.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`relative mb-16 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:ml-auto md:pl-12 md:text-left'} pl-10 md:pl-0`}
              >
                <div className={`absolute top-1 w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_10px_#60a5fa] z-20 ${i % 2 === 0 ? 'md:right-[-4px] left-0 md:left-auto' : 'left-0 md:left-[-4px]'}`} />
                
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-widest text-blue-400 uppercase bg-blue-400/10 px-3 py-1 rounded-full">
                    {item.icon} {item.date}
                  </span>
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <h4 className="text-sm text-purple-300 font-medium">{item.location}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}