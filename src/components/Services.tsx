"use client";

import { motion } from "motion/react";
import { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const services = [
  {
    id: "01",
    title: "Web Development",
    description:
      "Membangun website yang responsif dan berkinerja tinggi menggunakan React, Next.js, dan arsitektur TypeScript modern. Setiap piksel dirancang untuk kinerja dan aksesibilitas.",
    tags: ["Next.js", "TypeScript", "Vercel"],
    color: "rgba(249, 115, 22, 0.4)",
    accent: "#f97316",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
  },
  {
    id: "02",
    title: "AI Development",
    description:
      "Mengembangkan solusi cerdas berbasis Artificial Intelligence, mulai dari model Machine Learning kustom, Computer Vision (YOLOv8), hingga integrasi NLP dan automasi sistem.",
    tags: ["Python", "Machine Learning", "OpenAI API", "YOLOv8"],
    color: "rgba(0, 137, 111, 0.4)",
    accent: "#00896F",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
      </svg>
    ),
  },
  {
    id: "03",
    title: "UI/UX Design",
    description:
      "Menciptakan pengalaman pengguna yang intuitif dan estetis. Fokus pada desain yang bersih, modern, dan berorientasi pada tujuan untuk meningkatkan engagement pengguna.",
    tags: ["Figma", "User Research", "Prototyping", "Interaction Design"],
    color: "rgba(52, 211, 153, 0.4)",
    accent: "#34D399",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>
      </svg>
    ),
  },
];

/* ──────────────────────────────────────────────
   DESKTOP CARD  — with mouse glow effect
─────────────────────────────────────────────── */
const DesktopCard = ({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative rounded-[2rem] overflow-hidden border border-white/5 hover:border-white/10 transition-all duration-700 bg-[#0a0a0a] p-8 md:p-10 flex flex-col h-full shadow-2xl hover:-translate-y-2"
    >
      {/* Mouse glow */}
      <motion.div
        className="absolute pointer-events-none rounded-full blur-[80px] z-0"
        animate={{ opacity: isHovered ? 1 : 0, left: mousePos.x, top: mousePos.y }}
        style={{ width: 250, height: 250, background: service.color, transform: "translate(-50%,-50%)" }}
      />

      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <span className="text-5xl md:text-6xl font-heading font-black text-white/5 group-hover:text-white/10 transition-colors duration-500 select-none">
            {service.id}
          </span>
          <div
            className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 group-hover:text-white transition-all duration-500"
            style={{ backgroundColor: isHovered ? `${service.accent}22` : undefined, borderColor: isHovered ? `${service.accent}55` : undefined, color: isHovered ? service.accent : undefined }}
          >
            <span className="transform group-hover:rotate-45 transition-transform duration-500 text-xl">↗</span>
          </div>
        </div>

        <h3
          className="text-2xl md:text-3xl font-heading font-bold mb-4 text-white transition-colors duration-500"
          style={{ color: isHovered ? service.accent : "white" }}
        >
          {service.title}
        </h3>

        <p className="text-gray-400 leading-relaxed mb-8 flex-grow text-sm md:text-base group-hover:text-gray-300 transition-colors duration-500">
          {service.description}
        </p>

        <div className="flex flex-wrap gap-2 mt-auto">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white/60 backdrop-blur-md group-hover:border-white/20 transition-all duration-500"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

/* ──────────────────────────────────────────────
   MOBILE CARD  — clean swiper card
─────────────────────────────────────────────── */
const MobileCard = ({ service }: { service: (typeof services)[0] }) => (
  <div className="relative rounded-3xl overflow-hidden bg-[#0f0f0f] border border-white/[0.07] p-7 flex flex-col gap-5 shadow-xl h-full">
    {/* Accent top bar */}
    <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-3xl" style={{ background: `linear-gradient(90deg, ${service.accent}, transparent)` }} />

    {/* Icon + number row */}
    <div className="flex items-center justify-between">
      <div
        className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
        style={{ backgroundColor: `${service.accent}1a`, color: service.accent, border: `1px solid ${service.accent}33` }}
      >
        {service.icon}
      </div>
      <span className="text-4xl font-black font-heading text-white/[0.05] select-none leading-none">
        {service.id}
      </span>
    </div>

    {/* Title */}
    <div>
      <h3 className="text-xl font-bold font-heading text-white leading-snug mb-2">
        {service.title}
      </h3>
      <p className="text-[13px] text-white/45 leading-relaxed">
        {service.description}
      </p>
    </div>

    {/* Tags */}
    <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
      {service.tags.map((tag) => (
        <span
          key={tag}
          className="text-[10px] font-semibold tracking-wide px-2.5 py-1 rounded-full border text-white/50"
          style={{ borderColor: `${service.accent}33`, backgroundColor: `${service.accent}0d` }}
        >
          {tag}
        </span>
      ))}
    </div>
  </div>
);

/* ──────────────────────────────────────────────
   SECTION
─────────────────────────────────────────────── */
export default function Services() {
  return (
    <section
      id="services"
      className="relative z-10 bg-black py-24 md:py-40 px-4 md:px-12 lg:px-24 overflow-hidden"
    >
      <div className="w-full max-w-7xl mx-auto">

        {/* ── Header ── */}
        <div className="mb-14 md:mb-20 text-center flex flex-col items-center">
          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading mb-4 md:mb-6"
          >
            My <span className="text-[#f97316]">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-base md:text-xl max-w-2xl mx-auto leading-relaxed mb-8"
          >
            Providing comprehensive digital solutions to help your business stand out in the crowded online landscape.
          </motion.p>

          <div className="flex items-center justify-center gap-3">
            <div className="w-2 h-2 rounded-full bg-[#f97316] animate-pulse shadow-[0_0_10px_rgba(249,115,22,0.8)]" />
            <span className="text-xs uppercase tracking-widest text-white/40">Available for Freelance</span>
          </div>
        </div>

        {/* ── MOBILE: Swiper ── */}
        <div className="block lg:hidden -mx-4">
          <Swiper
            slidesPerView={1.15}
            centeredSlides={true}
            spaceBetween={14}
            grabCursor={true}
            loop={true}
            pagination={{ clickable: true }}
            modules={[Pagination]}
            className="!pb-12 service-mobile-swiper"
          >
            {services.map((service) => (
              <SwiperSlide key={service.id} className="h-auto">
                {({ isActive }) => (
                  <motion.div
                    className="h-full"
                    animate={{ scale: isActive ? 1 : 0.92, opacity: isActive ? 1 : 0.45 }}
                    transition={{ duration: 0.35 }}
                  >
                    <MobileCard service={service} />
                  </motion.div>
                )}
              </SwiperSlide>
            ))}
          </Swiper>

          <style>{`
            .service-mobile-swiper .swiper-pagination {
              bottom: 0;
            }
            .service-mobile-swiper .swiper-pagination-bullet {
              width: 6px; height: 6px;
              background: rgba(255,255,255,0.15);
              opacity: 1;
              border-radius: 9999px;
              transition: all 0.3s;
              margin: 0 4px !important;
            }
            .service-mobile-swiper .swiper-pagination-bullet-active {
              width: 22px;
              background: #f97316;
              border-radius: 9999px;
            }
          `}</style>
        </div>

        {/* ── DESKTOP: 3-column grid ── */}
        <div className="hidden lg:grid grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <DesktopCard key={service.id} service={service} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}
