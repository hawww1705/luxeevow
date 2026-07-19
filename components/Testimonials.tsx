"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatarUrl: string;
  stars: number;
}

const testimonialsData: TestimonialItem[] = [
  {
    id: "t1",
    quote: "Luxee.Vow was the best investment we made for our wedding! By the time we woke up the next morning, we had an entire folder of high-quality vertical reels and raw moments to share. The same-day edit was a hit at our evening reception!",
    name: "Sarah & Aditia",
    role: "Bride & Groom",
    avatarUrl: "/client_avatar.png",
    stars: 5,
  },
  {
    id: "t2",
    quote: "As an event organizer, having Luxee.Vow on site changes everything. They captured the absolute hype of our launch event in modern vertical format. They deliver so fast and understand trending music and pacing perfectly.",
    name: "Hansen Wijaya",
    role: "CEO, Nexa Summit",
    avatarUrl: "/client_avatar_2.png",
    stars: 5,
  },
  {
    id: "t3",
    quote: "Having Luxee.Vow capture my outdoor birthday dinner was incredible. They worked so discretely, yet got every candid laugh, decoration detail, and dance step. My friends were wowed by the reels we posted the next morning!",
    name: "Nadine Kirana",
    role: "Aesthetic Influencer",
    avatarUrl: "/client_avatar_3.png",
    stars: 5,
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(
      () =>
        setActiveIndex((prevIndex) =>
          prevIndex === testimonialsData.length - 1 ? 0 : prevIndex + 1
        ),
      6000 // auto-slide every 6s
    );

    return () => {
      resetTimeout();
    };
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="testimonials"
      className="py-24 md:py-32 bg-[#FAF8F6] relative overflow-hidden"
    >
      {/* Decorative background gradients */}
      <div className="absolute left-0 bottom-0 w-[300px] h-[300px] rounded-full bg-[#C6A76A]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        {/* Title Block */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center space-x-2 mb-4 justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
            <span className="text-xs font-sans tracking-[0.35em] uppercase text-[#C6A76A] font-semibold">
              Love Letters
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-[#111111] max-w-2xl leading-tight">
            Stories Shared by{" "}
            <span className="italic font-normal text-[#C6A76A]">Our Clients</span>
          </h2>
        </div>

        {/* Testimonials Glass Carousel */}
        <div className="relative">
          {/* Main Card */}
          <div className="glass-luxury rounded-[32px] p-8 md:p-16 shadow-xl relative overflow-hidden">
            {/* Quote Icon watermark */}
            <Quote className="absolute top-10 right-10 h-24 w-24 text-[#C6A76A]/10 pointer-events-none select-none" />

            <div className="relative min-h-[220px] flex flex-col justify-between">
              {/* Star rating */}
              <div className="flex items-center space-x-1 text-[#C6A76A] mb-6">
                {[...Array(testimonialsData[activeIndex].stars)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>

              {/* Quote Content */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={testimonialsData[activeIndex].id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="font-serif text-lg md:text-2xl text-[#111111] leading-relaxed italic font-light mb-8"
                >
                  "{testimonialsData[activeIndex].quote}"
                </motion.p>
              </AnimatePresence>

              {/* Author Info */}
              <div className="flex items-center space-x-4 border-t border-[#EAEAEA]/80 pt-6">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow bg-[#EAEAEA]">
                  <Image
                    src={testimonialsData[activeIndex].avatarUrl}
                    alt={testimonialsData[activeIndex].name}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-[#111111]">
                    {testimonialsData[activeIndex].name}
                  </h4>
                  <p className="text-xs font-sans text-[#444444] uppercase tracking-wider">
                    {testimonialsData[activeIndex].role}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 max-w-[120px] mx-auto gap-4">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full border border-[#EAEAEA] bg-white hover:border-[#C6A76A] hover:bg-[#FAF8F6] text-[#444444] hover:text-[#C6A76A] transition-all shadow-sm"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-xs font-sans font-bold text-[#444444] select-none tracking-widest">
              {activeIndex + 1} / {testimonialsData.length}
            </span>
            <button
              onClick={handleNext}
              className="p-3 rounded-full border border-[#EAEAEA] bg-white hover:border-[#C6A76A] hover:bg-[#FAF8F6] text-[#444444] hover:text-[#C6A76A] transition-all shadow-sm"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
