"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Works", href: "#works" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    setTimeout(() => {
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: "smooth" });
    }, 600);
  };

  return (
    <>
      {/* Floating Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay: 2.5, ease: [0.77, 0, 0.175, 1] }}
        className={`fixed top-0 left-0 right-0 z-[100] px-6 md:px-12 py-4 flex items-center justify-between transition-all duration-500 ${scrolled
            ? "backdrop-blur-xl bg-black/40 border-b border-white/5"
            : ""
          }`}
      >
        {/* Logo */}
        <a
          href="#home"
          className="relative z-[101]"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
        >
          <span
            className="text-2xl font-bold tracking-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            <span className="text-white">Portofolio</span>
            <span className="text-[#f97316]"> Digital</span>
          </span>
        </a>

        {/* Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative z-[101] w-12 h-12 flex flex-col items-center justify-center gap-1.5 group"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={
              isOpen
                ? { rotate: 45, y: 5, backgroundColor: "#fff" }
                : { rotate: 0, y: 0, backgroundColor: "#fff" }
            }
            transition={{ duration: 0.3 }}
            className="w-7 h-[2px] block origin-center"
          />
          <motion.span
            animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.3 }}
            className="w-7 h-[2px] bg-white block"
          />
          <motion.span
            animate={
              isOpen
                ? { rotate: -45, y: -7, backgroundColor: "#fff" }
                : { rotate: 0, y: 0, backgroundColor: "#fff" }
            }
            transition={{ duration: 0.3 }}
            className="w-7 h-[2px] block origin-center"
          />
        </button>
      </motion.nav>

      {/* Fullscreen Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="fullscreen-menu"
            initial={{ clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" }}
            animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
            exit={{ clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" }}
            transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-[99] bg-[#0a0a0a] flex flex-col justify-center"
          >
            <div className="container mx-auto px-8 md:px-16 lg:px-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Nav Links */}
              <div className="lg:col-span-7">
                {navLinks.map((link, i) => (
                  <div key={link.name} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "100%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "100%" }}
                      transition={{
                        duration: 0.6,
                        ease: [0.77, 0, 0.175, 1],
                        delay: 0.1 + i * 0.08,
                      }}
                    >
                      <button
                        onClick={() => handleNavClick(link.href)}
                        className="block py-2 md:py-3 group text-left w-full"
                      >
                        <span className="flex items-center gap-4">
                          <span
                            className="text-xs text-[#555] tracking-wider"
                            style={{ fontFamily: "var(--font-body)" }}
                          >
                            0{i + 1}
                          </span>
                          <span
                            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white group-hover:text-[#f97316] transition-colors duration-300"
                            style={{ fontFamily: "var(--font-heading)" }}
                          >
                            {link.name}
                          </span>
                        </span>
                      </button>
                    </motion.div>
                  </div>
                ))}
              </div>

              {/* Info */}
              <div className="lg:col-span-5 hidden lg:flex flex-col gap-8">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 30 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  <p
                    className="text-sm uppercase tracking-[0.2em] text-[#555] mb-3"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    About
                  </p>
                  <p
                    className="text-[#aaa] text-base leading-relaxed max-w-sm"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                     Creative web developer crafting immersive digital
                     experiences. Specializing in interactive websites, modern
                     web applications, and award-winning designs.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 30 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <p
                    className="text-sm uppercase tracking-[0.2em] text-[#555] mb-3"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    Contact
                  </p>
                  <div className="space-y-1">
                    <a
                      href="https://wa.me/6282398921109"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-[#aaa] hover:text-[#f97316] transition-colors text-sm"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      WhatsApp
                    </a>
                    <a
                      href="mailto:charleskimku@gmail.dev"
                      className="block text-[#aaa] hover:text-[#f97316] transition-colors text-sm"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      hello@cakexaja.com
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 30 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                >
                  <p
                    className="text-sm uppercase tracking-[0.2em] text-[#555] mb-3"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    Social
                  </p>
                  <div className="flex gap-6">
                    {["GitHub", "LinkedIn", "Instagram"].map((social) => (
                      <a
                        key={social}
                        href="#"
                        className="text-[#aaa] hover:text-[#f97316] transition-colors text-sm"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        {social}
                      </a>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
