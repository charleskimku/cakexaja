"use client";

import { motion } from "motion/react";
import Image from "next/image";

const testimonials = [
  
  {
    id: 1,
    name: "",
    role: "",
    image: "",
    quote: ""
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative z-10 bg-black py-40 px-6 md:px-12 lg:px-24">
      <div className="w-full">
        <div className="mb-24 text-center">
            <motion.h2 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="text-5xl md:text-8xl font-bold font-heading mb-6"
            >
                Kind <span className="text-[#f97316]">Words</span>
            </motion.h2>
            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-gray-400 text-lg md:text-xl font-body max-w-2xl mx-auto"
            >
                Feedback from visionary leaders and creative partners I've had the pleasure to work with.
            </motion.p>
        </div>

        <div className="max-w-4xl mx-auto mb-24">
            {testimonials.map((testimonial, index) => (
                <motion.div 
                    key={testimonial.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.8 }}
                    className="relative group bg-[#0a0a0a] border border-white/5 p-10 rounded-[40px] hover:border-[#f97316]/30 transition-all duration-500"
                >
                    <div className="mb-8 relative flex items-center gap-4">
                        <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-[#f97316]/50 transition-colors">
                            <Image 
                                src={testimonial.image}
                                alt={testimonial.name}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <h4 className="font-heading font-bold text-lg">{testimonial.name}</h4>
                            <p className="text-xs uppercase tracking-widest text-[#555] font-body">{testimonial.role}</p>
                        </div>
                        <span className="absolute right-0 top-0 text-7xl text-[#1a1a1a] font-black pointer-events-none group-hover:text-[#f97316]/10 transition-colors opacity-50">
                            "
                        </span>
                    </div>

                    <p className="text-gray-400 font-body leading-relaxed text-base italic relative z-10">
                       {testimonial.quote}
                    </p>
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
