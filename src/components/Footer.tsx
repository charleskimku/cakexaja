"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export default function Footer() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [-100, 0]);
  const opacity = useTransform(scrollYProgress, [0.5, 1], [0, 1]);
  const scale = useTransform(scrollYProgress, [0.5, 1], [0.8, 1]);

  return (
    <footer ref={containerRef} className="relative z-10 bg-black pt-40 pb-12 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-16 mb-24 border-t border-white/5 pt-24">
            <div className="max-w-xs">
                <h4 className="text-xl font-heading font-bold mb-6 text-[#f97316]">https.cakex_aja</h4>
                <p className="text-gray-500 font-body leading-relaxed text-sm">
                    Creative Developer specializing in high-end digital experiences. Crafting the web with passion and precision since 2018.
                </p>
            </div>

            <div className="grid grid-cols-2 gap-12 lg:gap-24">
                <div className="space-y-4">
                    <p className="text-[10px] uppercase tracking-[0.4em] text-[#333] font-bold">Explore</p>
                    <ul className="space-y-2 text-sm text-gray-400 font-body">
                        <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
                        <li><a href="#works" className="hover:text-white transition-colors">Works</a></li>
                        <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                        <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                    </ul>
                </div>
                <div className="space-y-4">
                    <p className="text-[10px] uppercase tracking-[0.4em] text-[#333] font-bold">Socials</p>
                    <ul className="space-y-2 text-sm text-gray-400 font-body">
                        <li><a href="#" className="hover:text-white transition-colors">X / Twitter</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Dribbble</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">CodePen</a></li>
                    </ul>
                </div>
            </div>
            
            <div className="text-right hidden lg:block">
                <p className="text-[10px] uppercase tracking-[0.4em] text-[#333] font-bold mb-4">Availability</p>
                <div className="flex items-center gap-2 justify-end">
                    <div className="w-[10px] h-[10px] rounded-full bg-[#f97316] animate-pulse" />
                    <span className="text-sm font-body text-gray-400">Open for new projects</span>
                </div>
            </div>
        </div>

        <div className="relative pt-12">
            <motion.div 
               style={{ y, opacity, scale }}
               className="text-[12vw] md:text-[18vw] lg:text-[22vw] font-heading font-black text-white/5 leading-none select-none text-center transform-gpu"
            >
                HTTPS.<span className="text-white/10">CAKEX_AJA</span>
            </motion.div>
        </div>

        <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest text-[#555] font-body">
            <p>© 2024 https.cakex_aja. All Rights Reserved.</p>
            <div className="flex gap-12">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
            <p>Designed & Developed with ❤️</p>
        </div>
      </div>
    </footer>
  );
}
