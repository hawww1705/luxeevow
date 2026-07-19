"use client";

import React from "react";
import {
  Clock,
  Film,
  Radio,
  Sliders,
  Users,
  Plane,
  Camera,
  Smartphone,
} from "lucide-react";
import { motion } from "framer-motion";

interface ReasonItem {
  title: string;
  desc: string;
  icon: React.ComponentType<any>;
}

const reasonsList: ReasonItem[] = [
  {
    title: "Fast Delivery",
    desc: "Get your edited cinematic files and highlight clips within 24 to 48 hours, ready to relive immediately.",
    icon: Clock,
  },
  {
    title: "Cinematic Storytelling",
    desc: "We focus on real emotional beats, candid angles, and elegant storytelling that capture the heart of the event.",
    icon: Film,
  },
  {
    title: "Real-Time Content",
    desc: "Stories, live clips, and behind-the-scenes moments delivered while your event is still unfolding.",
    icon: Radio,
  },
  {
    title: "Premium Editing",
    desc: "Elegant editorial color grading, matching typography, and transition pacing aligned with luxury standards.",
    icon: Sliders,
  },
  {
    title: "Creative Team",
    desc: "Experienced content creators who are discreet, professional, and understand social media trends natively.",
    icon: Users,
  },
  {
    title: "Ready to Travel",
    desc: "Based in Central Java, we are ready to deploy our crew for destination weddings and events across Indonesia.",
    icon: Plane,
  },
  {
    title: "Professional Equipment",
    desc: "We utilize high-end mobile equipment, stabilizers, and audio solutions for crisp 4K quality outputs.",
    icon: Camera,
  },
  {
    title: "Social Media Ready",
    desc: "Optimized in vertical format (9:16) with trending audio references, ready to post and capture attention.",
    icon: Smartphone,
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="py-24 md:py-32 bg-[#FAF8F6] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Title Block */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="flex items-center space-x-2 mb-4 justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
            <span className="text-xs font-sans tracking-[0.35em] uppercase text-[#C6A76A] font-semibold">
              The Difference
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-[#111111] max-w-2xl leading-tight">
            Why Choose <span className="italic font-normal text-[#C6A76A]">Luxee.Vow</span>
          </h2>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasonsList.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="bg-white border border-[#EAEAEA] rounded-[24px] p-8 hover:border-[#C6A76A]/30 hover:shadow-lg hover:shadow-gold-accent/5 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-[#C6A76A]/10 text-[#C6A76A] flex items-center justify-center mb-6">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-serif font-bold text-[#111111] mb-3">
                  {reason.title}
                </h3>
                <p className="text-xs md:text-sm font-sans font-light text-[#444444] leading-relaxed">
                  {reason.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
