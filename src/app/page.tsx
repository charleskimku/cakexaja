"use client";

import { useState, useEffect } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import SequenceScroll from "@/components/SequenceScroll";
import CustomCursor from "@/components/CustomCursor";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Services from "@/components/Services";
import Marquee from "@/components/Marquee";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <main className="relative bg-black min-h-screen">
      <CustomCursor />
      
      {loading && (
        <Preloader onComplete={() => setLoading(false)} />
      )}

      {!loading && (
        <SmoothScroll>
          <Navbar />
          
          <SequenceScroll />
          
          <div className="-mt-[100vh] relative z-10 bg-black shadow-[0_-50px_100px_rgba(0,0,0,1)]">
            <About />
            <Projects />
            <Marquee />
            <Services />
            <Contact />
            <Footer />
          </div>
        </SmoothScroll>
      )}
    </main>
  );
}
