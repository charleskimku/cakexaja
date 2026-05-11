"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const ParallaxIcon = ({ children, xRange, yRange }: { children: React.ReactNode, xRange: number[], yRange: number[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], xRange);
  const y = useTransform(scrollYProgress, [0, 1], yRange);

  return (
    <motion.div ref={ref} style={{ x, y }} className="absolute pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity duration-700">
      {children}
    </motion.div>
  );
};

export default function Contact() {
  const whatsappUrl = "https://wa.me/6282398921109";

  return (
    <section id="contact" className="relative z-10 bg-black py-40 px-6 md:px-12 lg:px-24 overflow-hidden group">
      {/* Background Parallax Elements */}
      <ParallaxIcon xRange={[-50, 50]} yRange={[-100, 100]}>
        <div className="w-16 h-16 rounded-full border border-[#f97316] blur-[2px]" style={{ left: '10%', top: '20%' }} />
      </ParallaxIcon>
      <ParallaxIcon xRange={[100, -100]} yRange={[50, -150]}>
        <div className="w-24 h-24 rounded-full border-2 border-white/5 blur-[1px]" style={{ right: '15%', top: '10%' }} />
      </ParallaxIcon>
      <ParallaxIcon xRange={[-80, 80]} yRange={[150, -50]}>
        <div className="text-8xl font-black text-white/5 select-none" style={{ left: '20%', bottom: '15%' }}>
          DEV
        </div>
      </ParallaxIcon>
      <ParallaxIcon xRange={[120, -120]} yRange={[-100, 100]}>
        <div className="text-8xl font-black text-white/5 select-none font-heading italic" style={{ right: '5%', bottom: '25%' }}>
          CREATIVE
        </div>
      </ParallaxIcon>

      <div className="w-full relative z-10 text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mb-12"
        >
            <p className="text-[#f97316] font-body uppercase tracking-[0.4em] mb-6 inline-block border-b border-[#f97316]/30 pb-2">
                Ready to work together?
            </p>
        </motion.div>

        <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-9xl font-bold font-heading mb-16 leading-tight"
        >
            Let's build <br /> something <span className="text-transparent" style={{ WebkitTextStroke: '2px #f97316' }}>LEGENDARY</span>.
        </motion.h2>

        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col items-center gap-8"
        >
            <p className="text-gray-400 text-xl md:text-2xl font-body max-w-xl leading-relaxed mb-8">
                I'm currently accepting new projects and would love to hear about your vision. 
            </p>
            
            <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-4 md:gap-10 px-5 md:px-12 py-2 md:py-4 rounded-full overflow-hidden border border-[#f97316] md:border-white/20 bg-[#f97316]/10 md:bg-transparent transition-all duration-500 hover:border-[#f97316] active:scale-95"
            >
                {/* Background fill animation */}
                <span className="absolute inset-0 w-full h-full bg-[#f97316] translate-y-full group-hover:translate-y-0 transition-transform duration-[600ms] ease-[cubic-bezier(0.77,0,0.175,1)]" />
                
                <span className="relative z-10 text-[11px] sm:text-[12px] md:text-xs font-body tracking-[0.1em] md:tracking-[0.3em] uppercase text-white font-medium group-hover:text-white transition-colors duration-500 whitespace-nowrap">
                    Message on WhatsApp
                </span>
                
                <div className="relative z-10 w-9 h-9 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-white text-black group-hover:bg-white group-hover:text-[#f97316] transition-all duration-500 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] shrink-0">
                    <span className="text-base md:text-xl transform -rotate-45 group-hover:rotate-0 transition-transform duration-500">→</span>
                </div>
            </a>

            <div className="mt-20 flex flex-wrap justify-center gap-12 text-[#555] font-body text-sm tracking-widest uppercase">
                <a href="mailto:charleskimku@gmail.com" className="hover:text-[#f97316] transition-colors pb-1 border-b border-transparent hover:border-[#f97316]">Email Me</a>
                <a href="#" className="hover:text-[#f97316] transition-colors pb-1 border-b border-transparent hover:border-[#f97316]">LinkedIn</a>
                <a href="#" className="hover:text-[#f97316] transition-colors pb-1 border-b border-transparent hover:border-[#f97316]">GitHub</a>
                <a href="#" className="hover:text-[#f97316] transition-colors pb-1 border-b border-transparent hover:border-[#f97316]">Behance</a>
            </div>
        </motion.div>
      </div>
    </section>
  );
}
