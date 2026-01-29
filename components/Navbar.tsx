"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Orbit", path: "/about-me", isLink: true },
    { name: "Mission", path: "about", isLink: false },
    { name: "Tech", path: "tech", isLink: false },
    { name: "Signals", path: "contact", isLink: false }
  ];

  const handleScroll = (id: string) => {
    // If we are on the About Me page, we should go back home first
    if (pathname !== "/") {
      window.location.href = `/#${id}`;
      return;
    }
    
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <ul className="flex items-center gap-2 p-2 rounded-full border border-white/10 bg-black/40 backdrop-blur-md">
        {navItems.map((item) => (
          <li key={item.name}>
            {item.isLink ? (
              <Link 
                href={item.path} 
                className="px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase text-slate-400 hover:text-white hover:bg-white/5 transition-all"
              >
                {item.name}
              </Link>
            ) : (
              <button 
                onClick={() => handleScroll(item.path)}
                className="px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase text-slate-400 hover:text-white hover:bg-white/5 transition-all"
              >
                {item.name}
              </button>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}