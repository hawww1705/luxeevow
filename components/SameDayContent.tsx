"use client";

import React from "react";
import Image from "next/image";
import { Check, Sparkles, Send, Play } from "lucide-react";
import { motion } from "framer-motion";

export default function SameDayContent() {
  return (
    <section className="py-24 md:py-32 bg-[#FAF8F6] relative overflow-hidden">
      {/* Decorative Blur Background Circle */}
      <div className="absolute right-0 top-1/4 w-[400px] h-[400px] rounded-full bg-[#C6A76A]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Image/Mockup column (5 cols) */}
          <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
            <div className="relative group w-full max-w-[340px]">
              {/* Gold Accent Glowing shadow card */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-[#C6A76A]/20 to-transparent rounded-[32px] blur-xl opacity-80 group-hover:opacity-100 transition-all duration-700" />

              {/* iPhone Mockup frame */}
              <div className="relative rounded-[28px] border border-[#EAEAEA] bg-white p-4 shadow-xl overflow-hidden">
                <div className="relative aspect-[9/16] rounded-[20px] overflow-hidden bg-black">
                  <Image
                    src="/portfolio_wedding_2.png"
                    alt="Same Day Edit Reels Preview"
                    width={360}
                    height={640}
                    className="w-full h-full object-cover"
                  />
                  {/* Glass Card Overlay simulating uploading progress */}
                  <div className="absolute bottom-6 inset-x-6 glass-dark-luxury p-5 rounded-2xl flex items-center justify-between text-white border border-white/10">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-[#C6A76A] flex items-center justify-center animate-pulse">
                        <Sparkles className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#C6A76A]">
                          Live Uploading
                        </p>
                        <p className="text-[8px] font-sans text-white/70">
                          Morning Vows Reel
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-sans font-bold text-white/90">
                      100% Shared
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center order-1 lg:order-2">
            <div className="flex items-center space-x-2 mb-6">
              <span className="w-6 h-[1px] bg-[#C6A76A]" />
              <span className="text-xs font-sans tracking-[0.35em] uppercase text-[#C6A76A] font-semibold">
                Instant Memories
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-[#111111] leading-tight mb-8">
              Same Day Content <br />
              <span className="italic font-normal text-[#C6A76A]">While It Happens</span>
            </h2>

            <p className="text-base md:text-lg font-sans font-light text-[#444444] leading-relaxed mb-8 max-w-2xl">
              Receive beautiful edits and curated social clips while your event is
              still happening. Perfect for sharing directly to Instagram Stories,
              Reels, and TikTok, allowing friends and family to relive the magic instantly.
            </p>

            {/* Feature Points */}
            <div className="space-y-4 max-w-xl">
              <div className="flex items-start">
                <div className="w-5 h-5 rounded-full bg-[#C6A76A]/10 text-[#C6A76A] flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                  <Check className="h-3 w-3" />
                </div>
                <div>
                  <h4 className="text-sm font-sans font-bold text-[#111111] mb-1">
                    Morning Ceremony Ready by Evening Reception
                  </h4>
                  <p className="text-xs md:text-sm font-sans font-light text-[#444444] leading-normal">
                    Let your dinner guests watch the morning preparations and vow exchange in cinematic quality before the main dinner starts.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-5 h-5 rounded-full bg-[#C6A76A]/10 text-[#C6A76A] flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                  <Check className="h-3 w-3" />
                </div>
                <div>
                  <h4 className="text-sm font-sans font-bold text-[#111111] mb-1">
                    Optimized for Immediate Sharing
                  </h4>
                  <p className="text-xs md:text-sm font-sans font-light text-[#444444] leading-normal">
                    Perfect format (9:16 vertical), clean color correction, and sound matches that allow you to post immediately without editing.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-5 h-5 rounded-full bg-[#C6A76A]/10 text-[#C6A76A] flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                  <Check className="h-3 w-3" />
                </div>
                <div>
                  <h4 className="text-sm font-sans font-bold text-[#111111] mb-1">
                    Real-time Behind the Scenes
                  </h4>
                  <p className="text-xs md:text-sm font-sans font-light text-[#444444] leading-normal">
                    Fresh stories capturing natural reactions, funny comments, and dress fittings right as they occur.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
