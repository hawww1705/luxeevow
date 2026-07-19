"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQItem {
  q: string;
  a: string;
}

const faqData: FAQItem[] = [
  {
    q: "What does a Content Creator do?",
    a: "A Wedding & Event Content Creator captures raw, organic behind-the-scenes moments specifically designed for social media. We focus on capturing vertical photos and video clips on mobile devices (premium iPhones), editing them into ready-to-post Reels, Stories, or TikTok formats, and delivering all files to you within 24 hours.",
  },
  {
    q: "How is it different from a Photographer or Videographer?",
    a: "Traditional photographers and videographers focus on capturing high-resolution, long-form, heavily edited artistic films and albums that often take weeks or months to deliver. As Content Creators, we shoot vertical behind-the-scenes content on mobile devices, focus on candid and fun moments, and deliver clips immediately (within 24 hours) so you can share your joy in real-time.",
  },
  {
    q: "How soon will content be delivered?",
    a: "We deliver all raw, unedited mobile footage and edited reels via a shared cloud folder link (Google Drive or Dropbox) within 24 hours of your event ending. If you choose our Same-Day Edit package, highlights are delivered on-site during the reception itself.",
  },
  {
    q: "Can you travel outside Central Java?",
    a: "Absolutely. While we are based in Central Java, Indonesia, we are fully available and ready to deploy our crew for projects throughout Indonesia. Travel and accommodation fees will apply based on the location.",
  },
  {
    q: "Do you create same-day edits?",
    a: "Yes! Our Same Day Edit content package is one of our signature services. We edit key moments of your morning preparations, ceremony, and wedding exit on-site and deliver a gorgeous cinematic reel ready to be played during your evening reception or posted on your social feed.",
  },
  {
    q: "How do I reserve a date?",
    a: "Simply click the 'Book Your Date' or 'Book Now' button to fill out our contact inquiry form, which redirects you to our WhatsApp with all pre-filled details. Once we confirm availability and receive your booking deposit, your date is officially locked in our calendar.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 md:py-32 bg-[#FFFFFF]">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        {/* Title Block */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="flex items-center space-x-2 mb-4 justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
            <span className="text-xs font-sans tracking-[0.35em] uppercase text-[#C6A76A] font-semibold">
              FAQ
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-[#111111] max-w-2xl leading-tight">
            Frequently Asked <span className="italic font-normal text-[#C6A76A]">Questions</span>
          </h2>
        </div>

        {/* Accordions */}
        <div className="space-y-6">
          {faqData.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="border-b border-[#EAEAEA] pb-6 last:border-b-0"
              >
                <button
                  onClick={() => toggleItem(idx)}
                  className="w-full flex justify-between items-center text-left py-4 focus:outline-none group"
                >
                  <span className="font-serif text-lg md:text-xl font-semibold text-[#111111] group-hover:text-[#C6A76A] transition-colors duration-300">
                    {item.q}
                  </span>
                  <div className="ml-4 w-8 h-8 rounded-full border border-[#EAEAEA] flex items-center justify-center text-[#444444] group-hover:text-[#C6A76A] group-hover:border-[#C6A76A] transition-all flex-shrink-0">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-2 pb-4 pr-12 text-sm md:text-base font-sans font-light text-[#444444] leading-relaxed">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
