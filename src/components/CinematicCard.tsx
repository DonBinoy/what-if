"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface Scenario {
  id: string;
  title: string;
  category: string;
  description: string;
  thumbnail: string;
  accent: string;
}

export default function CinematicCard({ scenario, onClick }: { scenario: Scenario, onClick: () => void }) {
  return (
    <motion.div
      layoutId={`card-${scenario.id}`}
      onClick={onClick}
      className="relative flex-none w-[32rem] h-[40rem] rounded-[2.5rem] overflow-hidden cursor-pointer group obsidian-glass"
      initial={{ rotateY: 0 }}
      whileHover={{ 
        scale: 1.05,
        y: -30,
        rotateY: 10,
        rotateX: -5,
        zIndex: 20,
        transition: { type: "spring", stiffness: 150, damping: 20 }
      }}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Heavy Glass Refraction Layer */}
      <div className="absolute inset-0 bg-white/5 backdrop-blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      
      {/* Background Bloom */}
      <div 
        className="card-bloom absolute inset-[-20%] pointer-events-none opacity-0 group-hover:opacity-20 transition-opacity duration-1000"
        style={{ "--card-accent": scenario.accent } as React.CSSProperties}
      />

      <Image
        src={scenario.thumbnail}
        alt={scenario.title}
        fill
        className="object-cover transition-all duration-1000 group-hover:scale-110 opacity-20 group-hover:opacity-60 group-hover:blur-[2px]"
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-700" />
      
      {/* Inner Glow Polish */}
      <div className="absolute inset-0 border border-white/10 rounded-[2.5rem] group-hover:border-white/30 transition-all duration-700 shadow-[inset_0_0_80px_rgba(255,255,255,0.03)]" />
      
      <div 
        className="absolute inset-0 pointer-events-none transform translate-z-10"
        style={{ transform: "translateZ(60px)" }}
      >
        <div className="absolute bottom-0 left-0 right-0 p-12 transform translate-y-4 group-hover:translate-y-0 transition-all duration-1000 ease-[0.19,1,0.22,1]">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-[12px] uppercase tracking-[1em] text-white/50 font-bold">
              FRAGMENT {scenario.category}
            </span>
          </div>
          
          <h3 className="text-6xl font-serif font-medium text-white mb-8 leading-[0.9] tracking-tighter drop-shadow-2xl">
            {scenario.title}
          </h3>
          
          <p className="text-xl text-white/60 line-clamp-3 opacity-0 group-hover:opacity-100 transition-all duration-1000 delay-100 font-light leading-relaxed max-w-md drop-shadow-lg">
            {scenario.description}
          </p>

          <div className="mt-12 overflow-hidden h-0 group-hover:h-auto opacity-0 group-hover:opacity-100 transition-all duration-1000 delay-200">
            <span className="text-[11px] uppercase tracking-[0.5em] font-bold text-white/80 flex items-center gap-4 hover:text-white transition-colors">
              SYNCHRONIZE NOW 
              <div className="w-16 h-[1px] bg-white/40" />
            </span>
          </div>
        </div>
      </div>

      {/* Edge Highlight Refraction */}
      <div 
        className="absolute top-0 right-0 w-[2px] h-full opacity-0 group-hover:opacity-40 transition-opacity duration-1000"
        style={{ background: `linear-gradient(to bottom, transparent, ${scenario.accent}, transparent)` }}
      />
    </motion.div>
  );
}
