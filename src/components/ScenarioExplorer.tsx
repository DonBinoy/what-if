"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import scenariosData from "@/data/scenarios.json";
import CinematicCard from "./CinematicCard";

export default function ScenarioExplorer({ onSelect }: { onSelect: (id: string) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const categories = Array.from(new Set(scenariosData.map(s => s.category)));

  return (
    <section className="relative pt-64 pb-96 px-10 md:px-20 z-10 overflow-hidden">
      {/* Section Divider */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-screen-2xl mx-auto mb-64">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
        >
          <div className="flex items-center gap-8 mb-12">
            <div className="w-16 h-[0.5px] bg-white/20" />
            <span className="text-[10px] uppercase tracking-[1.5em] text-white/40 block">
              CATALOGUE PRISM
            </span>
          </div>
          <h2 className="text-monolithic font-serif font-medium mb-16 leading-[0.75] text-white chromatic-aberration">
            <span className="stagger-reveal">
              {"Trending".split("").map((l, i) => (
                <motion.span key={i} style={{ animationDelay: `${i * 0.05}s` }}>{l}</motion.span>
              ))}&nbsp;
            </span>
            <br />
            <span className="stagger-reveal">
              {"Chronologies".split("").map((l, i) => (
                <motion.span key={i} style={{ animationDelay: `${0.4 + i * 0.05}s` }}>{l}</motion.span>
              ))}
            </span>
          </h2>
          <p className="text-3xl md:text-5xl text-white/40 max-w-5xl font-light italic leading-snug tracking-tight">
            Decrypting high-fidelity speculative records from the sovereign core. <br />
            <span className="text-white/60">Each shard is a singular reality divergence.</span>
          </p>
        </motion.div>
      </div>

      <div className="space-y-[40rem]">
        {categories.map((category, idx) => (
          <div key={category} className="max-w-screen-2xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-150px" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="flex items-end gap-16 mb-24 border-b border-white/10 pb-16"
            >
              <h3 className="text-[12rem] md:text-[20rem] font-serif font-medium tracking-tighter text-white opacity-[0.03] leading-none -mb-12">
                {String(idx + 1).padStart(2, '0')}
              </h3>
              <div className="pb-12">
                <span className="text-[12px] uppercase tracking-[1em] text-white/30 block mb-6">
                  DOMAIN ARCHIVE
                </span>
                <h4 className="text-6xl md:text-8xl uppercase tracking-[0.05em] font-light text-white">
                  {category}
                </h4>
              </div>
            </motion.div>
            
            <div 
              className="flex gap-20 overflow-x-auto pb-40 no-scrollbar"
              style={{ perspective: "2500px", paddingLeft: "1.5rem" }}
            >
              <div className="flex gap-20">
                {scenariosData
                  .filter(s => s.category === category)
                  .map((scenario, sIdx) => (
                    <motion.div
                      key={scenario.id}
                      initial={{ opacity: 0, x: 150 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 * sIdx, duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
                    >
                      <CinematicCard 
                        scenario={scenario} 
                        onClick={() => onSelect(scenario.id)}
                      />
                    </motion.div>
                  ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
