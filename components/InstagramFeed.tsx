"use client";

import React from "react";
import Image from "next/image";
import { Instagram, Heart, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

interface InstaPost {
  id: string;
  imageUrl: string;
  likes: string;
  comments: string;
}

const instaPosts: InstaPost[] = [
  { id: "i1", imageUrl: "/portfolio_wedding_1.png", likes: "1,240", comments: "98" },
  { id: "i2", imageUrl: "/portfolio_birthday.png", likes: "982", comments: "44" },
  { id: "i3", imageUrl: "/portfolio_wedding_2.png", likes: "1,530", comments: "128" },
];

export default function InstagramFeed() {
  const handleOpenInstagram = () => {
    window.open("https://instagram.com/luxee.vow", "_blank");
  };

  return (
    <section className="py-24 md:py-32 bg-[#FAF8F6]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Title Block */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center space-x-2 mb-4 justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
            <span className="text-xs font-sans tracking-[0.35em] uppercase text-[#C6A76A] font-semibold">
              Social Journal
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-[#111111] max-w-2xl leading-tight">
            Follow Our <span className="italic font-normal text-[#C6A76A]">Journal</span>
          </h2>
          <p className="text-sm md:text-base font-sans font-light text-[#444444] max-w-md mt-6 leading-relaxed">
            Stay updated with our latest wedding behind-the-scenes and real-time edits.
          </p>
        </div>

        {/* 3-Column Instagram Feed */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          {instaPosts.map((post) => (
            <motion.div
              key={post.id}
              whileHover={{ y: -8 }}
              className="relative aspect-square rounded-[24px] overflow-hidden border border-[#EAEAEA] shadow-sm group cursor-pointer"
              onClick={handleOpenInstagram}
            >
              {/* Post Image */}
              <Image
                src={post.imageUrl}
                alt="Instagram feed post"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Hover Tint & Icons Overlay */}
              <div className="absolute inset-0 bg-[#C6A76A]/85 opacity-0 group-hover:opacity-100 transition-all duration-400 flex items-center justify-center space-x-6 text-white z-10">
                <div className="flex items-center space-x-2">
                  <Heart className="h-5 w-5 fill-white text-white" />
                  <span className="font-sans font-bold text-sm">{post.likes}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MessageCircle className="h-5 w-5 fill-white text-white" />
                  <span className="font-sans font-bold text-sm">{post.comments}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <div className="flex justify-center">
          <button
            onClick={handleOpenInstagram}
            className="inline-flex items-center justify-center px-8 py-4 rounded-full font-sans text-xs font-bold tracking-widest uppercase bg-[#111111] hover:bg-[#C6A76A] text-white hover:text-white transition-all duration-300 shadow-md group"
          >
            <Instagram className="h-4 w-4 mr-2.5 transition-transform duration-300 group-hover:rotate-6" />
            View More on Instagram
          </button>
        </div>
      </div>
    </section>
  );
}
