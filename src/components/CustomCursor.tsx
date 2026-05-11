"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const mousePos = useRef({ x: 0, y: 0 });
  const followerPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      setIsVisible(true);

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const interactiveElements = () => {
      const elements = document.querySelectorAll(
        'a, button, [data-cursor="pointer"], input, textarea, select'
      );
      elements.forEach((el) => {
        el.addEventListener("mouseenter", () => setIsHovering(true));
        el.addEventListener("mouseleave", () => setIsHovering(false));
      });
    };

    // Follower animation loop
    let animationId: number;
    const animateFollower = () => {
      const dx = mousePos.current.x - followerPos.current.x;
      const dy = mousePos.current.y - followerPos.current.y;
      followerPos.current.x += dx * 0.08;
      followerPos.current.y += dy * 0.08;

      if (followerRef.current) {
        followerRef.current.style.transform = `translate(${followerPos.current.x}px, ${followerPos.current.y}px)`;
      }
      animationId = requestAnimationFrame(animateFollower);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    animateFollower();

    // Observe DOM changes for interactive elements
    const observer = new MutationObserver(interactiveElements);
    observer.observe(document.body, { childList: true, subtree: true });
    interactiveElements();

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      cancelAnimationFrame(animationId);
      observer.disconnect();
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Main cursor dot */}
          <div
            ref={cursorRef}
            className="fixed top-0 left-0 pointer-events-none z-[9999]"
            style={{ willChange: "transform" }}
          >
            <motion.div
              animate={{
                width: isHovering ? 60 : 8,
                height: isHovering ? 60 : 8,
                opacity: isHovering ? 0.5 : 1,
              }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="rounded-full -translate-x-1/2 -translate-y-1/2"
              style={{
                background: isHovering
                  ? "rgba(249, 115, 22, 0.4)"
                  : "#f97316",
                mixBlendMode: "difference",
              }}
            />
          </div>

          {/* Follower ring */}
          <div
            ref={followerRef}
            className="fixed top-0 left-0 pointer-events-none z-[9998]"
            style={{ willChange: "transform" }}
          >
            <motion.div
              animate={{
                width: isHovering ? 80 : 36,
                height: isHovering ? 80 : 36,
                borderColor: isHovering
                  ? "rgba(249, 115, 22, 0.6)"
                  : "rgba(255, 255, 255, 0.3)",
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="rounded-full border -translate-x-1/2 -translate-y-1/2"
              style={{ mixBlendMode: "difference" }}
            />
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
