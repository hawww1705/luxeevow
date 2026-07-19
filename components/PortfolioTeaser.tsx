"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Maximize2 } from "lucide-react";
import { motion } from "framer-motion";

interface TeaserItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

const teaserData: TeaserItem[] = [
  {
    id: "p1",
    title: "The Royal Vows of Aditia & Sarah",
    category: "Wedding",
    imageUrl: "/portfolio_wedding_1.png",
  },
  {
    id: "p2",
    title: "Global Tech Summit Launch",
    category: "Corporate",
    imageUrl: "/portfolio_corporate.png",
  },
  {
    id: "p3",
    title: "Garden Chic 25th Soiree",
    category: "Birthday",
    imageUrl: "/portfolio_birthday.png",
  },
];

export default function PortfolioTeaser() {
  return (
    <section className="py-24 md:py-32 bg-[#FAF8F6]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header Block */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center space-x-2 mb-4 justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
            <span className="text-xs font-sans tracking-[0.35em] uppercase text-[#C6A76A] font-semibold">
              The Journal Preview
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-[#111111] max-w-2xl leading-tight">
            Featured Moments We <span className="italic font-normal text-[#C6A76A]">Have Captured</span>
          </h2>
        </div>

        {/* 3 Columns Preview Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {teaserData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="relative group overflow-hidden rounded-[24px] border border-[#EAEAEA] bg-white shadow-sm cursor-pointer"
            >
              <Link href="/portfolio" className="block w-full h-full">
                <div className="relative overflow-hidden aspect-[3/4]">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 md:p-8" />
                </div>

                {/* Info */}
                <div className="p-6 md:absolute md:inset-x-0 md:bottom-0 md:p-8 md:text-white md:opacity-0 md:group-hover:opacity-100 transition-all duration-500 z-10 flex flex-col justify-end">
                  <span className="text-[10px] font-sans tracking-[0.2em] uppercase text-[#C6A76A] font-bold block mb-2">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-serif font-semibold text-[#111111] md:text-white mb-4">
                    {item.title}
                  </h3>
                  <span className="inline-flex items-center text-xs font-sans font-bold uppercase tracking-widest text-[#C6A76A] md:text-white group-hover:underline">
                    View Story <Maximize2 className="ml-2 h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View Full Portfolio Button */}
        <div className="flex justify-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full font-sans text-xs font-bold tracking-widest uppercase bg-[#C6A76A] hover:bg-[#B59659] text-white transition-all duration-300 hover:shadow-xl hover:shadow-[#C6A76A]/20 group"
          >
            Explore Complete Portfolio
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
