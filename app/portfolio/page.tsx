"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Portfolio from "@/components/Portfolio";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import WhatsAppBubble from "@/components/WhatsAppBubble";

export default function PortfolioPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Sticky Navbar */}
      <Navbar />

      <main className="flex-grow pt-24">
        {/* Editorial Page Header */}
        <section className="py-20 md:py-28 bg-[#FAF8F6] border-b border-[#EAEAEA] relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#C6A76A]/5 via-transparent to-transparent pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center text-center">
            {/* Back Button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <Link
                href="/"
                className="inline-flex items-center space-x-2 text-xs font-sans font-bold uppercase tracking-widest text-[#C6A76A] hover:text-[#111111] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Return to Home</span>
              </Link>
            </motion.div>

            {/* Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="flex items-center space-x-2 mb-4"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
              <span className="text-xs font-sans tracking-[0.4em] uppercase text-[#C6A76A] font-semibold">
                The Journal
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-[#111111] tracking-tight mb-6"
            >
              Our Complete <span className="italic font-normal text-[#C6A76A]">Portfolio</span>
            </motion.h1>

            {/* Intro text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="text-sm md:text-base font-sans font-light text-[#444444] max-w-xl leading-relaxed"
            >
              Browse our collection of cinematic memories, vertical reels, and behind-the-scenes moments crafted for luxury weddings, corporate launches, and personal celebrations.
            </motion.p>
          </div>
        </section>

        {/* Portfolio Masonry & Filters Grid */}
        <Portfolio />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Quick Chat Bubble */}
      <WhatsAppBubble />
    </div>
  );
}
