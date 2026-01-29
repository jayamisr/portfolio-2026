"use client";

import React from "react";
import dynamic from 'next/dynamic';
import { motion } from "framer-motion";
import { Sparkles, Orbit, Rocket, Github, Linkedin, Mail, Cpu, Globe } from "lucide-react";

// Dynamic imports to ensure smooth client-side loading
const Navbar = dynamic(() => import("../components/Navbar"), { ssr: false });
const StarField = dynamic(() => import("../components/StarField"), { ssr: false });
const WarpBackground = dynamic(() => import("../components/WarpBackground"), { ssr: false });
const ContactForm = dynamic(() => import("../components/ContactForm"), { ssr: false });

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#020617] text-slate-200 overflow-x-hidden">
      {/* 1. Global Navigation & Background */}
      <Navbar />
      <WarpBackground />
      <StarField />
      
      {/* 2. HERO SECTION */}
      <section id="hero" className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-2 px-4 py-2 mb-8 border rounded-full border-white/10 bg-white/5 backdrop-blur-md"
        >
          <Sparkles size={16} className="text-blue-400 animate-pulse" />
          <span className="text-xs font-medium tracking-[0.2em] uppercase text-blue-100">
            Welcome to my Cosmos
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-6xl font-bold tracking-tighter md:text-9xl">
            Frontend <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">
              Architect
            </span>
          </h1>
          <p className="max-w-2xl mx-auto mt-8 text-lg md:text-xl text-slate-400">
            Building high-performance, immersive interfaces where logic meets cinematic storytelling.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="flex flex-col sm:flex-row gap-6 mt-12"
        >
          <button 
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-2 px-8 py-4 bg-blue-600 rounded-full font-bold hover:bg-blue-500 transition-all hover:scale-105 active:scale-95"
          >
            Launch Explorer <Rocket size={18} />
          </button>
        </motion.div>
      </section>

      {/* 3. ABOUT SECTION */}
      <section id="about" className="relative z-10 py-32 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -50 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl relative overflow-hidden group"
          >
            <h3 className="text-3xl font-bold mb-6 text-white flex items-center gap-3">
              <Globe className="text-blue-400" /> The Mission
            </h3>
            <p className="text-slate-400 leading-relaxed mb-6 italic">
              "Logic will get you from A to B. Imagination will take you everywhere."
            </p>
            <p className="text-slate-400 leading-relaxed">
              I am a Final Year Computer Science student dedicated to mastering the art of the frontend. 
              My focus lies in creating <span className="text-blue-400 font-semibold">Next.js</span> applications 
              that aren't just functional, but memorable.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-6">
            {[
              { label: "Level", val: "Final Year" },
              { label: "Focus", val: "Frontend" },
              { label: "Tech", val: "Next.js 16" },
              { label: "Vibe", val: "Creative" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                transition={{ delay: i * 0.1 }}
                className="p-6 border border-white/5 bg-white/5 rounded-2xl text-center"
              >
                <div className="text-xl font-bold text-blue-400">{stat.val}</div>
                <div className="text-[10px] uppercase tracking-widest text-slate-500 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TECH CONSTELLATION */}
      <section id="tech" className="relative z-10 py-32 px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight">Tech Constellation</h2>
          <div className="h-1 w-20 bg-blue-600 mx-auto mt-4 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.5)]" />
        </div>

        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {["React", "Next.js 16", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js", "Java", "Node.js"].map((skill, i) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.1, backgroundColor: "rgba(59, 130, 246, 0.1)" }}
              className="px-6 py-3 border border-white/10 bg-white/5 backdrop-blur-sm rounded-full text-sm font-medium cursor-default"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </section>

    {/* 5. PROJECTS SECTION */}
<section id="projects" className="relative z-10 py-32 px-4 max-w-7xl mx-auto">
  <div className="text-center mb-20">
    <h2 className="text-4xl font-bold tracking-tight text-white">Project Orbits</h2>
    <p className="text-slate-500 mt-4 text-sm italic">Detailed transmissions from my development missions.</p>
  </div>

  <div className="space-y-32">
    {[
      {
        title: "Stranger Things Immersive",
        client: "Creative Concept",
        overview: "A cinematic reveal experience using cursor tracking and dynamic clip-path logic.",
        challenge: "Synchronizing mouse coordinates with CSS masks while maintaining performance.",
        solution: "Implemented Framer Motion's useSpring for fluid, high-performance tracking.",
        tech: ["React", "Framer Motion", "CSS Shaders"],
        imagePath: "/stranger-things.jpg",
        projectLink: "https://stranger-things-trailer.vercel.app/" // Live Vercel Link
      },
      {
        title: "QAMS Global Platform",
        client: "Corporate Client",
        overview: "A high-performance enterprise frontend for a global service provider.",
        challenge: "Scaling complex state while keeping the interface lightning fast.",
        solution: "Built using Next.js 16 Server Components to minimize client-side weight.",
        tech: ["Next.js 16", "TypeScript", "Tailwind"],
        imagePath: "/qams-global.jpg",
        projectLink: "https://github.com/jayamisr" // ADD YOUR LINK HERE
      }
    ].map((project, i) => (
      <motion.div 
        key={i}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}
      >
        {/* THE IMAGE BOX (Now with working "View Mission Data" tag) */}
        <a 
          href={project.projectLink} 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-full md:w-1/2 aspect-video rounded-3xl border border-white/10 bg-black/40 backdrop-blur-3xl overflow-hidden relative group cursor-pointer"
        >
          <img 
            src={project.imagePath} 
            alt={project.title}
            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
          />
          
          {/* Cinematic Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-60" />

          {/* THE TAG: Now appears on hover */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="px-6 py-2 bg-blue-600/20 backdrop-blur-md border border-blue-400/50 rounded-full text-[10px] font-bold tracking-[0.3em] uppercase text-white shadow-[0_0_20px_rgba(59,130,246,0.3)]">
              View Mission Data
            </div>
          </div>
        </a>

        {/* THE TEXT CONTENT */}
        <div className="w-full md:w-1/2 space-y-6 text-left">
          <div className="space-y-2">
            <span className="text-blue-400 text-xs font-bold uppercase tracking-[0.2em]">{project.client}</span>
            <h3 className="text-3xl font-bold text-white">{project.title}</h3>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">{project.overview}</p>
          <div className="space-y-4 pt-4 border-t border-white/5">
            <p className="text-slate-500 text-[11px]"><strong className="text-blue-200">CHALLENGE:</strong> {project.challenge}</p>
            <p className="text-slate-500 text-[11px]"><strong className="text-purple-200">SOLUTION:</strong> {project.solution}</p>
          </div>
        </div>
      </motion.div>
    ))}
  </div>
</section>
      {/* 6. CONTACT SECTION */}
      <section id="contact" className="relative z-10 py-32 px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight">Open Transmission</h2>
          <p className="text-slate-500 mt-4 italic">Establishing contact with the home station...</p>
        </div>
        <ContactForm />
      </section>

      {/* 7. FOOTER */}
      <footer className="relative z-10 py-20 border-t border-white/5 text-center text-slate-500 text-xs tracking-widest uppercase">
        <div className="flex justify-center gap-8 mb-8">
  <a 
    href="https://github.com/jayamisr" 
    target="_blank" 
    rel="noopener noreferrer"
    className="text-slate-500 hover:text-blue-400 hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all duration-300"
  >
    <Github size={24} />
  </a>
  
  <a 
    href="https://linkedin.com/in/jayam-mishra" 
    target="_blank" 
    rel="noopener noreferrer"
    className="text-slate-500 hover:text-blue-400 hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all duration-300"
  >
    <Linkedin size={24} />
  </a>

  <a 
    href="mailto:jayamishra709@gmail.com" 
    className="text-slate-500 hover:text-blue-400 hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all duration-300"
  >
    <Mail size={24} />
  </a>
</div>
        <p>© 2026 Developed by Jaya Mishra | Designed for the Infinite Web</p>
      </footer>
    </main>
  );
}