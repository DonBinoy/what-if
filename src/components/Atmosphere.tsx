"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

const THEMES: Record<string, string> = {
  "lush-jungle": "rgba(34, 197, 94, 0.1)",
  "ancient-swamp": "rgba(21, 128, 61, 0.15)",
  "biological-metropolis": "rgba(22, 163, 74, 0.2)",
  "chaos-static": "rgba(239, 68, 68, 0.1)",
  "dusty-library": "rgba(245, 158, 11, 0.1)",
  "rustic-rebirth": "rgba(101, 163, 13, 0.1)",
  "golden-orbit": "rgba(234, 179, 8, 0.15)",
  "nebula-void": "rgba(139, 92, 246, 0.15)",
  "pure-light": "rgba(255, 255, 255, 0.2)",
  "bronze-industrial": "rgba(180, 83, 9, 0.15)",
  "parchment-sky": "rgba(253, 186, 116, 0.1)",
  "marble-tech": "rgba(56, 189, 248, 0.1)"
};

export default function Atmosphere({ currentTheme }: { currentTheme?: string }) {
  const [color, setColor] = useState("transparent");

  useEffect(() => {
    if (currentTheme && THEMES[currentTheme]) {
      setColor(THEMES[currentTheme]);
    } else {
      setColor("transparent");
    }
  }, [currentTheme]);

  return (
    <motion.div
      animate={{ backgroundColor: color }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
      className="fixed inset-0 pointer-events-none -z-5"
    />
  );
}
