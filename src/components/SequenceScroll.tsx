"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { useScroll, useTransform, motion, useSpring } from "motion/react";

interface TextSectionProps {
  children: React.ReactNode;
  opacity: any;
  y: any;
  align?: "center" | "left" | "right";
}

const TextSection = ({ children, opacity, y, align = "center" }: TextSectionProps) => {
  const alignClass =
    align === "center"
      ? "items-center text-center px-5 sm:px-8 md:px-12"
      : align === "left"
      ? "items-start text-left pl-5 sm:pl-8 md:pl-16 lg:pl-24 pr-5 sm:pr-8"
      : "items-end text-right pr-5 sm:pr-8 md:pr-16 lg:pr-24 pl-5 sm:pl-8";

  return (
    <motion.div
      style={{ opacity, y }}
      className={`absolute inset-0 flex flex-col justify-center pointer-events-none z-10 ${alignClass}`}
    >
      <div className="w-full max-w-4xl">
        {children}
      </div>
    </motion.div>
  );
};

export default function SequenceScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isImagesLoaded, setIsImagesLoaded] = useState(false);

  const frameCount = 192;
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth out the scroll progress for smoother frame transitions
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Map progress to frame index
  const frameIndex = useTransform(smoothProgress, [0, 1], [1, frameCount]);

  // Text animations
  const text1Opacity = useTransform(scrollYProgress, [0, 0.05, 0.15, 0.2], [0, 1, 1, 0]);
  const text1Y = useTransform(scrollYProgress, [0, 0.05, 0.15, 0.2], [50, 0, 0, -50]);

  const text2Opacity = useTransform(scrollYProgress, [0.25, 0.3, 0.4, 0.45], [0, 1, 1, 0]);
  const text2Y = useTransform(scrollYProgress, [0.25, 0.3, 0.4, 0.45], [50, 0, 0, -50]);

  const text3Opacity = useTransform(scrollYProgress, [0.55, 0.6, 0.7, 0.75], [0, 1, 1, 0]);
  const text3Y = useTransform(scrollYProgress, [0.55, 0.6, 0.7, 0.75], [50, 0, 0, -50]);

  const text4Opacity = useTransform(scrollYProgress, [0.85, 0.9, 0.98, 1], [0, 1, 1, 1]);
  const text4Y = useTransform(scrollYProgress, [0.85, 0.9, 0.98, 1], [50, 0, 0, 0]);

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    const preloadImages = () => {
      for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        const num = i.toString().padStart(3, '0');
        img.src = `/sequence/ezgif-frame-${num}.jpg`;
        img.onload = () => {
          loadedCount++;
          if (loadedCount === frameCount) {
            setIsImagesLoaded(true);
          }
        };
        loadedImages.push(img);
      }
      setImages(loadedImages);
    };

    preloadImages();
  }, []);

  // Draw to canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !isImagesLoaded || images.length === 0) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const render = (index: number) => {
      const idx = Math.floor(Math.max(1, Math.min(frameCount, index))) - 1;
      const img = images[idx];
      if (!img) return;

      // Handle object-fit: cover logic
      const canvasWidth = window.innerWidth;
      const canvasHeight = window.innerHeight;

      canvas.width = canvasWidth;
      canvas.height = canvasHeight;

      const imgWidth = img.width;
      const imgHeight = img.height;
      const imgAspect = imgWidth / imgHeight;
      const canvasAspect = canvasWidth / canvasHeight;

      let drawWidth, drawHeight, offsetX, offsetY;

      if (canvasAspect > imgAspect) {
        drawWidth = canvasWidth;
        drawHeight = canvasWidth / imgAspect;
        offsetX = 0;
        offsetY = (canvasHeight - drawHeight) / 2;
      } else {
        drawHeight = canvasHeight;
        drawWidth = canvasHeight * imgAspect;
        offsetX = (canvasWidth - drawWidth) / 2;
        offsetY = 0;
      }

      context.clearRect(0, 0, canvasWidth, canvasHeight);
      context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    const unsubscribe = frameIndex.on("change", (latest) => {
      render(latest);
    });

    // Initial render
    render(frameIndex.get());

    const handleResize = () => render(frameIndex.get());
    window.addEventListener("resize", handleResize);

    return () => {
      unsubscribe();
      window.removeEventListener("resize", handleResize);
    };
  }, [isImagesLoaded, images, frameIndex]);

  return (
    <div ref={containerRef} className="relative h-[500vh] bg-black" id="home">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="block w-full h-full object-cover"
        />

        {/* Overlays nama */}
        <div className="absolute inset-0 pointer-events-none">
          <TextSection opacity={text1Opacity} y={text1Y}>
            <h2 className="text-xl sm:text-2xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-2 sm:mb-4" style={{ fontFamily: "var(--font-heading)" }}>
              My Name is <span className="text-[#f97316]">CHARLES KIMKU</span>.
            </h2>
            <p className="text-[11px] sm:text-sm md:text-xl lg:text-3xl text-gray-400 uppercase tracking-widest" style={{ fontFamily: "var(--font-body)" }}>
              Web Developer &amp; AI-Assisted
            </p>
          </TextSection>

          <TextSection opacity={text2Opacity} y={text2Y} align="left">
            <h2 className="text-lg sm:text-2xl md:text-4xl lg:text-6xl font-bold leading-snug sm:leading-tight" style={{ fontFamily: "var(--font-heading)" }}>
              I craft <span className="text-[#f97316]">digital experiences</span> that push the boundaries of what&apos;s possible on the web.
            </h2>
          </TextSection>

          

          <TextSection opacity={text4Opacity} y={text4Y}>
            <h2 className="text-xl sm:text-3xl md:text-5xl lg:text-7xl font-bold leading-tight mb-5 sm:mb-8 md:mb-12" style={{ fontFamily: "var(--font-heading)" }}>
              Let&apos;s build something <span className="text-[#f97316]">extraordinary</span>.
            </h2>
            <div className="pointer-events-auto">
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-2 sm:gap-4 px-5 py-2.5 sm:px-8 sm:py-4 md:px-10 md:py-5 bg-[#f97316] text-white font-bold rounded-full overflow-hidden transition-all duration-500 hover:scale-105 active:scale-95"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <span className="relative z-10 text-sm sm:text-base md:text-xl">Get in touch</span>
                <motion.span
                  className="text-sm sm:text-base opacity-70"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  →
                </motion.span>
              </a>
            </div>
          </TextSection>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#f97316] to-transparent" />
        </motion.div>
      </div>
    </div>
  );
}
