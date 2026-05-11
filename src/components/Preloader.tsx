"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Lock scroll during preloader
    document.body.style.overflow = "hidden";

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(() => {
              document.body.style.overflow = "";
              onComplete();
            }, 1000);
          }, 400);
          return 100;
        }
        // Ease-in progress speed
        const increment = prev < 30 ? 3 : prev < 60 ? 2 : prev < 90 ? 1.5 : 0.8;
        return Math.min(100, prev + increment);
      });
    }, 30);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isExiting ? null : null}
      <motion.div
        className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black"
        animate={
          isExiting
            ? { clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }
            : { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }
        }
        transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
        onAnimationComplete={() => {
          if (isExiting) {
            // handled in timeout
          }
        }}
      >
        {/* Name reveal */}
        <div className="overflow-hidden mb-2">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1, ease: [0.77, 0, 0.175, 1], delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            <span className="text-white">https.PACE</span>
            <span className="text-[#f97316]">.AJA</span>
          </motion.h1>
        </div>

        {/* Role reveal */}
        <div className="overflow-hidden mb-12">
          <motion.p
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1, ease: [0.77, 0, 0.175, 1], delay: 0.4 }}
            className="text-lg md:text-xl tracking-[0.3em] uppercase text-[#888]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Web Developer
          </motion.p>
        </div>

        {/* Progress bar */}
        <div className="w-[280px] md:w-[400px] relative">
          {/* Counter */}
          <div className="overflow-hidden mb-4">
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{
                duration: 0.8,
                ease: [0.77, 0, 0.175, 1],
                delay: 0.6,
              }}
              className="flex justify-between items-center"
            >
              <span
                className="text-xs tracking-[0.2em] uppercase text-[#555]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Loading
              </span>
              <span
                className="text-4xl md:text-5xl font-light text-white tabular-nums"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {Math.round(progress)}
              </span>
            </motion.div>
          </div>

          {/* Bar */}
          <div className="h-[1px] w-full bg-[#222] relative overflow-hidden">
            <motion.div
              className="h-full bg-[#f97316] origin-left"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
