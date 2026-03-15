import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useEffect } from "react";

interface Milestone {
  period: string;
  insight: string;
  chronicle: string;
  theme: string;
}

export default function ChronicleCard({ milestone, index, onInView }: { milestone: Milestone, index: number, onInView: (theme: string) => void }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" });

  useEffect(() => {
    if (isInView) {
      onInView(milestone.theme);
    }
  }, [isInView, milestone.theme, onInView]);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -100]);
  
  // Parallax layers
  const textY = useTransform(scrollYProgress, [0, 0.5, 1], [50, 0, -50]);
  const labelY = useTransform(scrollYProgress, [0, 0.5, 1], [80, 0, -80]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, scale, y }}
      className="min-h-screen flex items-center justify-center p-8 md:p-24"
    >
      <div className="max-w-6xl w-full">
        <motion.div style={{ y: labelY }} className="flex items-baseline gap-8 mb-12">
          <span className="text-xs uppercase tracking-[0.8em] text-white/20">
            {milestone.period}
          </span>
          <div className="h-[0.5px] flex-1 bg-white/5" />
        </motion.div>

        <motion.h2 
          style={{ y: textY }}
          className="text-6xl md:text-[10rem] font-serif font-medium mb-16 leading-[0.9] tracking-tighter"
        >
          {milestone.insight}
        </motion.h2>

        <div className="grid md:grid-cols-12 gap-16">
          <div className="md:col-span-7">
            <p className="text-2xl md:text-3xl text-white/60 leading-relaxed font-light">
              {milestone.chronicle}
            </p>
          </div>
          
          <div className="md:col-span-5 flex flex-col justify-end">
            <motion.div 
              style={{ y: labelY }}
              className="p-10 obsidian-glass premium-blur rounded-3xl"
            >
              <span className="text-[10px] uppercase tracking-[0.5em] text-white/20 block mb-4">
                ARCHIVE INSIGHT
              </span>
              <p className="text-sm text-white/40 italic font-light leading-relaxed">
                Chronological divergence confirmed. Our reality's baseline has been significantly altered by events unfolding in {milestone.period}.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
