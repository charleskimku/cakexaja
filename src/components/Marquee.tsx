"use client";

import { motion } from "motion/react";

const skills = [
  "NEXT.JS", "TYPESCRIPT", "TAILWIND CSS", "MOTION", "FIGMA", "REACT", "GSAP", "THREESJS", "WEBGL", "NODE.JS", "VERCEL", "UI/UX", "CREATIVE DEV"
];

export default function Marquee() {
  return (
    <section className="relative z-10 bg-black py-24 overflow-hidden border-y border-white/5">
      <div className="flex whitespace-nowrap marquee-track">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex gap-24 items-center pl-24">
            {skills.map((skill) => (
              <span 
                key={skill} 
                className="text-6xl md:text-9xl font-heading font-black text-transparent hover:text-white transition-colors duration-500"
                style={{ WebkitTextStroke: '1px rgba(255, 255, 255, 0.1)' }}
              >
                {skill}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
