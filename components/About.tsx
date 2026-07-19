"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-[#FAF8F6] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Text Section (6 cols on lg) */}
          <div className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-1">
            {/* Tagline */}
            <div className="flex items-center space-x-2 mb-6">
              <span className="w-6 h-[1px] bg-[#C6A76A]" />
              <span className="text-xs font-sans tracking-[0.35em] uppercase text-[#C6A76A] font-semibold">
                Our Philosophy
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-[#111111] leading-tight mb-8">
              Documenting Genuine Emotions for the{" "}
              <span className="italic font-normal text-[#C6A76A]">
                Digital Generation
              </span>
            </h2>

            {/* Paragraphs */}
            <div className="space-y-6 text-[#444444] text-base md:text-lg font-sans font-light leading-relaxed max-w-2xl">
              <p>
                Luxee.Vow creates timeless wedding and event content designed for
                today's digital generation. We believe every laugh, every tear,
                every celebration, and every detail deserves to be remembered.
              </p>
              <p>
                Not only through traditional photography and videography, but also
                through authentic, real-time content that allows couples and event
                organizers to relive their special moments immediately.
              </p>
            </div>

            {/* Distinction Highlight */}
            <div className="mt-12 p-8 border-l-2 border-[#C6A76A] bg-white rounded-r-xl shadow-sm max-w-xl">
              <span className="text-xs font-sans tracking-[0.2em] uppercase text-[#C6A76A] font-bold block mb-3">
                Our Distinction
              </span>
              <p className="font-serif text-lg italic text-[#111111] leading-relaxed">
                "We do <span className="font-bold text-[#C6A76A] not-italic">NOT</span> organize your event. We do <span className="font-bold text-[#C6A76A] not-italic">NOT</span> create your event concept. We focus on capturing the authentic moments and creating the digital memories you'll treasure forever."
              </p>
            </div>
          </div>

          {/* Image Section (5 cols on lg) */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="relative group">
              {/* Decorative Frame */}
              <div className="absolute -inset-4 border border-[#C6A76A]/20 rounded-[28px] pointer-events-none transition-transform duration-700 group-hover:scale-[1.02]" />

              {/* Main Image */}
              <div className="relative overflow-hidden rounded-[24px] shadow-xl bg-[#EAEAEA]">
                <Image
                  src="/about_portrait.png"
                  alt="Luxee.Vow Editorial Portrait"
                  width={600}
                  height={800}
                  className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-105"
                  priority
                />
              </div>

              {/* floating badge */}
              <div className="absolute -bottom-6 -left-6 bg-white border border-[#EAEAEA] p-6 rounded-2xl shadow-lg hidden md:block max-w-[200px]">
                <span className="text-[#C6A76A] font-serif text-3xl font-bold block mb-1">
                  100%
                </span>
                <span className="text-[10px] uppercase font-sans tracking-wider text-[#444444] font-semibold leading-normal block">
                  Authentic Cinematic Moments
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
