"use client";

import React, { useRef, useState } from "react";
import { Instagram, Volume2, VolumeX, Heart, MessageCircle, Send, Bookmark } from "lucide-react";
import { motion } from "framer-motion";

interface ReelItem {
  id: string;
  videoUrl: string;
  likes: string;
  comments: string;
  caption: string;
}

const reelsData: ReelItem[] = [
  {
    id: "r1",
    videoUrl: "https://player.vimeo.com/external/403848951.sd.mp4?s=d00eb06b539c3e41dc41c2d96c97a8ec57393439&profile_id=165&oauth2_token_id=57447761",
    likes: "12.4K",
    comments: "482",
    caption: "Timeless glances and morning whispers. Capturing raw details of Sarah & Aditia's big day. ✨ #LuxeeVow #WeddingBTS",
  },
  {
    id: "r2",
    videoUrl: "https://player.vimeo.com/external/435674703.sd.mp4?s=6f414df63d599ab7e42d7658742b7816bb354c4c&profile_id=165&oauth2_token_id=57447761",
    likes: "18.1K",
    comments: "591",
    caption: "The magical exit. Sparks fly as they step into forever. ✨ Same Day Edit vibes. #LuxeeVow #SameDayEdit",
  },
  {
    id: "r3",
    videoUrl: "https://player.vimeo.com/external/510850877.sd.mp4?s=d416b9b3e1ec456108170c0c69d80d28bb9a3e20&profile_id=165&oauth2_token_id=57447761",
    likes: "9.8K",
    comments: "244",
    caption: "Candid laughter during the ballroom reception dance. Real memories, shared instantly. 🥂 #LuxeeVow #EventCreator",
  },
];

export default function ReelsShowcase() {
  const [muted, setMuted] = useState(true);

  const toggleMute = () => {
    setMuted(!muted);
  };

  return (
    <section className="py-24 md:py-32 bg-[#FFFFFF] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Title */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="flex items-center space-x-2 mb-4 justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
            <span className="text-xs font-sans tracking-[0.35em] uppercase text-[#C6A76A] font-semibold">
              Live Showcase
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A76A]" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-[#111111] max-w-2xl leading-tight">
            Designed for the <span className="italic font-normal text-[#C6A76A]">Feed</span>
          </h2>
          <p className="text-sm md:text-base font-sans font-light text-[#444444] max-w-lg mt-6 leading-relaxed">
            Beautiful cinematic vertical edits crafted for social media. Tap the audio button to hear the sound.
          </p>
        </div>

        {/* Mute Control */}
        <div className="flex justify-center mb-10">
          <button
            onClick={toggleMute}
            className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full border border-[#EAEAEA] bg-[#FAF8F6] hover:bg-[#FFFFFF] text-xs font-sans font-bold uppercase tracking-wider text-[#444444] hover:text-[#C6A76A] transition-all shadow-sm"
          >
            {muted ? (
              <>
                <VolumeX className="h-4 w-4 text-[#C6A76A]" />
                <span>Unmute Videos</span>
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4 text-[#C6A76A]" />
                <span>Mute Videos</span>
              </>
            )}
          </button>
        </div>

        {/* Reels Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 max-w-5xl mx-auto px-4">
          {reelsData.map((reel) => (
            <motion.div
              key={reel.id}
              whileHover={{ y: -12 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex justify-center"
            >
              {/* Premium iPhone Mockup */}
              <div className="relative w-[280px] h-[570px] rounded-[48px] bg-[#111111] border-[10px] border-[#222222] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.4)] overflow-hidden flex flex-col justify-between">
                {/* Dynamic Screen Glare reflection overlay */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/5 to-white/10 z-20 rounded-[38px]" />

                {/* iPhone Dynamic Island */}
                <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-24 h-6 rounded-full bg-[#000000] z-30 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#111111] mr-4" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#0c0d1b]" />
                </div>

                {/* Video Playback */}
                <div className="absolute inset-0 w-full h-full z-10 bg-black">
                  <video
                    autoPlay
                    loop
                    muted={muted}
                    playsInline
                    className="w-full h-full object-cover"
                  >
                    <source src={reel.videoUrl} type="video/mp4" />
                  </video>
                  {/* Subtle vignette */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 z-10" />
                </div>

                {/* Instagram UI overlay */}
                <div className="absolute inset-x-0 bottom-0 z-20 p-4 pb-6 flex flex-col justify-end text-white select-none">
                  {/* Left Side: Creator profile + Caption */}
                  <div className="pr-12">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-6 h-6 rounded-full border border-white/20 bg-[#C6A76A] flex items-center justify-center font-serif text-[10px] font-bold text-white">
                        L
                      </div>
                      <span className="text-[10px] font-semibold tracking-wide">luxee.vow</span>
                      <span className="text-[8px] bg-white/20 px-1.5 py-0.5 rounded">Follow</span>
                    </div>
                    <p className="text-[9px] leading-relaxed text-white/95 line-clamp-2">
                      {reel.caption}
                    </p>
                  </div>

                  {/* Right Side: Reels Actions icons */}
                  <div className="absolute right-3 bottom-12 flex flex-col items-center space-y-4">
                    <div className="flex flex-col items-center cursor-pointer">
                      <Heart className="h-5 w-5 fill-white text-white drop-shadow" />
                      <span className="text-[8px] font-medium mt-1">{reel.likes}</span>
                    </div>
                    <div className="flex flex-col items-center cursor-pointer">
                      <MessageCircle className="h-5 w-5 fill-white text-white drop-shadow" />
                      <span className="text-[8px] font-medium mt-1">{reel.comments}</span>
                    </div>
                    <div className="flex flex-col items-center cursor-pointer">
                      <Send className="h-5 w-5 text-white drop-shadow" />
                    </div>
                    <div className="flex flex-col items-center cursor-pointer">
                      <Bookmark className="h-5 w-5 text-white drop-shadow" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
