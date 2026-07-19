"use client";

import React from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const targetElement = document.querySelector(id);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-black text-white"
    >
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-[1.05]"
          poster="/portfolio_wedding_1.png"
        >
          <source
            src="https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c054ba208d204f5a7690558ec7cb3f2f&profile_id=139&oauth2_token_id=57447761"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
        {/* Dark Elegant Overlay */}
        <div className="absolute inset-0 bg-black/55 backdrop-blur-[1px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">
        {/* Subtitle / Category */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 flex items-center space-x-2"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
          <span className="text-xs font-sans tracking-[0.4em] uppercase text-[#C6A76A] font-semibold">
            Digital Content Creation
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold tracking-tight mb-8 max-w-4xl leading-[1.1]"
        >
          Capturing Moments <br />
          <span className="text-[#C6A76A] italic font-normal">Beyond Memories</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-lg md:text-xl font-sans font-light text-white/80 max-w-2xl mb-12 leading-relaxed"
        >
          Your wedding happens once. Your memories deserve to last forever through
          beautifully crafted cinematic vertical content.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full"
        >
          <button
            onClick={() => scrollToSection("#contact")}
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full font-sans text-xs font-bold tracking-widest uppercase bg-[#C6A76A] hover:bg-[#B59659] text-white transition-all duration-300 hover:shadow-xl hover:shadow-[#C6A76A]/25 group"
          >
            Book Your Date
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          <button
            onClick={() => scrollToSection("#portfolio")}
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full font-sans text-xs font-bold tracking-widest uppercase border border-white/30 hover:border-white text-white hover:bg-white/10 transition-all duration-300"
          >
            View Portfolio
          </button>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center cursor-pointer">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          onClick={() => scrollToSection("#about")}
          className="flex flex-col items-center text-white/60 hover:text-white transition-colors"
        >
          <span className="text-[9px] tracking-[0.3em] uppercase mb-2 font-sans font-medium">
            Discover More
          </span>
          <ChevronDown className="h-4 w-4 text-[#C6A76A]" />
        </motion.div>
      </div>
    </section>
  );
}
