"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const projects = [
  {
    id: 1,
    title: "E-commerce",
    name: "charles kimku",
    role: "Front-end Developer",
    year: "2026",
    tag: "E-Commerce",
    image: "/images/image.PNG",
    accent: "#f97316",
    url: "selera-entete-artshop.page.gd",
  },
  {
    id: 2,
    title: "Singgah Kopi",
    name: "charles",
    role: "Front-end Developer",
    year: "2026",
    tag: "Branding",
    image: "/images/project-2.png",
    accent: "#00896F",
    url: "#",
  },
  {
    id: 3,
    title: "Vivi Creative Agency",
    name: "charles kimku",
    role: "Front-end Developer",
    year: "2026",
    tag: "Agency",
    image: "/images/project-3.png",
    accent: "#a78bfa",
    url: "#",
  },
  {
    id: 4,
    title: "SaaS Builder",
    name: "charles kimku",
    role: "Front-end Developer",
    year: "2026",
    tag: "SaaS",
    image: "/images/project-4.png",
    accent: "#38bdf8",
    url: "#",
  },
];

/* ──────────────────────────────────────────────
   DESKTOP ROW  — Awwwards editorial list style
─────────────────────────────────────────────── */
const DesktopRow = ({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) => {
  const [hovered, setHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 180, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 180, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      className="relative group border-b border-white/[0.07] last:border-0 overflow-hidden"
    >
      {/* Row content */}
      <Link href={project.url} target="_blank" rel="noopener noreferrer">
        <div className="relative flex items-center gap-6 py-7 px-2 z-10 mix-blend-difference-safe transition-all duration-500">

          {/* Number */}
          <span
            className="font-heading font-black text-5xl md:text-6xl leading-none select-none transition-colors duration-500 shrink-0 w-20 text-right"
            style={{ color: hovered ? project.accent : "rgba(255,255,255,0.06)" }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          {/* Title + meta */}
          <div className="flex-1 min-w-0">
            <h4
              className="font-heading font-bold text-2xl md:text-3xl text-white leading-tight transition-all duration-400 group-hover:translate-x-1.5"
              style={{ letterSpacing: "-0.02em" }}
            >
              {project.title}
            </h4>
            <p className="text-[11px] text-white/30 mt-1 tracking-widest uppercase font-medium">
              {project.role}
            </p>
          </div>

          {/* Right: tag + year + arrow */}
          <div className="flex items-center gap-5 shrink-0">
            <span
              className="hidden md:inline-block text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full border transition-all duration-400"
              style={{
                color: hovered ? project.accent : "rgba(255,255,255,0.3)",
                borderColor: hovered ? `${project.accent}55` : "rgba(255,255,255,0.08)",
                backgroundColor: hovered ? `${project.accent}11` : "transparent",
              }}
            >
              {project.tag}
            </span>
            <span className="text-white/20 text-xs font-mono tracking-widest">{project.year}</span>
            <motion.div
              animate={{ rotate: hovered ? -45 : 0, scale: hovered ? 1.1 : 1 }}
              transition={{ duration: 0.3 }}
              className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/30 group-hover:text-white group-hover:border-white/30 transition-colors duration-300"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 12L12 2M12 2H5M12 2V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.div>
          </div>
        </div>

        {/* Hover background fill */}
        <motion.div
          className="absolute inset-0 z-0 pointer-events-none"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ background: `linear-gradient(90deg, ${project.accent}08 0%, transparent 70%)` }}
        />
      </Link>

      {/* Floating image preview on hover */}
      <motion.div
        className="absolute pointer-events-none z-30 rounded-2xl overflow-hidden shadow-2xl border border-white/10"
        style={{
          width: 220,
          height: 140,
          left: springX,
          top: springY,
          x: "-50%",
          y: "-105%",
        }}
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.88 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image src={project.image} alt={project.title} fill className="object-cover" />
        <div className="absolute inset-0 bg-black/20" />
      </motion.div>
    </motion.div>
  );
};

/* ──────────────────────────────────────────────
   MOBILE CARD  — portrait style, no IMPRA badge
─────────────────────────────────────────────── */
const MobileCard = ({ project }: { project: (typeof projects)[0] }) => (
  <div className="relative aspect-[3/4] w-full rounded-3xl overflow-hidden shadow-2xl">
    <Image src={project.image} alt={project.title} fill className="object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10" />

    {/* Top tag */}
    <div className="absolute top-4 left-4 z-10">
      <span
        className="text-[9px] font-bold tracking-[0.18em] uppercase px-3 py-1.5 rounded-full text-white"
        style={{ backgroundColor: `${project.accent}cc` }}
      >
        {project.tag}
      </span>
    </div>

    {/* Bottom content */}
    <div className="absolute bottom-5 left-5 right-5 z-10">
      <h4 className="text-xl font-bold text-white mb-1 leading-tight">{project.title}</h4>
      <p className="text-sm font-medium text-white/60 mb-3">{project.name}</p>
      <div className="flex items-center justify-between">
        <span className="text-[#34D399] font-bold text-sm tracking-wide">{project.year}</span>
        <Link href={project.url} target="_blank" rel="noopener noreferrer">
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-xl border border-white/15 flex items-center justify-center text-white text-sm transition-all duration-300"
          >
            →
          </motion.div>
        </Link>
      </div>
    </div>
  </div>
);

/* ──────────────────────────────────────────────
   SECTION
─────────────────────────────────────────────── */
export default function Projects() {
  return (
    <section
      id="works"
      className="relative z-10 bg-black py-20 md:py-28 px-4 md:px-12 lg:px-24"
    >
      <div className="max-w-5xl mx-auto">

        {/* ── Header ── */}
        <div className="flex items-end justify-between mb-12 md:mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#f97316] mb-2"
            >
              Selected Work
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.06 }}
              className="text-2xl md:text-3xl font-bold font-heading text-white"
              style={{ letterSpacing: "-0.02em" }}
            >
              Recent <span className="text-[#f97316]">Projects</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            <Link
              href="#"
              className="text-[11px] font-semibold tracking-widest uppercase text-white/30 hover:text-[#f97316] transition-colors duration-300 border-b border-white/10 hover:border-[#f97316]/40 pb-0.5"
            >
              View All ↗
            </Link>
          </motion.div>
        </div>

        {/* ── MOBILE: Swiper ── */}
        <div className="block sm:hidden -mx-4">
          <Swiper
            slidesPerView={1.2}
            centeredSlides={true}
            spaceBetween={14}
            grabCursor={true}
            loop={true}
            pagination={{ clickable: true }}
            modules={[Pagination]}
            className="!pb-10 project-mobile-swiper"
          >
            {projects.map((project) => (
              <SwiperSlide key={project.id}>
                {({ isActive }) => (
                  <motion.div
                    animate={{ scale: isActive ? 1 : 0.9, opacity: isActive ? 1 : 0.45 }}
                    transition={{ duration: 0.35 }}
                  >
                    <MobileCard project={project} />
                  </motion.div>
                )}
              </SwiperSlide>
            ))}
          </Swiper>

          <style>{`
            .project-mobile-swiper .swiper-pagination-bullet {
              width: 6px; height: 6px;
              background: rgba(255,255,255,0.2);
              opacity: 1; border-radius: 9999px;
              transition: all 0.3s;
            }
            .project-mobile-swiper .swiper-pagination-bullet-active {
              width: 20px;
              background: #f97316;
              border-radius: 9999px;
            }
          `}</style>
        </div>

        {/* ── DESKTOP: Awwwards editorial list ── */}
        <div className="hidden sm:block border-t border-white/[0.07]">
          {projects.map((project, index) => (
            <DesktopRow key={project.id} project={project} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}
