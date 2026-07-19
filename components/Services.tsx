"use client";

import React, { useState } from "react";
import {
  Heart,
  Video,
  Sparkles,
  Camera,
  Instagram,
  Clapperboard,
  Briefcase,
  Cake,
  Gem,
  GraduationCap,
  Trophy,
  Music,
  X,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ServiceItem {
  id: string;
  title: string;
  icon: React.ComponentType<any>;
  shortDesc: string;
  longDesc: string;
  deliverables: string[];
  timeline: string;
}

const servicesList: ServiceItem[] = [
  {
    id: "wedding",
    title: "Wedding Content Creator",
    icon: Heart,
    shortDesc: "Cinematic vertical coverage of your wedding day, focusing on raw emotions and candid highlights.",
    longDesc: "Your wedding happens once. We act as your social media bestie, following you throughout the day to capture all the unseen behind-the-scenes moments, raw reactions, and emotional highlight reels. We work alongside your main photographer/videographer to deliver instant memories you can share immediately.",
    deliverables: [
      "Raw video files (captured on premium iPhone 15/16 Pro Max in 4K)",
      "3-5 fully edited Instagram Reels / TikTok drafts",
      "Curated highlights folder delivered within 24 hours",
    ],
    timeline: "Delivered within 24 hours of event wrap-up.",
  },
  {
    id: "event",
    title: "Event Content Creator",
    icon: Video,
    shortDesc: "Dynamic coverage for general events, public gatherings, and social functions.",
    longDesc: "From festivals to grand openings, we capture the vibe, atmosphere, and crowd interaction. We build engaging content that tells the story of your event and boosts your online brand presence.",
    deliverables: [
      "100+ raw video clips of event atmosphere & details",
      "2 polished highlight reels ready for publishing",
      "Instagram Stories real-time content feed",
    ],
    timeline: "24 to 48 hours delivery.",
  },
  {
    id: "sameday",
    title: "Same Day Edit Content",
    icon: Sparkles,
    shortDesc: "Get cinematic edits edited and delivered on the very same day of your event.",
    longDesc: "Relive your morning ceremony at your evening reception. Our dedicated on-site editor stitches together the highlight reels, transitions, and emotional moments during the day, letting you and your guests watch your love story unfold in real time.",
    deliverables: [
      "1 ready-to-post high definition reel (60s format)",
      "Curated Instagram Stories package delivered mid-event",
    ],
    timeline: "Delivered on-site during reception/before event wraps up.",
  },
  {
    id: "bts",
    title: "Behind The Scenes Coverage",
    icon: Camera,
    shortDesc: "Documenting the preparation, candid details, and unseen setup work.",
    longDesc: "The magic happens in the details. We document the morning prep, the vendor setups, makeup sessions, emotional chats, and laughter behind closed doors. Perfect for showing the real journey behind your event.",
    deliverables: [
      "Unfiltered BTS video catalog",
      "1 dedicated BTS montage edit",
      "Vendor appreciation story pack",
    ],
    timeline: "Delivered within 24 hours.",
  },
  {
    id: "reels",
    title: "Instagram Reels",
    icon: Instagram,
    shortDesc: "Premium styled Instagram content utilizing viral audio and luxury edits.",
    longDesc: "We specialize in the Instagram aesthetic—clean typography, gold-toned color grades, seamless transitions, and trending audios. We optimize each video specifically for the Instagram algorithm.",
    deliverables: [
      "High quality cinematic reels formatted for Instagram (9:16)",
      "Trending audio integration list",
      "Suggested luxury captions and hashtags",
    ],
    timeline: "24-48 hours delivery.",
  },
  {
    id: "tiktok",
    title: "TikTok Content",
    icon: Clapperboard,
    shortDesc: "High energy, fast-paced, and engaging native video formats for TikTok.",
    longDesc: "TikTok demands authenticity and engaging storytelling. We produce raw, high-tempo videos, transitions, soundbites, and challenge styles that help your personal brand or wedding go viral.",
    deliverables: [
      "TikTok-ready interactive videos (9:16)",
      "Hook-focused transitions & text overlays",
    ],
    timeline: "24-48 hours delivery.",
  },
  {
    id: "corporate",
    title: "Corporate Event Content",
    icon: Briefcase,
    shortDesc: "Sleek, professional, and elegant coverage of corporate affairs and launches.",
    longDesc: "Communicate trust and premium corporate identity. We capture press launches, team buildings, board dinners, and conferences. Clean, professional vertical content ready to share on LinkedIn, Instagram, and corporate websites.",
    deliverables: [
      "Clean vertical event highlights",
      "Professional soundbites & keynote extracts",
      "Raw video archives for internal records",
    ],
    timeline: "48 hours delivery.",
  },
  {
    id: "birthday",
    title: "Birthday Event Content",
    icon: Cake,
    shortDesc: "Joyful and aesthetic celebrations captured for your milestone birthdays.",
    longDesc: "Celebrate your special milestone without holding your phone. We document the decoration details, guest greetings, cake cutting, dancing, and heartfelt wishes, turning them into memories you can watch forever.",
    deliverables: [
      "Aesthetic birthday montage reel",
      "All raw clips (candid laughter, decorations)",
      "Insta Stories pack",
    ],
    timeline: "24 hours delivery.",
  },
  {
    id: "engagement",
    title: "Engagement Coverage",
    icon: Gem,
    shortDesc: "Documenting the intimate proposal and engagement ceremony moments.",
    longDesc: "Capturing the suspense, the yes, and the celebratory dinner. We capture the details and reactions discretely so you can stay fully in the moment.",
    deliverables: [
      "1 cinematic proposal/engagement highlight reel",
      "Curated vertical clips of ring details, decor & guests",
    ],
    timeline: "24 hours delivery.",
  },
  {
    id: "graduation",
    title: "Graduation Event Coverage",
    icon: GraduationCap,
    shortDesc: "Celebrating your academic milestones with elegant vertical styling.",
    longDesc: "Your hard work pays off. We document your graduation walk, family hugs, portrait sessions, and cap toss, putting them together in an inspiring, high-end editorial format.",
    deliverables: [
      "1 celebratory graduation reel",
      "Raw video gallery of family portraits & certificate moments",
    ],
    timeline: "24 hours delivery.",
  },
  {
    id: "sports",
    title: "Sports Event Coverage",
    icon: Trophy,
    shortDesc: "High frame rate action shots and cinematic highlights of tournaments.",
    longDesc: "Capture speed, sweat, and glory. We specialize in high-action vertical content, capturing fast-paced sports events (golf, tennis, runs) with cinematic flair.",
    deliverables: [
      "High frame rate action reels (9:16)",
      "Individual player highlights or team summary clip",
    ],
    timeline: "48 hours delivery.",
  },
  {
    id: "entertainment",
    title: "Concert & Entertainment Coverage",
    icon: Music,
    shortDesc: "Capturing stage energy, crowd reactions, and performer highlights.",
    longDesc: "From music concerts to festivals, we focus on stage presence and crowd vibes. We shoot spectacular, light-infused vertical clips perfect for performer socials or event promotions.",
    deliverables: [
      "Dynamic festival/concert summary edit",
      "High quality stage focus clips",
    ],
    timeline: "48 hours delivery.",
  },
];

export default function Services() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const handleInquiry = (serviceTitle: string) => {
    const text = encodeURIComponent(
      `Hello Luxee.Vow, I would like to inquire about the "${serviceTitle}" package for my upcoming event.`
    );
    window.open(`https://wa.me/6289647000008?text=${text}`, "_blank");
  };

  return (
    <section id="services" className="py-24 md:py-32 bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Title Block */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="flex items-center space-x-2 mb-4 justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
            <span className="text-xs font-sans tracking-[0.35em] uppercase text-[#C6A76A] font-semibold">
              Our Expertise
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-[#111111] max-w-2xl leading-tight">
            Cinematic Services Tailored for{" "}
            <span className="italic font-normal text-[#C6A76A]">Your Story</span>
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.05 }}
                onClick={() => setSelectedService(service)}
                className="group border border-[#EAEAEA] rounded-[24px] p-8 hover:border-[#C6A76A]/40 bg-[#FAF8F6] hover:bg-[#FFFFFF] hover:shadow-xl hover:shadow-gold-accent/5 cursor-pointer transition-all duration-500 flex flex-col justify-between min-h-[250px]"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#C6A76A]/10 flex items-center justify-center text-[#C6A76A] mb-6 group-hover:bg-[#C6A76A] group-hover:text-white transition-all duration-500">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-[#111111] mb-3 group-hover:text-[#C6A76A] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-sm font-sans font-light text-[#444444] leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>

                <div className="mt-8 flex items-center text-xs font-sans font-bold uppercase tracking-widest text-[#C6A76A] group-hover:translate-x-2 transition-transform duration-300">
                  Explore Package <ArrowRight className="ml-2 h-3.5 w-3.5" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Elegant Modal System */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative bg-[#FAF8F6] w-full max-w-2xl rounded-[24px] border border-[#EAEAEA] p-8 md:p-10 shadow-2xl z-10 max-h-[85vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-black/5 text-[#444444] hover:text-[#111111] transition-all"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Modal Header */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-[#C6A76A] text-white flex items-center justify-center shadow-lg shadow-[#C6A76A]/20">
                  <selectedService.icon className="h-7 w-7" />
                </div>
                <div>
                  <span className="text-[10px] tracking-[0.2em] uppercase font-sans font-bold text-[#C6A76A]">
                    Exclusive Offerings
                  </span>
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#111111]">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              {/* Description */}
              <div className="border-t border-[#EAEAEA] pt-6 mb-6">
                <h4 className="text-xs uppercase font-sans tracking-[0.15em] text-[#C6A76A] font-bold mb-3">
                  Service Description
                </h4>
                <p className="text-sm md:text-base font-sans font-light text-[#444444] leading-relaxed">
                  {selectedService.longDesc}
                </p>
              </div>

              {/* Deliverables Checklist */}
              <div className="mb-6">
                <h4 className="text-xs uppercase font-sans tracking-[0.15em] text-[#C6A76A] font-bold mb-4">
                  What You Receive
                </h4>
                <ul className="space-y-3">
                  {selectedService.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start text-sm text-[#444444]">
                      <CheckCircle className="h-4 w-4 text-[#C6A76A] mr-3 mt-0.5 flex-shrink-0" />
                      <span className="font-sans font-light leading-snug">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Timeline Info */}
              <div className="mb-8 p-4 bg-white border border-[#EAEAEA] rounded-xl flex items-center justify-between">
                <span className="text-xs font-sans font-semibold text-[#111111] uppercase tracking-wider">
                  Delivery Speed
                </span>
                <span className="text-xs font-sans font-bold text-[#C6A76A]">
                  {selectedService.timeline}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => handleInquiry(selectedService.title)}
                  className="flex-1 inline-flex items-center justify-center px-6 py-3.5 rounded-full font-sans text-xs font-bold tracking-widest uppercase bg-[#C6A76A] hover:bg-[#B59659] text-white transition-all shadow-md hover:shadow-lg shadow-[#C6A76A]/10"
                >
                  Inquire via WhatsApp
                </button>
                <button
                  onClick={() => setSelectedService(null)}
                  className="px-6 py-3.5 rounded-full font-sans text-xs font-bold tracking-widest uppercase border border-[#EAEAEA] hover:border-[#111111] text-[#444444] hover:text-[#111111] transition-all"
                >
                  Close Details
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
