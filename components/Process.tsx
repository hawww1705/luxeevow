"use client";

import React from "react";
import { MessageSquare, CalendarCheck, Camera, Layers, Share2 } from "lucide-react";
import { motion } from "framer-motion";

interface ProcessStep {
  number: string;
  title: string;
  icon: React.ComponentType<any>;
  desc: string;
}

const steps: ProcessStep[] = [
  {
    number: "01",
    title: "Consultation",
    icon: MessageSquare,
    desc: "We discuss your mood board, wedding style, preferred trends, and coordination details with your planner.",
  },
  {
    number: "02",
    title: "Booking Confirmation",
    icon: CalendarCheck,
    desc: "Securing your date in our calendar. We lock down the package details and prepare our team assignment.",
  },
  {
    number: "03",
    title: "Event Coverage",
    icon: Camera,
    desc: "Our creator(s) deploy to your venue, working as your digital bestie, capturing organic and candid vibes.",
  },
  {
    number: "04",
    title: "Editing",
    icon: Layers,
    desc: "On-site or rapid post-event edit. We stitch highlights, color-grade, and align clips with trending audio.",
  },
  {
    number: "05",
    title: "Content Delivery",
    icon: Share2,
    desc: "Access your cloud folder containing all curated raw clips and polished reels within 24 hours.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 md:py-32 bg-[#FFFFFF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Title */}
        <div className="flex flex-col items-start mb-20">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-6 h-[1px] bg-[#C6A76A]" />
            <span className="text-xs font-sans tracking-[0.35em] uppercase text-[#C6A76A] font-semibold">
              The Journey
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-[#111111] leading-tight">
            Our Creative <span className="italic font-normal text-[#C6A76A]">Process</span>
          </h2>
        </div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="absolute top-[38px] left-[5%] right-[5%] h-[1px] bg-[#EAEAEA] hidden lg:block z-0" />

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12 lg:gap-8 relative z-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: idx * 0.1 }}
                  className="flex flex-col items-center lg:items-start text-center lg:text-left group"
                >
                  {/* Step Bubble & Number */}
                  <div className="relative mb-6">
                    <div className="w-[76px] h-[76px] rounded-full border border-[#EAEAEA] bg-white group-hover:border-[#C6A76A] group-hover:bg-[#FAF8F6] flex items-center justify-center text-[#111111] group-hover:text-[#C6A76A] transition-all duration-500 shadow-sm relative z-10">
                      <Icon className="h-6 w-6" />
                    </div>
                    {/* Floating Step Number */}
                    <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#C6A76A] text-white flex items-center justify-center font-sans text-[10px] font-bold shadow-md z-20">
                      {step.number}
                    </div>
                  </div>

                  {/* Title & Desc */}
                  <h3 className="text-xl font-serif font-semibold text-[#111111] mb-3 group-hover:text-[#C6A76A] transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-sm font-sans font-light text-[#444444] leading-relaxed max-w-[220px]">
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
