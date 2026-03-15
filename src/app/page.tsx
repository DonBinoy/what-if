"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ThreeCanvas from "@/components/ThreeCanvas";
import ScenarioExplorer from "@/components/ScenarioExplorer";
import ChronicleCard from "@/components/ChronicleCard";
import scenariosData from "@/data/scenarios.json";
import { ArrowLeft } from "lucide-react";

import Atmosphere from "@/components/Atmosphere";

export default function Home() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [currentTheme, setCurrentTheme] = useState<string | undefined>();

  const selectedScenario = scenariosData.find((s) => s.id === selectedId);

  return (
    <main className="relative min-h-screen bg-black overflow-x-hidden selection:bg-white selection:text-black">
      <ThreeCanvas />
      <Atmosphere currentTheme={currentTheme} />
      
      {/* Cinematic Overlays */}
      <div className="light-leak top-[-10%] left-[-10%] w-[80vw] h-[80vw] bg-white opacity-20" style={{ "--leak-duration": "15s" } as React.CSSProperties} />
      <div className="light-leak bottom-[-20%] right-[-10%] w-[100vw] h-[100vw] bg-white opacity-10" style={{ "--leak-duration": "20s" } as React.CSSProperties} />
      <div className="grain-overlay" />

      <AnimatePresence mode="wait">
        {!selectedId ? (
          <motion.div
            key="explorer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1 } }}
            transition={{ duration: 1.5, ease: "circOut" }}
          >
            {/* Monolithic Hero */}
            <header className="relative z-10 pt-72 pb-40 px-10 md:px-20 min-h-screen flex items-center bg-gradient-to-b from-transparent via-transparent to-black/80">
              <div className="max-w-screen-2xl mx-auto w-full">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 2, ease: [0.19, 1, 0.22, 1] }}
                >
                  <span className="text-[10px] uppercase tracking-[1.5em] text-white/20 block mb-12">
                    THE SOVEREIGN SPECULATION ARCHIVE
                  </span>
                  
                  <h1 className="text-monolithic font-serif font-medium flex flex-col pointer-events-none mb-24 chromatic-aberration">
                    <span className="stagger-reveal">
                      {"WHAT".split("").map((l, i) => (
                        <motion.span key={i} style={{ animationDelay: `${i * 0.1}s` }}>{l}</motion.span>
                      ))}
                    </span>
                    <span className="pl-[20%] block stagger-reveal">
                      {"IF".split("").map((l, i) => (
                        <motion.span key={i} style={{ animationDelay: `${0.4 + i * 0.1}s` }}>{l}</motion.span>
                      ))}
                    </span>
                  </h1>

                  <div className="flex flex-col md:flex-row items-end justify-between gap-12 border-t border-white/5 pt-20">
                    <motion.p 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1, duration: 1.5 }}
                      className="text-3xl md:text-5xl text-white/30 max-w-4xl font-light italic leading-[1.2] tracking-tight"
                    >
                      A chronological journey into the echoes of realities that never were. Encrypted speculators only.
                    </motion.p>
                    
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.5 }}
                      className="flex items-center gap-6"
                    >
                      <div className="w-12 h-[0.5px] bg-white/20" />
                      <span className="text-[10px] uppercase tracking-[0.5em] text-white/40 whitespace-nowrap">
                        EST. 2024 ARCHIVE
                      </span>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </header>

            <ScenarioExplorer onSelect={(id) => {
              setSelectedId(id);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }} />
          </motion.div>
        ) : (
          <motion.div
            key="timeline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10"
          >
            {/* Back Button */}
            <motion.button
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => {
                setSelectedId(null);
                setCurrentTheme(undefined);
              }}
              className="fixed top-16 left-16 z-50 flex items-center gap-6 px-10 py-5 rounded-full obsidian-glass hover:bg-white hover:text-black transition-all duration-500 group pointer-events-auto"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="text-[10px] uppercase tracking-[0.5em] font-bold">TERMINATE SESSION</span>
            </motion.button>

            {/* Intro Header */}
            <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
                className="space-y-12"
              >
                <span className="text-[10px] uppercase tracking-[1em] text-white/20 block">
                  CHRONICLE DIVERGENCE: {selectedScenario?.category}
                </span>
                <h1 className="text-7xl md:text-[12rem] font-serif font-medium tracking-tighter leading-none max-w-6xl">
                  {selectedScenario?.title}
                </h1>
                <div className="flex flex-col items-center pt-24">
                  <div className="w-[0.5px] h-32 bg-gradient-to-b from-white/40 to-transparent" />
                  <span className="text-[8px] uppercase tracking-[0.5em] text-white/20 mt-8 animate-pulse">
                    SCROLL TO DESCEND
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Scrollable Milestones */}
            <div className="relative">
              {selectedScenario?.milestones.map((milestone, idx) => (
                <ChronicleCard 
                  key={idx} 
                  milestone={milestone} 
                  index={idx}
                  onInView={setCurrentTheme}
                />
              ))}
            </div>

            {/* End Section */}
            <div className="min-h-[80vh] flex items-center justify-center pb-48">
              <div className="text-center space-y-24">
                <div className="space-y-8">
                  <h3 className="text-6xl md:text-[10rem] font-serif italic text-white/5 leading-tight tracking-tighter">
                    History remains <br /> unwritten.
                  </h3>
                  <p className="text-white/10 tracking-[0.5em] uppercase text-[10px]">THE SIMULATION HAS REACHED ITS TERMINUS</p>
                </div>
                <button 
                  onClick={() => {
                    setSelectedId(null);
                    setCurrentTheme(undefined);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="px-20 py-8 rounded-full border border-white/10 hover:bg-white text-white hover:text-black transition-all text-[10px] uppercase tracking-[0.4em] font-bold obsidian-glass"
                >
                  Return to Nexus
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
