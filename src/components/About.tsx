"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";

const TextReveal = ({ text }: { text: string }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "start 0.2"],
  });

  const words = text.split(" ");

  return (
    <div ref={containerRef} className="flex flex-wrap gap-x-2 md:gap-x-3 gap-y-1">
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const opacity = useTransform(scrollYProgress, [start, end], [0.1, 1]);

        return (
          <motion.span
            key={i}
            style={{ opacity }}
            className="text-2xl md:text-4xl lg:text-6xl font-heading font-medium tracking-tight"
          >
            {word}
          </motion.span>
        );
      })}
    </div>
  );
};

export default function About() {
  return (
    <section id="about" className="relative z-10 bg-black py-24 md:py-40 px-4 md:px-12 lg:px-24">
      <div className="w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* ── LEFT COLUMN ── */}
          <div className="lg:col-span-4 flex flex-col gap-10">

            {/* Photo Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="relative w-full max-w-xs mx-auto lg:mx-0"
            >
              {/* Animated glow ring */}
              <div
                style={{
                  background:
                    "conic-gradient(from 0deg, #f97316, #fb923c, #fbbf24, #f97316)",
                  animation: "spin 6s linear infinite",
                }}
                className="absolute -inset-[2px] rounded-2xl opacity-60 blur-[2px]"
              />

              {/* Glass card */}
              <div className="relative rounded-2xl overflow-hidden bg-[#111] border border-white/10 shadow-2xl">
                <div className="relative w-full aspect-[4/5]">
                  <Image
                    src="/images/cakex.png"
                    alt="Profile photo"
                    fill
                    className="object-cover object-top transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 768px) 90vw, (max-width: 1024px) 40vw, 320px"
                    priority
                  />
                  {/* Gradient overlay bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                </div>

                {/* Status badge */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="absolute bottom-4 left-4 right-4 flex items-center gap-2 bg-black/60 backdrop-blur-md border border-white/10 rounded-xl px-4 py-2.5"
                >
                  <span className="relative flex h-2.5 w-2.5 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f97316] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#f97316]" />
                  </span>
                  <span className="text-xs font-body text-white/80 tracking-wide">
                    Open for collaboration
                  </span>
                </motion.div>
              </div>

              {/* Floating tag top-right */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute -top-4 -right-4 bg-[#f97316] text-black text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg shadow-orange-500/30"
              >
                IT Student
              </motion.div>
            </motion.div>

            {/* Personal Details */}
            <div className="flex flex-col gap-8">
              <div>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-xs uppercase tracking-[0.4em] text-[#f97316] font-body mb-4"
                >
                  Personal Profile
                </motion.p>
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="text-3xl md:text-4xl font-heading font-bold text-white mb-2"
                >
                  Charles Kimku
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-gray-500 font-body italic"
                >
                  "Membangun solusi cerdas dari Papua Tengah."
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="space-y-5 border-l-2 border-[#f97316]/30 pl-6"
              >
                {[
                  { label: "Status", value: "Mahasiswa IT" },
                  { label: "Lahir", value: "Papua Tengah, Indonesia" },
                  { label: "Background", value: "AI & Web Development" },
                ].map((item, idx) => (
                  <div key={idx} className="group cursor-default">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#555] group-hover:text-[#f97316] transition-colors duration-300">
                      {item.label}
                    </p>
                    <p className="text-gray-300 font-body font-medium text-lg">
                      {item.value}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* ── RIGHT COLUMN ── */}
          <div className="lg:col-span-8">
            <TextReveal text=" Web Developer & AI Enthusiast. Saya membangun solusi digital yang minimalis, cerdas, dan fungsional. Bagi saya,  setiap baris kode adalah sebuah cerita." />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 1 }}
              className="mt-20 pt-12 border-t border-white/5 flex flex-col md:flex-row gap-12"
            >
              <div className="flex-1">
                <h4 className="text-sm font-body uppercase tracking-[0.2em] text-[#555] mb-4">
                  Core Philosophy
                </h4>
                <p className="text-gray-400 font-body leading-relaxed">
                  Excellence is not an act, but a habit. I believe in pushing the
                  boundaries of web technologies to deliver experiences that leave
                  a lasting impression. From micro-interactions to
                  macro-architectures, consistency is key.
                </p>
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-body uppercase tracking-[0.2em] text-[#555] mb-4">
                  The Process
                </h4>
                <p className="text-gray-400 font-body leading-relaxed">
                  I bridge the gap between design and development by using tools
                  like Figma and Next.js. My process involves intensive research,
                  rapid prototyping, and meticulous refinement to ensure every
                  project exceeds expectations.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Keyframe for conic-gradient spin */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}

