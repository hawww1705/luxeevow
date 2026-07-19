"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Play, Maximize2, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface PortfolioItem {
  id: string;
  title: string;
  category: "Wedding" | "Corporate" | "Birthday" | "Sports" | "Entertainment" | "Graduation";
  location: string;
  imageUrl: string;
  videoUrl?: string; // Option for video/reels preview
  description: string;
}

const portfolioData: PortfolioItem[] = [
  {
    id: "p1",
    title: "The Royal Vows of Aditia & Sarah",
    category: "Wedding",
    location: "Amanjiwo, Magelang",
    imageUrl: "/portfolio_wedding_1.png",
    description: "An intimate luxury wedding capture highlighting traditional Javanese elegance and real-time social stories.",
  },
  {
    id: "p2",
    title: "Global Tech Summit Launch",
    category: "Corporate",
    location: "Alila Solo",
    imageUrl: "/portfolio_corporate.png",
    description: "Sleek vertical reels coverage documenting stage vibes, keynote speeches, and networking highlights.",
  },
  {
    id: "p3",
    title: "Garden Chic 25th Soiree",
    category: "Birthday",
    location: "Plataran Candi Borobudur",
    imageUrl: "/portfolio_birthday.png",
    description: "Aesthetic warm light birthday dinner story reels focusing on decoration details and laughter.",
  },
  {
    id: "p4",
    title: "Elite Golf Tournament Series",
    category: "Sports",
    location: "Merapi Golf Course, Yogyakarta",
    imageUrl: "/portfolio_sports.png",
    description: "Dynamic high-action video reels showcasing golfer swings, award ceremonies, and branding highlights.",
  },
  {
    id: "p5",
    title: "Indie Music Soundwave Festival",
    category: "Entertainment",
    location: "PRPP Marina, Semarang",
    imageUrl: "/portfolio_entertainment.png",
    description: "Raw energy footage, stage transitions, and massive crowd engagement vertical highlights.",
  },
  {
    id: "p6",
    title: "Elegance Graduation Celebration",
    category: "Graduation",
    location: "Diponegoro University, Semarang",
    imageUrl: "/portfolio_graduation.png",
    description: "A clean, editorial portrait and reels setup capture for graduates to celebrate their milestone immediately.",
  },
  {
    id: "p7",
    title: "Warm Golden Hour Reception",
    category: "Wedding",
    location: "Tentrem Hotel, Semarang",
    imageUrl: "/portfolio_wedding_2.png",
    description: "Highlight coverage of the grand wedding ballroom reception, warm flower decor, and same day highlights.",
  },
];

const categories: ("All" | PortfolioItem["category"])[] = [
  "All",
  "Wedding",
  "Corporate",
  "Birthday",
  "Sports",
  "Entertainment",
  "Graduation",
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<"All" | PortfolioItem["category"]>("All");
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);

  const filteredData =
    activeCategory === "All"
      ? portfolioData
      : portfolioData.filter((item) => item.category === activeCategory);

  const handleInquiry = (eventTitle: string) => {
    const text = encodeURIComponent(
      `Hello Luxee.Vow, I love your portfolio for "${eventTitle}" and want to ask about similar coverage options.`
    );
    window.open(`https://wa.me/6289647000008?text=${text}`, "_blank");
  };

  return (
    <section id="portfolio" className="py-24 md:py-32 bg-[#FAF8F6]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="w-6 h-[1px] bg-[#C6A76A]" />
              <span className="text-xs font-sans tracking-[0.35em] uppercase text-[#C6A76A] font-semibold">
                Featured Work
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-[#111111] leading-tight">
              Moments We Have <span className="italic font-normal text-[#C6A76A]">Crafted</span>
            </h2>
          </div>

          {/* Filter Categories */}
          <div className="flex flex-wrap gap-2 max-w-full md:max-w-[60%] justify-start md:justify-end">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full font-sans text-xs tracking-wider uppercase font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-[#C6A76A] text-white shadow-md shadow-[#C6A76A]/10"
                    : "bg-white hover:bg-white/80 text-[#444444] border border-[#EAEAEA] hover:border-[#C6A76A]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Pinterest Masonry Grid */}
        <motion.div layout className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          <AnimatePresence mode="popLayout">
            {filteredData.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="break-inside-avoid relative group overflow-hidden rounded-[24px] border border-[#EAEAEA] bg-white shadow-sm cursor-pointer"
                onClick={() => setLightboxItem(item)}
              >
                {/* Image Wrap */}
                <div className="relative overflow-hidden w-full aspect-[3/4] md:aspect-auto">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    width={450}
                    height={600}
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle Dark Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 md:p-8" />
                </div>

                {/* Hover Content (Static for Mobile, Absolute Hover overlay for Desktop) */}
                <div className="p-6 md:absolute md:inset-x-0 md:bottom-0 md:p-8 md:text-white md:opacity-0 md:group-hover:opacity-100 transition-all duration-500 z-10 flex flex-col justify-end">
                  <span className="text-[10px] font-sans tracking-[0.2em] uppercase text-[#C6A76A] font-bold block mb-2">
                    {item.category} • {item.location}
                  </span>
                  <h3 className="text-lg md:text-xl font-serif font-semibold text-[#111111] md:text-white mb-4">
                    {item.title}
                  </h3>
                  <span className="inline-flex items-center text-xs font-sans font-bold uppercase tracking-widest text-[#C6A76A] md:text-white group-hover:underline">
                    View Story <Maximize2 className="ml-2 h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Gallery Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxItem(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-sm"
            />

            {/* Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="relative w-full max-w-4xl bg-white rounded-[24px] overflow-hidden shadow-2xl z-10 grid grid-cols-1 md:grid-cols-12 max-h-[90vh] md:max-h-auto overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute top-6 right-6 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white transition-all z-20"
                aria-label="Close Lightbox"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Left Side: Large Photo Preview (7 cols) */}
              <div className="md:col-span-7 bg-[#EAEAEA] relative flex items-center justify-center min-h-[300px]">
                <Image
                  src={lightboxItem.imageUrl}
                  alt={lightboxItem.title}
                  width={600}
                  height={800}
                  className="w-full h-full object-cover max-h-[70vh]"
                />
              </div>

              {/* Right Side: Editorial Info (5 cols) */}
              <div className="md:col-span-5 p-8 md:p-10 flex flex-col justify-between bg-[#FAF8F6]">
                <div className="space-y-6">
                  <div>
                    <span className="text-[10px] font-sans tracking-[0.2em] uppercase text-[#C6A76A] font-bold block mb-2">
                      {lightboxItem.category}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#111111] leading-tight">
                      {lightboxItem.title}
                    </h3>
                  </div>

                  <div className="space-y-1 font-sans text-xs text-[#444444]">
                    <p className="font-semibold text-[#111111]">Location</p>
                    <p>{lightboxItem.location}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="font-semibold font-sans text-xs text-[#111111]">Story Concept</p>
                    <p className="text-sm font-sans font-light text-[#444444] leading-relaxed">
                      {lightboxItem.description}
                    </p>
                  </div>
                </div>

                <div className="mt-12 space-y-4">
                  <button
                    onClick={() => handleInquiry(lightboxItem.title)}
                    className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full font-sans text-xs font-bold tracking-widest uppercase bg-[#C6A76A] hover:bg-[#B59659] text-white transition-all"
                  >
                    Discuss Similar Coverage
                  </button>
                  <button
                    onClick={() => setLightboxItem(null)}
                    className="w-full text-center text-xs font-sans font-bold uppercase tracking-widest text-[#444444] hover:text-[#111111] transition-colors"
                  >
                    Close Gallery
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
