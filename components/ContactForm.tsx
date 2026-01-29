"use client";

import React, { useState } from "react";
import { Send, CheckCircle } from "lucide-react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", "284f6898-9acd-4605-9b61-7eccb4bc5d8a"); // We'll get this in a second

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    if (response.ok) {
      setStatus("success");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
      <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        Open Transmission
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <input 
          type="text" name="name" placeholder="IDENTIFY (Your Name)" required 
          className="w-full bg-black/40 border border-white/10 rounded-xl p-4 outline-none focus:border-blue-500/50 transition-colors"
        />
        <input 
          type="email" name="email" placeholder="COORDINATES (Your Email)" required 
          className="w-full bg-black/40 border border-white/10 rounded-xl p-4 outline-none focus:border-blue-500/50 transition-colors"
        />
        <textarea 
          name="message" placeholder="MESSAGE CONTENT..." rows={4} required 
          className="w-full bg-black/40 border border-white/10 rounded-xl p-4 outline-none focus:border-blue-500/50 transition-colors"
        />
        
        <button 
          disabled={status !== "idle"}
          className="w-full py-4 bg-blue-600 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-500 transition-all disabled:opacity-50"
        >
          {status === "idle" && <><Send size={18} /> Broadcast Message</>}
          {status === "sending" && "Encrypting & Sending..."}
          {status === "success" && <><CheckCircle size={18} /> Signal Received</>}
        </button>
      </form>
    </div>
  );
}